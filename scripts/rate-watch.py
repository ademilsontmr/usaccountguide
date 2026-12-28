"""Check published rates against the institutions' own pages.

  python3 scripts/rate-watch.py learn            # (re)build data/rate-watch.json from pages that still show our rates
  python3 scripts/rate-watch.py check [group]    # compare; apply safe changes; write rate-status.json
      group: all (default), mortgage, savings, loans, cards      --dry-run: change no data file
      group guide: read no rate, only let the day's guide out (days when US banks are closed)
  python3 scripts/rate-watch.py learn-terms        # the same for fees, welcome bonuses and intro APRs (scripts/terms.py)
  python3 scripts/rate-watch.py due previous.json  # what rates-timer.yml must start now: "all <since>", "guide <since>" or "no"

Rules: read only pages robots.txt allows, never work around a site that refuses
automated reading, and publish a new number only when it is unambiguous. All
else is listed for a person to review. Python standard library only.
"""
import datetime
import glob
import html
import json
import os
import re
import select
import shutil
import signal
import subprocess
import sys
import tempfile
import threading
import time
from concurrent.futures import ThreadPoolExecutor
from zoneinfo import ZoneInfo
from urllib.parse import urlsplit

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import terms  # noqa: E402

AGENT = "Mozilla/5.0 (compatible; rate-check/1.0)"
WATCH, STATUS, PICKS = "data/rate-watch.json", "rate-status.json", "src/data/comparison-picks.ts"
GROUPS = {"mortgage": "mortgage", "savings": "savings", "checking": "savings", "money-market": "savings", "cd": "savings",
          "personal-loan": "loans", "auto-loan": "loans", "credit-card": "cards"}
MAX_MOVE = {"mortgage": 0.75, "savings": 0.75, "loans": 1.5, "cards": 1.0}
# Pages whose wording matches our number but is about something else, or whose table rows cannot be told apart.
BY_HAND = {"schwab-bank-investor-checking": "a página cita a mesma taxa para outra conta",
           "navy-federal-standard-certificate": "a tabela não identifica os prazos com segurança"}
PCT = re.compile(r"(?<![\d.])\d{1,2}\.\d{1,3} ?%")
YEAR_FILE = "src/data/year.ts"
MONTH_CAP = 80  # site builds this robot may ask for in a month; Cloudflare Pages allows 500 per account
WHOLE = 5000  # a page read with Chrome that is shorter than this is only the menu, not the content
BETTER = "https://better.com/mortgage-rates"
READY = {BETTER: r"Rate \d\.\d+% APR"}  # read in real time, and only good once this text is there
REFUSED = "o site recusou a leitura automática"
CLOSED = "a página não abriu no navegador automático"
NOW = datetime.datetime.now(ZoneInfo("America/New_York")).replace(second=0, microsecond=0).isoformat()  # 2026-12-25T11:20:00-05:00
TODAY = NOW[:10]
TURNS = ((11, 20), (17, 20))  # New York: after lenders post the day's rates, and after the business day


# ---------------------------------------------------------------- reading
def curl(url):
    r = subprocess.run(["curl", "-sL", "--compressed", "-m", "20", "--retry", "1", "-A", AGENT,
                        "-w", "\n%{http_code} %{content_type}", "--", url], capture_output=True)
    body, _, meta = r.stdout.decode("utf8", "ignore").rpartition("\n")
    code, _, kind = meta.partition(" ")
    return code, kind, body


def chrome():
    mac = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    return shutil.which("google-chrome") or shutil.which("chromium") or (mac if os.path.exists(mac) else None)


def render_live(url, ready):
    """Open the page in real time and wait until `ready` is there, or until the text stops growing. Talks to Chrome through a pipe."""
    if not chrome():
        return ""
    home = tempfile.mkdtemp()
    to_read, to_write = os.pipe()
    from_read, from_write = os.pipe()

    def wire():  # Chrome reads commands on 3 and answers on 4
        a, b = os.dup(to_read), os.dup(from_write)
        os.dup2(a, 3)
        os.dup2(b, 4)

    p = subprocess.Popen([chrome(), "--headless=new", "--disable-gpu", "--no-first-run", "--user-data-dir=" + home, "--remote-debugging-pipe"],
                         stdin=subprocess.DEVNULL, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, start_new_session=True,
                         close_fds=False, preexec_fn=wire)
    os.close(to_read)
    os.close(from_write)
    end, buffer, count, body, still = time.time() + 35, b"", 0, "", 0

    def ask(method, session=None, **params):
        nonlocal buffer, count
        count += 1
        os.write(to_write, json.dumps({"id": count, "method": method, "params": params, **({"sessionId": session} if session else {})}).encode() + b"\0")
        while time.time() < end:
            while b"\0" in buffer:
                raw, _, buffer = buffer.partition(b"\0")
                answer = json.loads(raw)
                if answer.get("id") == count:
                    return answer.get("result", {})
            if select.select([from_read], [], [], 1)[0]:
                piece = os.read(from_read, 1 << 20)
                if not piece:
                    break
                buffer += piece
        raise TimeoutError

    try:
        target = ask("Target.createTarget", url=url)["targetId"]
        session = ask("Target.attachToTarget", targetId=target, flatten=True)["sessionId"]
        while time.time() < end - 2:
            time.sleep(1.5)
            now = ask("Runtime.evaluate", session, expression="document.documentElement.outerHTML", returnByValue=True).get("result", {}).get("value", "")
            still = still + 1 if len(now) == len(body) else 0
            body = now
            text = page_text(body)
            if ready and re.search(ready, text) or not ready and still >= 3 and len(text) > WHOLE:
                break
    except (TimeoutError, OSError, KeyError, ValueError):
        pass
    finally:
        for fd in (to_write, from_read):
            os.close(fd)
        try:
            os.killpg(p.pid, signal.SIGKILL)
        except (ProcessLookupError, PermissionError):
            pass
        p.wait()
        shutil.rmtree(home, ignore_errors=True)
    return body


def render(url):
    """The page as a plain headless Chrome shows it, for tables that are filled in by script."""
    if not chrome():
        return ""
    home = tempfile.mkdtemp()
    page = os.path.join(home, "page.html")
    try:
        # Output goes to a file and Chrome runs in its own group: a helper that survives a timeout can not hold us.
        with open(page, "wb") as out:
            p = subprocess.Popen([chrome(), "--headless=new", "--disable-gpu", "--no-first-run", "--user-data-dir=" + home,
                                  "--virtual-time-budget=15000", "--dump-dom", url],
                                 stdin=subprocess.DEVNULL, stdout=out, stderr=subprocess.DEVNULL, start_new_session=True)
            try:
                p.wait(timeout=40)
            except subprocess.TimeoutExpired:
                pass
            try:
                os.killpg(p.pid, signal.SIGKILL)
            except (ProcessLookupError, PermissionError):
                pass
            p.wait()
        return open(page, encoding="utf8", errors="ignore").read()
    finally:
        shutil.rmtree(home, ignore_errors=True)


