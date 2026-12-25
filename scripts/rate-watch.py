"""Check published rates against the institutions' own pages.

  python3 scripts/rate-watch.py learn            # (re)build data/rate-watch.json from pages that still show our rates
  python3 scripts/rate-watch.py check [group]    # compare; apply safe changes; write rate-status.json
      group: all (default), mortgage, savings, loans, cards      --dry-run: change no data file

Rules: read only pages robots.txt allows, never work around a site that refuses
automated reading, and publish a new number only when it is unambiguous. All
else is listed for a person to review. Python standard library only.
"""
import datetime
import glob
import html
import json
import re
import subprocess
import sys
import threading
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlsplit

AGENT = "Mozilla/5.0 (compatible; rate-check/1.0)"
WATCH, STATUS, PICKS = "data/rate-watch.json", "rate-status.json", "src/data/comparison-picks.ts"
GROUPS = {"mortgage": "mortgage", "savings": "savings", "checking": "savings", "money-market": "savings", "cd": "savings",
          "personal-loan": "loans", "auto-loan": "loans", "credit-card": "cards"}
MAX_MOVE = {"mortgage": 0.75, "savings": 0.75, "loans": 1.5, "cards": 1.0}
# Pages whose wording matches our number but is about something else, or whose table rows cannot be told apart.
BY_HAND = {"schwab-bank-investor-checking": "a página cita a mesma taxa para outra conta",
           "navy-federal-standard-certificate": "a tabela não identifica os prazos com segurança"}
PCT = re.compile(r"(?<![\d.])\d{1,2}\.\d{1,3} ?%")
TODAY = (datetime.datetime.now(datetime.timezone.utc) - datetime.timedelta(hours=5)).date().isoformat()


# ---------------------------------------------------------------- reading
def curl(url):
    r = subprocess.run(["curl", "-sL", "--compressed", "-m", "20", "--retry", "1", "-A", AGENT,
                        "-w", "\n%{http_code} %{content_type}", "--", url], capture_output=True)
    body, _, meta = r.stdout.decode("utf8", "ignore").rpartition("\n")
    code, _, kind = meta.partition(" ")
    return code, kind, body


def page_text(body):
    body = re.sub(r"(?s)<(script|style)\b.*?</\1>", " ", body)
    return re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", " ", body)))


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


def fetch_all(urls):
    """url -> (text, problem)"""
    hosts = sorted({"{0.scheme}://{0.netloc}".format(urlsplit(u)) for u in urls})
    locks = {h: threading.Lock() for h in hosts}  # one request at a time per site
    with ThreadPoolExecutor(12) as pool:
        robots = dict(zip(hosts, pool.map(lambda h: curl(h + "/robots.txt"), hosts)))

        def one(u):
            s = urlsplit(u)
            code, kind, body = robots["{0.scheme}://{0.netloc}".format(s)]
            if code == "200" and "html" not in kind and not robots_allows(body, s.path + ("?" + s.query if s.query else "")):
                return "", "o site pede que robôs não leiam esta página"
            with locks["{0.scheme}://{0.netloc}".format(s)]:
                code, kind, body = curl(u)
            if code != "200":
                return "", "o site recusou a leitura automática" if code in ("401", "403", "429") else f"não abriu (HTTP {code})"
            return (page_text(body), None) if "html" in kind else ("", "não é uma página comum (PDF)")

        return dict(zip(urls, pool.map(one, urls)))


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
    return part(before) + r"(?<![\d.])(\d{1,2}\.\d{1,3}) ?%" + part(after)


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