def tidy(text):
    """The same page is served with small differences: footnote marks, link notes, spaces around dashes."""
    text = re.sub(r"[†‡|\u200b\ufeff]|\bOpens (?:in |pricing |and |terms |new |a |an )*(?:window|overlay|tab)\b|\bOpens ?$", " ", text)
    text = re.sub(r"(?<=[\d\0]) ?% ?[–-] ?(?=[\d\0])", "% – ", text)
    text = re.sub(r"(?<=[\d\0]) %", "%", text)
    return re.sub(r"\s+", " ", text)


def page_text(body):
    body = re.sub(r"(?s)<(script|style)\b.*?</\1>", " ", body)
    text = re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", body)))
    # Chase writes "17.99 Min. of (7.00+10.99) and 29.99 %" for a plain 17.99%.
    return tidy(re.sub(r"(\d+\.\d+) Min\. of \([\d.]+ ?\+ ?[\d.]+\) and [\d.]+ ?%", r"\1%", text))


def robots_allows(robots, path):
    """Longest matching rule wins, with * and $ (RFC 9309), for our agent or *."""
    groups, agents, fresh = {}, [], True
    for line in robots.splitlines():
        key, _, value = line.split("#")[0].partition(":")
        key, value = key.strip().lower(), value.strip()
        if key == "user-agent":
            agents = [value.lower()] if fresh is False else agents + [value.lower()]
            fresh = True
        elif key in ("allow", "disallow"):
            fresh = False
            for a in agents:
                groups.setdefault(a, []).append((key, value))
    best = (0, True)
    for key, rule in groups.get("rate-check") or groups.get("*") or []:
        if rule and re.match(re.escape(rule).replace(r"\*", ".*").replace(r"\$", "$"), path):
            best = max(best, (len(rule), key == "allow"))
    return best[1]


def fetch_all(urls, scripted=(), patience=2):
    """url -> (text, problem). Pages in `scripted` are read with Chrome."""
    hosts = sorted({"{0.scheme}://{0.netloc}".format(urlsplit(u)) for u in urls})
    locks = {h: threading.Lock() for h in hosts}  # one request at a time per site
    browsers, stuck = threading.Semaphore(4), dict.fromkeys(hosts, 0)  # a site that fails twice in a row is left for tomorrow
    with ThreadPoolExecutor(16) as pool:
        robots = dict(zip(hosts, pool.map(lambda h: curl(h + "/robots.txt"), hosts)))

        def one(u, live=False):
            s = urlsplit(u)
            code, kind, body = robots["{0.scheme}://{0.netloc}".format(s)]
            if code == "200" and "html" not in kind and not robots_allows(body, s.path + ("?" + s.query if s.query else "")):
                return "", "o site pede que robôs não leiam esta página"
            with locks["{0.scheme}://{0.netloc}".format(s)]:
                if u in scripted:
                    host = "{0.scheme}://{0.netloc}".format(s)
                    text = ""
                    if stuck[host] < patience:
                        with browsers:
                            text = page_text(render_live(u, READY.get(u)) if live or u in READY else render(u))
                        if "Access Denied" in text[:300]:
                            return "", REFUSED
                        if not re.search(READY.get(u, ""), text):
                            text = ""
                        stuck[host] = 0 if len(text) > WHOLE else stuck[host] + 1
                    return (text, None) if len(text) > WHOLE else ("", CLOSED)
                code, kind, body = curl(u)
            if code != "200":
                return "", REFUSED if code in ("401", "403", "429") else f"não abriu (HTTP {code})"
            return (page_text(body), None) if "html" in kind else ("", "não é uma página comum (PDF)")

        pages = dict(zip(urls, pool.map(one, urls)))
        for _ in range(2):  # some pages only fill in when read in real time, or on another try
            again = [u for u in urls if pages[u][1] in (CLOSED, "não abriu (HTTP 000)")]
            stuck = dict.fromkeys(hosts, 0)
            pages.update(zip(again, pool.map(lambda u: one(u, True), again)))
        return pages


# ---------------------------------------------------------------- data
def load():
    files, products = {}, {}
    for path in sorted(glob.glob("data/product-research/*.json")):
        files[path] = json.load(open(path, encoding="utf8"))
        for p in files[path]:
            if p.get("confidence") != "low" and p.get("officialUrl"):
                products.setdefault(p["id"], p)
    return files, products


def pct(text):
    return list(dict.fromkeys(m.replace(" ", "") for m in PCT.findall(str(text or ""))))


def main_rates(p):
    return pct((p.get("rate") or {}).get("value"))


def table_rates(p):
    return pct(" ".join(str(r.get("value")) for r in p.get("rateTable") or []))


def urls_of(p):
    return [u for u in dict.fromkeys([p["officialUrl"]] + (p.get("sourceUrls") or [])) if u.startswith("http")]


def name_of(p):
    brand = p.get("brand") or p["institution"]
    return p["product"] if brand.lower() in p["product"].lower() else f"{brand} {p['product']}"


# ---------------------------------------------------------------- generic products: words around the number
def masked(words):
    return re.sub(r"(?:\d[\d.,]*)", "\0", words)


def pattern(before, after):
    part = lambda s: re.escape(s).replace("\0", r"\d[\d.,]*").replace("\\\0", r"\d[\d.,]*")
    before, after = re.sub(r" ?% ?[–-]$", "% –", tidy(before).rstrip()), re.sub(r"^ ?[–-] ?", "– ", tidy(after).lstrip())
    return "(?i)" + part(before) + r" ?(?<![\d.])(\d{1,2}\.\d{1,3}) ?% ?" + part(after)