def learn(products):
    pages = fetch_all(sorted({u for p in products.values() for u in urls_of(p)}))
    watch, manual = {}, {}
    for id_, p in products.items():
        if id_ in MORTGAGES:
            continue
        rates = main_rates(p)
        if not rates:
            continue
        if id_ in BY_HAND:
            manual[id_] = BY_HAND[id_]
            continue
        problems = [pages[u][1] for u in urls_of(p) if pages[u][1]]
        for u in urls_of(p):
            text = pages[u][0]
            anchors = {r: learn_anchor(text, r) for r in dict.fromkeys(rates + table_rates(p))} if text else {}
            if text and all(anchors[r] for r in rates):
                also = [r for r in pct((p.get("rate") or {}).get("conditions")) if r not in anchors and r in pct(text)]
                watch[id_] = {"url": u, "anchors": {k: v for k, v in anchors.items() if v}, "also": also}
                break
        else:
            manual[id_] = problems[0] if len(problems) == len(urls_of(p)) else "a taxa não aparece de forma clara na página"
    json.dump({"watch": watch, "manual": manual}, open(WATCH, "w", encoding="utf8"), indent=1, ensure_ascii=False)
    open(WATCH, "a").write("\n")
    print(f"{len(watch)} watched, {len(manual)} manual, {len(MORTGAGES)} mortgage tables")


class Review(Exception):
    """A person must look at this one."""


def compare(p, spec, text, group):
    moves = {}
    for old, (before, after) in spec["anchors"].items():
        found = set(re.findall(pattern(before, after), text))
        if len(found) != 1:
            raise Review("a página mudou de formato; não achei a taxa com segurança")
        moves[old] = found.pop() + "%"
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
    if any(sum(a in pct(r.get("value")) for r in p.get("rateTable") or []) > 1 for a in changed):
        raise Review("a taxa mudou, mas vale para mais de um prazo na nossa tabela; confira cada linha")
    if set(table_rates(p)) - set(moves):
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