def learn_anchor(text, rate):
    spot = re.compile(r"(?<![\d.])" + re.escape(rate[:-1]) + r" ?%")
    for size in (60, 40, 25):
        for m in spot.finditer(text):
            before, after = masked(text[max(0, m.start() - size):m.start()]), masked(text[m.end():m.end() + size // 2])
            # A cut number at the edge would not match later; start and end on a word.
            before, after = before.partition(" ")[2], after.rpartition(" ")[0]
            if len(before) > 10 and re.search(r"[A-Za-z]{3}", before + after) and set(re.findall(pattern(before, after), text)) == {rate[:-1]}:
                return [before, after]
    return None


def learn(products, only=()):
    watch, manual = {}, {}
    saved = json.load(open(WATCH, encoding="utf8")) if os.path.exists(WATCH) else {"watch": {}, "manual": {}}
    if only:
        products = {i: products[i] for i in only}
    learn_from(products, False, watch, manual)
    refused = {i: w for i, w in manual.items() if "robôs" in w or "recusou" in w or i in BY_HAND}
    rest = {i: products[i] for i in manual if i not in refused}
    learn_from(rest, True, watch, manual)
    watch.update({i: s for i, s in saved["watch"].items() if i not in watch and (s.get("lag") or only)})
    if only:
        manual = {**saved["manual"], **manual}
    for id_ in watch:
        manual.pop(id_, None)
    json.dump({**saved, "watch": watch, "manual": manual}, open(WATCH, "w", encoding="utf8"), indent=1, ensure_ascii=False)
    open(WATCH, "a").write("\n")
    print(f"{len(watch)} watched ({sum(bool(w.get('scripted')) for w in watch.values())} with Chrome), {len(manual)} manual, {len(MORTGAGES)} mortgage tables")


def learn_from(products, scripted, watch, manual):
    urls = sorted({u for p in products.values() for u in urls_of(p) if not u.lower().endswith(".pdf")})
    pages = fetch_all(urls, urls if scripted else (), patience=6)
    for id_, p in products.items():
        if id_ in MORTGAGES:
            continue
        rates = main_rates(p)
        if not rates:
            continue
        if id_ in BY_HAND:
            manual[id_] = BY_HAND[id_]
            continue
        mine = [u for u in urls_of(p) if u in pages]
        problems = [pages[u][1] for u in mine if pages[u][1]]
        for u in mine:
            text = pages[u][0]
            anchors = {r: learn_anchor(text, r) for r in dict.fromkeys(rates + table_rates(p))} if text else {}
            if text and all(anchors[r] for r in rates):
                also = [r for r in pct((p.get("rate") or {}).get("conditions")) if r not in anchors and r in pct(text)]
                watch[id_] = {"url": u, "anchors": {k: v for k, v in anchors.items() if v}, "also": also, **({"scripted": True} if scripted else {})}
                break
        else:
            manual[id_] = problems[0] if problems and len(problems) == len(mine) else "a taxa não aparece de forma clara na página"


def learn_terms(products):
    """Read each page the way the check will read it, so the passages match."""
    known = json.load(open(WATCH, encoding="utf8"))
    scripted = SCRIPTED | {s["url"] for s in known["watch"].values() if s.get("scripted")}
    wanted = {i: [f for f in terms.FIELDS if terms.figures(p.get(f))] for i, p in products.items()}
    links = {i: [u for u in urls_of(products[i]) if not u.lower().endswith(".pdf")] for i, fields in wanted.items() if fields}
    pages = fetch_all(sorted({u for urls in links.values() for u in urls}), scripted, patience=6)
    known["terms"] = {}
    for i, urls in links.items():
        for f in wanted[i]:
            spec = next(({"url": u, **s} for u in urls if pages[u][0] for s in [terms.learn(pages[u][0], f, products[i][f])] if s), None)
            if spec:
                known["terms"].setdefault(i, {})[f] = spec
    json.dump(known, open(WATCH, "w", encoding="utf8"), indent=1, ensure_ascii=False)
    open(WATCH, "a").write("\n")
    print(f"{sum(map(len, known['terms'].values()))} of {sum(map(len, wanted.values()))} fees, bonuses and intro APRs watched")


class Review(Exception):
    """A person must look at this one."""


class Unsure(Review):
    """The page may just have come in another version; a person looks only if it lasts."""


def same_rates(p, text, lag={}):
    """New wording around the same numbers: fresh anchors, when the page still shows both ends of our range."""
    rates = main_rates(p)
    anchors = {r: learn_anchor(text, lag.get(r, r)) for r in rates}
    return anchors if len(rates) > 1 and all(anchors.values()) else None


def compare(p, spec, text, group):
    moves = {}
    for old, (before, after) in spec["anchors"].items():
        found = set(re.findall(pattern(before, after), text))
        if len(found) != 1:
            raise Unsure("a página mudou de formato; não achei a taxa com segurança")
        now = found.pop() + "%"
        # Some banks update the terms before the marketing page: "lag" is the older number we know it still shows.
        moves[old] = old if spec.get("lag", {}).get(old) == now else now
    missing = [r for r in spec["also"] if r not in pct(text)]
    if missing:
        raise Review(f"a taxa secundária {', '.join(missing)} sumiu da página")
    changed = {a: b for a, b in moves.items() if a != b}
    if not changed:
        return {}
    for a, b in changed.items():
        if abs(float(a[:-1]) - float(b[:-1])) > MAX_MOVE[group] or float(b[:-1]) == 0:
            raise Review(f"mudança grande demais para publicar sozinho: {a} para {b}")
        if a in pct(text) and a not in moves.values():
            raise Review(f"a página mostra {b}, mas ainda cita {a}")
    # A card's purchase and transfer APRs are one range; 29.99% is the legal cap printed by the banks.
    if group != "cards" and any(sum(a in pct(r.get("value")) for r in p.get("rateTable") or []) > 1 for a in changed):
        raise Review("a taxa mudou, mas vale para mais de um prazo na nossa tabela; confira cada linha")
    if set(table_rates(p)) - set(moves) - ({"29.99%"} if group == "cards" else set()):
        raise Review("a taxa mudou, mas não consegui conferir a tabela inteira")
    return changed


def swap(value, moves):
    if isinstance(value, str):
        return PCT.sub(lambda m: moves.get(m.group().replace(" ", ""), m.group()), value)
    if isinstance(value, list):
        return [swap(v, moves) for v in value]
    if isinstance(value, dict):
        return {k: v if k in ("sourceUrls", "officialUrl", "id") else swap(v, moves) for k, v in value.items()}
    return value


def forget(p, moves, text):
    """After a card's APR moved, drop cash advance APRs and Prime Rate notes that the page does not confirm."""
    stale = lambda s: any(r != "29.99%" and r not in moves and r not in pct(text) for r in pct(s))
    note = re.compile(r"[;,.]? ?[Cc]ash advance APR:? \d\d\.\d+%(?: variable)?")
    rate = p["rate"]
    if rate.get("conditions"):
        words = re.sub(r" \([\d.]+% as of [\d/]+\)", "", rate["conditions"])
        words = note.sub(lambda m: "" if stale(m.group()) else m.group(), words).strip(" ;,")
        rate["conditions"] = (words[:1].upper() + words[1:]).rstrip(".") + "." if words else None
    for key, value in p.items():
        if isinstance(value, list) and all(isinstance(v, str) for v in value):
            p[key] = [v for v in value if not (v.lower().startswith("cash advance apr") and stale(v))]


def swap_picks(source, id_, moves):
    """Update the numbers inside every p("<id>", ...) editorial pick."""
    return re.sub(r'\bp\(\s*"%s",(?:\s*"(?:[^"\\]|\\.)*",?)+\s*\)' % re.escape(id_), lambda m: swap(m.group(), moves), source)


def other_mentions(p, moves):
    """Pages whose own prose repeats an old number next to this brand."""
    brand, hits = (p.get("brand") or p["institution"]).lower(), []
    for path in sorted(glob.glob("src/data/*.ts")):
        if path.endswith(("products.generated.ts", "comparison-picks.ts")):
            continue
        for line in open(path, encoding="utf8"):
            if brand in line.lower() and set(pct(line)) & set(moves):
                hits.append(path.split("/")[-1])
                break
    return hits


def new_terms(p, field, spec, text, pending):
    """The field's new figures when they can go out now, else None. A new reading waits for the next check to confirm it:
    banks show different offers to different visits."""
    value, key = p[field], f"{p['id']}:{field}"
    now = terms.read(text, spec)
    if now is None:
        fresh = terms.learn(text, field, value)  # new wording around the same figures
        if not fresh:
            raise Unsure("a página mudou de texto; não achei o valor com segurança")
        url = spec["url"]
        spec.clear()
        spec.update(url=url, **fresh)
        return None
    if not terms.moved(value, now):
        return None
    shown = ", ".join(f"{a} para {b}" for a, b in terms.moved(value, now).items())
    if pending.get(key) != now:
        pending[key] = now
        return None
    if terms.doubt(value, now):
        raise Review(terms.doubt(value, now))
    if spec.get("part"):
        raise Review(f"mudou de {shown}, mas só parte do nosso texto pôde ser confirmada na página")
    return now


def apply_terms(p, field, now, picks):
    """Change the field and the sentences about it in the product's other texts and picks. Returns the picks."""
    moves = terms.moved(p[field], now)
    shown = ", ".join(f"{a} para {b}" for a, b in moves.items())
    left = []

    def walk(value):
        if isinstance(value, str):
            text, unclear = terms.follow(field, moves, value)
            left.append(unclear)
            return text
        if isinstance(value, list):
            return [walk(v) for v in value]
        return {k: walk(v) for k, v in value.items()} if isinstance(value, dict) else value

    fixed = {k: walk(v) for k, v in p.items() if k in ("highlights", "perks", "editorial", "restrictions", "rewards")}
    fixed[field] = terms.put(p[field], now)
    pick = re.compile(r'\bp\(\s*"%s",(?:\s*"(?:[^"\\]|\\.)*",?)+\s*\)' % re.escape(p["id"]))
    texts = lambda m: re.sub(r'"((?:[^"\\]|\\.)*)"', lambda s: '"' + walk(s.group(1)) + '"', m.group())
    new_picks = pick.sub(texts, picks)
    if any(left):
        raise Review(f"mudou de {shown}, mas o valor antigo também aparece em outra frase nossa sobre este produto")
    brand = (p.get("brand") or p["institution"]).lower()
    for path in sorted(glob.glob("src/data/*.ts")):
        if not path.endswith(("products.generated.ts", "comparison-picks.ts")):
            for line in open(path, encoding="utf8"):
                if brand in line.lower() and any(terms.has(s, old) and re.search(terms.FIELDS[field][2], s, re.I)
                                                 for s in re.split(r"(?<=[.;!?]) ", line) for old in moves):
                    raise Review(f"mudou de {shown}, mas o valor antigo também está em textos de {path.split('/')[-1]}")
    p.update(fixed)
    return new_picks


def order(products, kind):
    top = {i: max(float(r[:-1]) for r in main_rates(p)) for i, p in products.items() if p["type"] == kind and main_rates(p)}
    best = max(top.values(), default=0)
    return {i for i, v in top.items() if v == best}


# ---------------------------------------------------------------- mortgage tables, read row by row
def row(rate, apr, points):
    r, a, d = float(rate), float(apr), float(points)
    if not (2.5 < r < 13 and -0.05 <= a - r < 3 and 0 <= d <= 4):
        raise Review(f"linha fora do esperado: {rate}% / {apr}% com {points} pontos")
    return f"{rate}% rate / {apr}% APR"


def need(rx, text, what):
    found = set(re.findall(rx, text))
    if len(found) != 1:
        raise Review(f"não achei {what} na página")
    return found.pop()


def chase(p, text):
    rate, apr, points, when = need(
        r"([\d.]+)% Interest rate ([\d.]+)% APR These example purchase results are based on a \$350,000 loan using a 30-year fixed rate "
        r"conventional loan for ZIP code 60629 with ([\d.]+) discount points?\. Rates as of (.{8,60}?, 20\d\d)", text, "o exemplo de 30 anos")
    value = row(rate, apr, points)
    return ("30-year fixed conventional: " + value,
            f"Sample shown for demonstration purposes: $350,000 loan, 30-year fixed-rate conventional, ZIP code 60629, with {points} discount points. Rates as of {when}.",
            [{"label": f"30-year fixed conventional, $350,000 loan, ZIP 60629, {points} points", "value": value}])


NAVY = [("VA loan", "VA loan rates", ""), ("Conventional fixed", "Conventional fixed mortgage rates", ""),
        ("Homebuyers Choice", "Homebuyers Choice loan rates", ", 0% down"), ("Military Choice", "Military Choice loan rates", ", 0% down")]


def navy(p, text):
    old, table = {re.sub(r" \(.*", "", r["label"]): r for r in p["rateTable"]}, []
    seen = {}
    for label, heading, _ in NAVY:
        block = need(re.escape(heading) + r" (?:(?!loan rates|mortgage rates).){0,900}?Term Interest Rates As Low As Discount Points APR As Low As (.{10,260}?) Rates as of ([A-Z][a-z]{2} \d+, 20\d\d)", text, heading)
        for years, jumbo, rate, points, apr in re.findall(r"(\d+) Year( Jumbo)? ([\d.]+)% ([\d.]+) ([\d.]+)%", block[0]):
            seen[f"{label}, {years}-year{jumbo.lower()}"] = (rate, points, apr)
        when = block[1]
    for arm, rate, points, apr in re.findall(r"(\d/\d) (?:Conforming|Jumbo) ARM ([\d.]+)% ([\d.]+) ([\d.]+)%", text):
        # Our table has one line for both sizes, so they must agree.
        if seen.setdefault(f"{arm} ARM, conforming or jumbo", (rate, points, apr)) != (rate, points, apr):
            raise Review(f"o ARM {arm} agora tem taxas diferentes para conforming e jumbo")
    for key, r in old.items():
        if key not in seen:
            raise Review(f"a linha \"{key}\" sumiu da tabela")
        rate, points, apr = seen[key]
        table.append({"label": re.sub(r"\([\d.]+ point", f"({points} point", r["label"]), "value": row(rate, apr, points)})
    rate, points, apr = seen["Conventional fixed, 30-year"]
    conditions = re.sub(r"effective [^;]+; [\d.]+ discount", f"effective {when}; {points} discount", p["rate"]["conditions"])
    return f"30-year conventional fixed: {row(rate, apr, points)} (as low as)", conditions, table


VU = {"30-year fixed VA purchase": "30-Year Fixed VA Purchase", "20-year fixed VA purchase": "20-Year Fixed VA Purchase",
      "15-year fixed VA purchase": "15-Year Fixed VA Purchase", "30-year fixed VA jumbo purchase": "30-Year Fixed VA Jumbo Purchase",
      "30-year VA cash-out refinance": "30-Year VA Cash-Out Refinance", "30-year VA cash-out jumbo refinance": "30-Year VA Cash-Out Jumbo Refinance",
      "30-year Streamline (IRRRL) refinance": "30-Year Streamline (IRRRL) Refinance", "30-year Streamline (IRRRL) jumbo refinance": "30-Year Streamline (IRRRL) Jumbo Refinance"}


def veterans(p, text):
    table, first = [], None
    for label, name in VU.items():
        rate, apr, points, cost = need(re.escape(name) + r" ([\d.]+)% ([\d.]+)% ([\d.]+) \((\$[\d.]+)\)", text, name)
        table.append({"label": f"{label} ({points} points)", "value": row(rate, apr, points)})
        first = first or (points, f"${float(cost[1:]):,.2f}", table[0]["value"])
    when = need(r"calculations valid as of ([A-Z][a-z]+ \d+)", text, "a data das taxas")
    conditions = re.sub(r"^Rates as of .*? points \(\$[\d,.]+\)", f"Rates as of {when}, {TODAY[:4]}, with {first[0]} points ({first[1]})", p["rate"]["conditions"])
    return "30-year fixed VA purchase: " + first[2], conditions, table


WELLS = {"30-year fixed rate": "30-Year Fixed Rate", "15-year fixed rate": "15-Year Fixed Rate",
         "30-year fixed-rate VA": "30-Year Fixed-Rate VA", "7/6-month ARM": "7/6-Month ARM"}


def wells(p, text):
    need(r"These rates are based on a home in (Austin, TX) with a purchase price of \$400,000 and a down payment of \$80,000", text, "o exemplo de Austin")
    when = need(r"Rates, terms, and fees as of (\d+/\d+/20\d\d \d+:\d+ [AP]M Eastern (?:Standard|Daylight) Time)", text, "a data das taxas")
    table, first = [], None
    for label, name in WELLS.items():
        rate, apr, points = need(r"Loan " + re.escape(name) + r" Interest ([\d.]+)% APR ([\d.]+)% Points (\$[\d,]+)", text, name)
        # Points are in dollars here; the loan is $320,000.
        table.append({"label": f"{label} (points {points})", "value": row(rate, apr, int(points[1:].replace(",", "")) / 3200)})
        first = first or points
    conditions = re.sub(r"points \$[\d,]+\. Rates, terms and fees as of .*? Time", f"points {first}. Rates, terms and fees as of {when}", p["rate"]["conditions"])
    return "30-year fixed: " + table[0]["value"], conditions, table


USB = [("Conventional fixed-rate loans", "$405,000", "Conventional fixed "), ("Conforming adjustable-rate mortgage (ARM) loans", "$405,000", "Conforming ARM "),
       ("Federal Housing Administration (FHA) loans", "$270,019", "FHA "), ("Veterans Affairs (VA) loans", "$383,625", "VA "),
       ("Jumbo loans", "$940,000", "Jumbo fixed "), ("Jumbo adjustable-rate mortgage (ARM) loans", "$940,000", "Jumbo ARM ")]


def usbank(p, text):
    when = need(r"monthly payments and points are current as of (\d+/\d+/20\d\d)", text, "a data das taxas")
    seen = {}
    for heading, loan, label in USB:
        start = text.find(heading + " Term ")
        end = text.find("The rates and monthly payments shown are based on a loan amount of ", start)
        if start < 0 or end < 0 or not text[end:].startswith("The rates and monthly payments shown are based on a loan amount of " + loan):
            raise Review(f"a tabela \"{heading}\" mudou")
        for term, rate, apr, points in re.findall(r"(\d+-year|\d+/\d+ (?:mo|yr)) ([\d.]+)% ([\d.]+)% \$[\d,]+ ([\d.]+) Learn more", text[start:end]):
            if seen.setdefault(label + term, (rate, apr, points)) != (rate, apr, points):
                raise Review(f"a linha {label}{term} aparece com duas taxas")
    table = []
    for r in p["rateTable"]:
        key = r["label"].split(" (")[0]
        if key not in seen:
            raise Review(f"a linha \"{key}\" sumiu da tabela")
        rate, apr, points = seen[key]
        table.append({"label": re.sub(r"[\d.]+ points", f"{points} points", r["label"]), "value": row(rate, apr, points)})
    points = seen["Conventional fixed 30-year"][2]
    conditions = re.sub(r"^Current as of \S+ with [\d.]+ points", f"Current as of {when} with {points} points", p["rate"]["conditions"])
    return "30-year conventional fixed: " + table[0]["value"], conditions, table


CDS = {  # table text -> (term, unit, APY) or (APY, term, unit)
    "american-express-cd": r"(?P<apy>[\d.]+)% APY (?P<n>\d+)-(?P<unit>month) term",
    "capital-one-360-cd": r"(?P<n>\d+) (?P<unit>Month)s (?P<apy>[\d.]+)% \$[\d,]+",
    "barclays-online-cd": r"(?<!-)\b(?P<n>\d+) (?P<unit>Month)s (?P<apy>[\d.]+)%",
    "cit-bank-term-cd": r"CD Term Rates 2 - (?P<n>\d+)-(?P<unit>Year|Month) APY 1 (?P<apy>[\d.]+) ?%",
}


def cd_table(p, text):
    seen = {}
    for m in re.finditer(CDS[p["id"]], text):
        term = f"{m['n']}-{m['unit'].lower()}"
        if seen.setdefault(term, m["apy"]) != m["apy"]:
            raise Review(f"o prazo {term} aparece com duas taxas")
    if set(seen) != {r["label"] for r in p["rateTable"]}:
        raise Unsure("os prazos da tabela mudaram")
    if any(not 0 < float(a) < 9 for a in seen.values()):
        raise Review("há uma taxa fora do esperado na tabela")
    best = max(seen.values(), key=float)
    top = [t.split("-")[0] for t in seen if seen[t] == best]
    names = " and ".join(filter(None, [", ".join(f"{t}-" for t in top[:-1]), top[-1] + "-month"]))
    conditions = re.sub(r"Highest advertised APY is .*", f"Highest advertised APY is {best}% on the {names} term{'s' if len(top) > 1 else ''}.", p["rate"]["conditions"])
    main = re.search(r"\((\d+-\w+)\)", p["rate"]["value"]).group(1)
    return f"{seen[main]}% APY ({main})", conditions, [{"label": r["label"], "value": f"{seen[r['label']]}% APY"} for r in p["rateTable"]]


BETTER_ROWS = {"30-year fixed": "30-yr fixed", "30-year fixed FHA": "30-yr fixed FHA", "20-year fixed": "20-yr fixed", "15-year fixed": "15-yr fixed",
               "10-year fixed": "10-yr fixed", "10/6m ARM": "10/6m ARM", "7/6m ARM": "7/6m ARM", "5/6m ARM": "5/6m ARM"}


def better(p, text):
    place = need(r"30-year fixed mortgage rate in (\d{5}) is", text, "o CEP do exemplo")  # follows where the page is opened from
    when = need(r"estimated rates current as of: .{5,30}? on ([A-Z][a-z]{2} \d+)", text, "a data das taxas")
    table, first = [], None
    for label, name in BETTER_ROWS.items():
        rate, apr, points, cost = need(r"Term " + re.escape(name) + r" Get Started See my rates Rate ([\d.]+)% APR ([\d.]+)% Points \(cost\) ([\d.]+) \((\$[\d,]+)\)", text, name)
        table.append({"label": f"{label} ({points} points, {cost})", "value": row(rate, apr, points)})
        first = first or (points, cost)
    conditions = re.sub(r"current as of .*? with [\d.]+ points \(\$[\d,]+\)", f"current as of {when}, {TODAY[:4]} with {first[0]} points ({first[1]})", p["rate"]["conditions"])
    conditions = re.sub(r"shown for (?:the site's default )?ZIP code \d{5}", f"shown for ZIP code {place}", conditions)
    return "30-year fixed: " + table[0]["value"], conditions, table


CD_PAGES = {
    "american-express-cd": "https://www.americanexpress.com/en-us/banking/online-savings/cd-account/",
    "capital-one-360-cd": "https://www.capitalone.com/bank/cds/online-cds/",
    "barclays-online-cd": "https://banking.us.barclays/online-cds.html",
    "cit-bank-term-cd": "https://www.cit.com/cit-bank/bank/cds/term-cds",
}
SCRIPTED = {BETTER, *CD_PAGES.values(), "https://www.wellsfargo.com/mortgage/rates/", "https://www.usbank.com/home-loans/mortgage/mortgage-rates.html"}
MORTGAGES = {  # products whose whole table is read row by row
    **{i: (u, cd_table) for i, u in CD_PAGES.items()},
    "better-mortgage": (BETTER, better),
    "wells-fargo-home-mortgage": ("https://www.wellsfargo.com/mortgage/rates/", wells),
    "us-bank-mortgage": ("https://www.usbank.com/home-loans/mortgage/mortgage-rates.html", usbank),
    "chase-home-lending": ("https://www.chase.com/personal/mortgage/mortgage-rates", chase),
    "navy-federal-mortgage": ("https://www.navyfederal.org/loans-cards/mortgage/mortgage-rates.html", navy),
    "veterans-united-home-loans": ("https://www.veteransunited.com/va-loans/va-mortgage-rates/", veterans),
}


def check_mortgage(p, text):
    value, conditions, table = MORTGAGES[p["id"]][1](p, text)
    before, after = {re.sub(r" \(.*|, [\d.]+ points", "", r["label"]): r["value"] for r in p["rateTable"]}, {re.sub(r" \(.*|, [\d.]+ points", "", r["label"]): r["value"] for r in table}
    if before.keys() != after.keys():
        raise Review("a tabela tem linhas diferentes das nossas")
    for key in before:
        for a, b in zip(pct(before[key]), pct(after[key])):
            if abs(float(a[:-1]) - float(b[:-1])) > MAX_MOVE[GROUPS[p["type"]]]:
                raise Review(f"mudança grande demais para publicar sozinho: {key}, {a} para {b}")
    if table == p["rateTable"] and value == p["rate"]["value"]:
        return None
    return {"rate": {**p["rate"], "value": value, "conditions": conditions}, "rateTable": table}


# ---------------------------------------------------------------- run
def bank_holidays(year):
    """Federal Reserve holidays. One that falls on a Sunday moves to Monday; on a Saturday, banks open on the Friday before."""
    def nth(month, weekday, n):
        first = datetime.date(year, month, 1)
        return first + datetime.timedelta((weekday - first.weekday()) % 7 + 7 * (n - 1))
    last_may = datetime.date(year, 5, 31)
    fixed = [datetime.date(year, *d) for d in ((1, 1), (6, 19), (7, 4), (11, 11), (12, 25))]
    return {d + datetime.timedelta(d.weekday() == 6) for d in fixed} | {
        nth(1, 0, 3), nth(2, 0, 3), last_may - datetime.timedelta(last_may.weekday()), nth(9, 0, 1), nth(10, 0, 2), nth(11, 3, 4)}


def due(runs, now):
    """The run that should start now, New York time: ("all" or "guide", start of its turn), or None."""
    day = now.date()
    open_day = day.weekday() < 5 and day not in bank_holidays(day.year)
    turns = [now.replace(hour=h, minute=m, second=0, microsecond=0) for h, m in (TURNS if open_day else TURNS[:1])]
    since = max((t for t in turns if t <= now), default=None)
    group = "all" if open_day else "guide"
    done = lambda r: r["scope"] in ("all", group) and r["outcome"] not in ("falhou", "teste") and datetime.datetime.fromisoformat(r["t"]) >= since
    return (group, since) if since and not any(map(done, runs)) else None


def only_guide():
    """No rate is read. The new year still reaches the titles, because January 1 is a holiday."""
    status = {"ran": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"), "scope": "guide", "checked": {},
              "changed": [], "review": [], "year": turn_year()}
    json.dump(status, open(STATUS, "w", encoding="utf8"), indent=1, ensure_ascii=False)
    print("no rates today, only the guide")


def check(group, dry):
    files, products = load()
    known = json.load(open(WATCH, encoding="utf8"))
    in_group = lambda p: group in ("all", GROUPS[p["type"]])
    specs = {i: s["url"] for i, s in known["watch"].items() if i in products and in_group(products[i])}
    specs.update({i: u for i, (u, _) in MORTGAGES.items() if in_group(products[i])})
    watched = {i: s for i, s in known.get("terms", {}).items() if i in products and in_group(products[i])}
    links = {s["url"] for fields in watched.values() for s in fields.values()}
    pages = fetch_all(sorted(set(specs.values()) | links), SCRIPTED | {s["url"] for s in known["watch"].values() if s.get("scripted")})
    picks = open(PICKS, encoding="utf8").read()
    checked, changed, review, closed, read = {}, [], [], [], set()
    leaders = {k: order(products, k) for k in ("savings", "money-market", "cd")}
    note = lambda p, why: review.append({"id": p["id"], "name": name_of(p), "group": GROUPS[p["type"]], "why": why, "url": specs[p["id"]]})

    for id_, url in specs.items():
        p, g = products[id_], GROUPS[products[id_]["type"]]
        text, problem = pages[url]
        if problem and ("não abriu" in problem):
            closed.append({"id": id_, "name": name_of(p), "group": g, "why": problem, "url": url})
            continue
        if problem:
            note(p, problem)
            continue
        old = p["rate"]["value"]
        try:
            if id_ in MORTGAGES:
                new = check_mortgage(p, text)
                checked[g] = checked.get(g, 0) + 1
                read.add(id_)
                if not new:
                    continue
                stale = {r: r for r in pct(old) if r not in pct(new["rate"]["value"])}
                if stale and other_mentions(p, stale):
                    raise Review(f"mudou, mas a taxa antiga também está em textos de {', '.join(other_mentions(p, stale))}")
                backup = json.loads(json.dumps(p))
                p.update(new, asOf=f"{TODAY} (checked)")
                if p["type"] in leaders and order(products, p["type"]) != leaders[p["type"]]:
                    p.clear()
                    p.update(backup)
                    raise Review("a tabela mudou e altera quem tem a maior taxa; os textos precisam de revisão")
            else:
                try:
                    moves = compare(p, known["watch"][id_], text, g)
                except Unsure:
                    fresh = same_rates(p, text, known["watch"][id_].get("lag", {}))
                    if not fresh:
                        raise
                    known["watch"][id_]["anchors"].update(fresh)
                    moves = {}
                checked[g] = checked.get(g, 0) + 1
                read.add(id_)
                if not moves:
                    continue
                elsewhere = other_mentions(p, moves)
                if elsewhere:
                    raise Review(f"mudou para {', '.join(moves.values())}, mas a taxa antiga também está em textos de {', '.join(elsewhere)}")
                backup = json.loads(json.dumps(p))
                p.update(swap(p, moves))
                if g == "cards":
                    forget(p, {**moves, **{b: b for b in moves.values()}}, text)
                if p["type"] in leaders and order(products, p["type"]) != leaders[p["type"]]:
                    p.update(backup)
                    raise Review(f"mudou para {', '.join(moves.values())} e altera quem tem a maior taxa; os textos precisam de revisão")
                picks = swap_picks(picks, id_, moves)
                spec = known["watch"][id_]
                spec["anchors"] = {moves.get(k, k): v for k, v in spec["anchors"].items()}
            p["termsChanged"] = NOW  # the time shows next to "Updated"
            changed.append({"id": id_, "name": name_of(p), "group": g, "from": old, "to": p["rate"]["value"], "url": url})
        except Unsure as why:
            closed.append({"id": id_, "name": name_of(p), "group": g, "why": str(why), "url": url})
        except Review as why:
            note(p, str(why))

    banks = by_bank(products, site_brands(), read, changed, review, manual_of(products, known), closed) if group in ("all", "savings") else None
    seen, before = 0, last_report().get("pending", {})
    pending = {k: v for k, v in before.items() if k.split(":")[0] not in watched}
    for id_, fields in watched.items():
        p, g = products[id_], GROUPS[products[id_]["type"]]
        for field, spec in fields.items():
            text, problem = pages[spec["url"]]
            row = {"id": f"{id_}:{field}", "name": f"{name_of(p)} ({terms.FIELDS[field][0]})", "group": g, "url": spec["url"]}
            try:
                if problem:
                    raise Unsure(problem)
                waiting = {row["id"]: before[row["id"]]} if row["id"] in before else {}
                old, now = p[field], new_terms(p, field, spec, text, waiting)
                seen += 1
                if now:
                    picks = apply_terms(p, field, now, picks)
                    p["termsChanged"] = NOW
                    changed.append({**row, "from": old, "to": p[field]})
                elif terms.read(text, spec) == waiting.get(row["id"]):
                    pending.update(waiting)
            except Unsure as why:
                if not any(c["url"] == row["url"] for c in closed):  # one line per page is enough
                    closed.append({**row, "why": str(why)})
            except Review as why:
                pending.update(waiting)  # still confirmed at the next check
                review.append({**row, "why": str(why)})

    if changed and not dry:
        for path, rows in files.items():
            text = json.dumps(rows, indent=INDENT[path], ensure_ascii=False) + NEWLINE[path]
            if text != open(path, encoding="utf8").read():
                open(path, "w", encoding="utf8").write(text)
        open(PICKS, "w", encoding="utf8").write(picks)
        json.dump(known, open(WATCH, "w", encoding="utf8"), indent=1, ensure_ascii=False)
        open(WATCH, "a").write("\n")
    manual = manual_of(products, known)
    manual += [{"id": f"{i}:{f}", "name": f"{name_of(p)} ({label})", "group": GROUPS[p["type"]], "why": "o valor não aparece de forma clara na página", "url": p["officialUrl"]}
               for i, p in products.items() for f, (label, *_) in terms.FIELDS.items() if terms.figures(p.get(f)) and f not in known.get("terms", {}).get(i, {})]
    year = None if dry else turn_year()
    status = {"ran": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"), "scope": group, "checked": checked,
              "changed": changed, "review": review, "manual": manual, "closed": closed, "year": year, "terms": seen, "pending": pending}
    if banks is not None:
        status["banks"] = banks
    json.dump(status, open(STATUS, "w", encoding="utf8"), indent=1, ensure_ascii=False)
    print(f"checked {sum(checked.values())} rates and {seen} fees or bonuses, changed {len(changed)}, waiting {len(pending)}, review {len(review)}, did not open {len(closed)}, manual {len(manual)}")
    for c in changed:
        print("  changed", c["id"], "|", c["from"], "->", c["to"])
    for k, v in pending.items():
        print("  waiting", k, "|", *v)
    for r in review + closed:
        print("  review " if r in review else "  closed ", r["id"], "|", r["why"])


def last_report():
    """The report of the check before this one, given by the workflow."""
    try:
        return json.load(open(os.environ.get("PREVIOUS", ""), encoding="utf8"))
    except (OSError, ValueError):
        return {}


def manual_of(products, known):
    manual = [{"id": i, "name": name_of(products[i]), "group": GROUPS[products[i]["type"]], "why": why, "url": products[i]["officialUrl"]}
              for i, why in known["manual"].items() if i in products]
    manual += [{"id": i, "name": name_of(p), "group": "mortgage", "why": "a taxa não aparece de forma clara na página", "url": p["officialUrl"]}
               for i, p in products.items() if p["type"] == "mortgage" and i not in MORTGAGES and main_rates(p) and i not in known["manual"]]
    return manual


def site_brands():
    """Product id -> the short bank name the site shows ("Ally", not "Ally Bank")."""
    source = open("src/data/products.generated.ts", encoding="utf8").read()
    return {p["id"]: p["brand"] for p in json.loads(source[source.index("= [") + 2:source.rindex("];") + 1])}


def by_bank(products, brands, read, changed, review, manual, closed):
    """Deposit accounts of each bank: how many were read, changed, need a review, are checked by hand or did not open."""
    banks = {}
    lists = {"checked": read, **{k: {x["id"] for x in rows} for k, rows in (("changed", changed), ("review", review), ("manual", manual), ("closed", closed))}}
    for i, p in products.items():
        if GROUPS[p["type"]] == "savings" and any(i in ids for ids in lists.values()):
            row = banks.setdefault(brands.get(i) or p["institution"], {"accounts": 0, **dict.fromkeys(lists, 0)})
            row["accounts"] += 1
            for key, ids in lists.items():
                row[key] += i in ids
    return [{"name": name, **banks[name]} for name in sorted(banks, key=str.lower)]


def turn_year():
    """From January 1, New York time, titles that say (2026) say (2027). Returns the new year when it changed."""
    source = open(YEAR_FILE, encoding="utf8").read()
    shown = int(re.search(r"SITE_YEAR = (\d{4})", source).group(1))
    now = int(TODAY[:4])
    if now <= shown:
        return None
    open(YEAR_FILE, "w", encoding="utf8").write(source.replace(f"SITE_YEAR = {shown}", f"SITE_YEAR = {now}"))
    return now


def cap(previous):
    """Exit with an error when this month's builds reached the limit."""
    try:
        runs = json.load(open(previous, encoding="utf8")).get("runs", [])
    except (OSError, ValueError):
        runs = []
    used = sum(r["outcome"] == "publicado" and r["t"][:7] == TODAY[:7] for r in runs)
    print(f"{used} of {MONTH_CAP} builds used this month")
    if used >= MONTH_CAP:
        sys.exit(1)


def announced(count, result):
    """Note the IndexNow result in the report."""
    status = json.load(open(STATUS, encoding="utf8"))
    old = status.get("notice") or {}
    now = datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds")
    status["notice"] = {"t": now, "count": int(count), "result": result} if int(count) or result != "ok" else {**old, "checked": now}
    json.dump(status, open(STATUS, "w", encoding="utf8"), indent=1, ensure_ascii=False)


def record(previous, outcome, run_url):
    """Add this run to the history the Control Center shows."""
    status = json.load(open(STATUS, encoding="utf8"))
    try:
        old = json.load(open(previous, encoding="utf8"))
    except (OSError, ValueError):
        old = {}
    guide_only = status["scope"] == "guide"
    line = {"t": status["ran"], "scope": status["scope"]}
    if guide_only:  # the panel keeps showing the last check of the rates
        status = {**status, **old, "changed": [], "article": status.get("article")}
    else:
        # A page that fails now and then is normal; one that stays closed for 3 days (6 runs) needs a person.
        before = old.get("misses", {})
        status["misses"] = {**({} if status["scope"] == "all" else before), **{c["id"]: before.get(c["id"], 0) + 1 for c in status.get("closed", [])}}
        status["review"] += [{**c, "why": c["why"] + " (há 3 dias)"} for c in status.get("closed", []) if status["misses"][c["id"]] >= 6]
        status.setdefault("banks", old.get("banks", []))
    status.update(outcome=outcome, run=run_url)
    changes = [{**c, "t": line["t"]} for c in status["changed"]] if outcome == "publicado" else []
    status["changes"] = (changes + old.get("changes", []))[:60]
    line.update(checked=0 if guide_only else sum(status["checked"].values()), changed=len(status["changed"]),
                review=0 if guide_only else len(status["review"]), outcome=outcome, run=run_url)
    # The guide scripts/add-guide.py picked in this run. One held by the build limit waits for the next run.
    article = status.pop("article", None)
    if article:
        ok = article["result"] == "aceito"
        article["result"] = article["result"] if not ok else "publicado" if outcome == "publicado" else outcome
    status["articles"] = (([{**article, "t": line["t"]}] if article else []) + old.get("articles", []))[:60]
    status["runs"] = ([line] + old.get("runs", []))[:120]
    status["notice"] = old.get("notice")
    status["cap"] = MONTH_CAP
    json.dump(status, open(STATUS, "w", encoding="utf8"), indent=1, ensure_ascii=False)


INDENT, NEWLINE = {}, {}
for _path in glob.glob("data/product-research/*.json"):
    _raw = open(_path, encoding="utf8").read()
    _m = re.search(r"\n( +)\S", _raw)
    INDENT[_path], NEWLINE[_path] = (len(_m.group(1)) if _m else None), "\n" if _raw.endswith("\n") else ""

if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if args[:1] == ["learn"]:
        learn(load()[1], args[1:])
    elif args == ["learn-terms"]:
        learn_terms(load()[1])
    elif args[:1] == ["check"] and (args[1:] or ["all"])[0] in ("all", "mortgage", "savings", "loans", "cards"):
        check((args[1:] or ["all"])[0], "--dry-run" in sys.argv)
    elif args == ["check", "guide"]:
        only_guide()
    elif args[:1] == ["due"] and len(args) == 2:
        turn = due(json.load(open(args[1], encoding="utf8")).get("runs", []), datetime.datetime.now(ZoneInfo("America/New_York")))
        print(f"{turn[0]} {turn[1].astimezone(datetime.timezone.utc):%Y-%m-%dT%H:%M:%SZ}" if turn else "no")
    elif args[:1] == ["cap"] and len(args) == 2:
        cap(args[1])
    elif args[:1] == ["announced"] and len(args) == 3:
        announced(*args[1:])
    elif args[:1] == ["record"] and len(args) == 4:
        record(*args[1:])
    else:
        sys.exit(__doc__)