MORTGAGES = {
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
            if abs(float(a[:-1]) - float(b[:-1])) > MAX_MOVE["mortgage"]:
                raise Review(f"mudança grande demais para publicar sozinho: {key}, {a} para {b}")
    if table == p["rateTable"] and value == p["rate"]["value"]:
        return None
    return {"rate": {**p["rate"], "value": value, "conditions": conditions}, "rateTable": table}


# ---------------------------------------------------------------- run
def check(group, dry):
    files, products = load()
    known = json.load(open(WATCH, encoding="utf8"))
    in_group = lambda p: group in ("all", GROUPS[p["type"]])
    specs = {i: s["url"] for i, s in known["watch"].items() if i in products and in_group(products[i])}
    specs.update({i: u for i, (u, _) in MORTGAGES.items() if in_group(products[i])})
    pages = fetch_all(sorted(set(specs.values())))
    picks = open(PICKS, encoding="utf8").read()
    checked, changed, review = {}, [], []
    leaders = {k: order(products, k) for k in ("savings", "money-market", "cd")}
    note = lambda p, why: review.append({"id": p["id"], "name": name_of(p), "group": GROUPS[p["type"]], "why": why, "url": specs[p["id"]]})

    for id_, url in specs.items():
        p, g = products[id_], GROUPS[products[id_]["type"]]
        text, problem = pages[url]
        if problem:
            note(p, problem)
            continue
        old = p["rate"]["value"]
        try:
            if id_ in MORTGAGES:
                new = check_mortgage(p, text)
                checked[g] = checked.get(g, 0) + 1
                if not new:
                    continue
                stale = {r: r for r in pct(old) if r not in pct(new["rate"]["value"])}
                if stale and other_mentions(p, stale):
                    raise Review(f"mudou, mas a taxa antiga também está em textos de {', '.join(other_mentions(p, stale))}")
                p.update(new, asOf=f"{TODAY} (checked)")
            else:
                moves = compare(p, known["watch"][id_], text, g)
                checked[g] = checked.get(g, 0) + 1
                if not moves:
                    continue
                elsewhere = other_mentions(p, moves)
                if elsewhere:
                    raise Review(f"mudou para {', '.join(moves.values())}, mas a taxa antiga também está em textos de {', '.join(elsewhere)}")
                backup = json.loads(json.dumps(p))
                p.update(swap(p, moves))
                if p["type"] in leaders and order(products, p["type"]) != leaders[p["type"]]:
                    p.update(backup)
                    raise Review(f"mudou para {', '.join(moves.values())} e altera quem tem a maior taxa; os textos precisam de revisão")
                picks = swap_picks(picks, id_, moves)
                spec = known["watch"][id_]
                spec["anchors"] = {moves.get(k, k): v for k, v in spec["anchors"].items()}
            p["termsChanged"] = TODAY
            changed.append({"id": id_, "name": name_of(p), "group": g, "from": old, "to": p["rate"]["value"], "url": url})
        except Review as why:
            note(p, str(why))

    if changed and not dry:
        for path, rows in files.items():
            text = json.dumps(rows, indent=INDENT[path], ensure_ascii=False) + NEWLINE[path]
            if text != open(path, encoding="utf8").read():
                open(path, "w", encoding="utf8").write(text)
        open(PICKS, "w", encoding="utf8").write(picks)
        json.dump(known, open(WATCH, "w", encoding="utf8"), indent=1, ensure_ascii=False)
        open(WATCH, "a").write("\n")
    manual = [{"id": i, "name": name_of(products[i]), "group": GROUPS[products[i]["type"]], "why": why, "url": products[i]["officialUrl"]}
              for i, why in known["manual"].items() if i in products]
    manual += [{"id": i, "name": name_of(p), "group": "mortgage", "why": "a taxa não aparece de forma clara na página", "url": p["officialUrl"]}
               for i, p in products.items() if p["type"] == "mortgage" and i not in MORTGAGES and main_rates(p) and i not in known["manual"]]
    status = {"ran": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"), "scope": group, "checked": checked,
              "changed": changed, "review": review, "manual": manual}
    json.dump(status, open(STATUS, "w", encoding="utf8"), indent=1, ensure_ascii=False)
    print(f"checked {sum(checked.values())}, changed {len(changed)}, review {len(review)}, manual {len(manual)}")
    for c in changed:
        print("  changed", c["id"], "|", c["from"], "->", c["to"])
    for r in review:
        print("  review ", r["id"], "|", r["why"])


def record(previous, outcome, run_url):
    """Add this run to the history the Control Center shows."""
    status = json.load(open(STATUS, encoding="utf8"))
    try:
        old = json.load(open(previous, encoding="utf8"))
    except (OSError, ValueError):
        old = {}
    status.update(outcome=outcome, run=run_url)
    changes = [{**c, "t": status["ran"]} for c in status["changed"]] if outcome == "publicado" else []
    status["changes"] = (changes + old.get("changes", []))[:60]
    line = {"t": status["ran"], "scope": status["scope"], "checked": sum(status["checked"].values()), "changed": len(status["changed"]),
            "review": len(status["review"]), "outcome": outcome, "run": run_url}
    status["runs"] = ([line] + old.get("runs", []))[:60]
    json.dump(status, open(STATUS, "w", encoding="utf8"), indent=1, ensure_ascii=False)


INDENT, NEWLINE = {}, {}
for _path in glob.glob("data/product-research/*.json"):
    _raw = open(_path, encoding="utf8").read()
    _m = re.search(r"\n( +)\S", _raw)
    INDENT[_path], NEWLINE[_path] = (len(_m.group(1)) if _m else None), "\n" if _raw.endswith("\n") else ""

if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if args[:1] == ["learn"]:
        learn(load()[1])
    elif args[:1] == ["check"] and (args[1:] or ["all"])[0] in ("all", "mortgage", "savings", "loans", "cards"):
        check((args[1:] or ["all"])[0], "--dry-run" in sys.argv)
    elif args[:1] == ["record"] and len(args) == 4:
        record(*args[1:])
    else:
        sys.exit(__doc__)
