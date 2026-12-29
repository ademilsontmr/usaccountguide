"""Check a new guide written as JSON (see docs/guide-format.md) and add it to src/data/guides.ts.

  python3 scripts/add-guide.py check data/new-guides/x.json   # only report problems
  python3 scripts/add-guide.py add data/new-guides/x.json     # check, then add
  python3 scripts/add-guide.py pick                           # GitHub Actions: take the oldest guide waiting in a claude/ branch
  python3 scripts/add-guide.py og | drop "reason" | message   # GitHub Actions: after the build / if it failed / commit message

The check covers form, links, repetition and length. It cannot tell whether a statement is true. Python standard library only.
"""
import datetime
import hashlib
import json
import os
import re
import subprocess
import sys
from pathlib import Path
from urllib.parse import urlsplit
from zoneinfo import ZoneInfo

GUIDES, STATUS, INBOX = "src/data/guides.ts", "rate-status.json", "data/new-guides"
END = "\n];\n\nexport const guideBySlug"
TODAY = datetime.datetime.now(ZoneInfo("America/New_York")).date().isoformat()
MAX_AGE_DAYS = 3
CATEGORIES = {"Auto loans", "Banking", "Credit", "Debt", "Fundamentals", "Loans", "Mortgages", "Rates"}  # names in src/data/guide-categories.ts
SAME_CATEGORY = {"Rates": "Loans"}  # an older name that a guide in the queue may still use
BLOCKS = {  # type: (required, optional)
    "subheading": ({"text"}, set()), "list": ({"items"}, {"ordered"}), "table": ({"caption", "columns", "rows"}, {"note"}),
    "callout": ({"tone", "title", "text"}, set()), "steps": ({"items"}, set()), "formula": ({"expression", "legend"}, set()),
    "example": ({"title", "rows"}, {"text"}),
}
ITEMS = {"steps": ("items", {"title", "text"}), "formula": ("legend", {"symbol", "meaning"}), "example": ("rows", {"label", "value"})}
TEXTS = ("slug", "title", "excerpt", "category", "mainKeyword")
LISTS = ("keywords", "keyTakeaways", "sections", "faqs", "sources", "calculators", "related", "terms")
FORBIDDEN = re.compile(r"as an ai\b|language model|artificial intelligence|chatgpt|\bclaude\b|lorem ipsum|\bTODO\b|<[a-z/][^>]*>", re.I)
LINK = re.compile(r"\[\[([^|\]]+)\|([^\]]+)\]\]")
# These sites answer automated readers with an error even when the page exists, so an error there proves nothing.
SHY = ("ftc.gov", "consumerfinance.gov", "hud.gov", "investamerica.org")
STOP = set("a an and are be by can do does for from get how i in is it my of on or the to us usa vs what when which why with you your guide explained".split())


def words_in(text):
    return {re.sub(r"(ies|s)$", "", w) for w in re.findall(r"[a-z0-9]+", text.lower())} - STOP


def strings(value):
    if isinstance(value, str):
        yield value
    elif isinstance(value, (list, dict)):
        for v in value.values() if isinstance(value, dict) else value:
            yield from strings(v)


def visible(block):
    """The text a reader sees in one item of a section body."""
    skip = ("type", "tone", "ordered")
    text = block if isinstance(block, str) else " ".join(s for k, v in block.items() if k not in skip for s in strings(v))
    return LINK.sub(r"\1", text).replace("**", "")


def http_code(url):
    r = subprocess.run(["curl", "-sL", "-o", os.devnull, "-m", "25", "--retry", "2", "-A", "Mozilla/5.0 (compatible; link-check/1.0)",
                        "-w", "%{http_code}", "--", url], capture_output=True, text=True)
    return r.stdout.strip()


def shape(g):
    """Problems of form; the other checks need a guide with the right form."""
    if not isinstance(g, dict):
        return ["the file is not one JSON object"]
    bad = [f"unknown field: {k}" for k in g if k not in TEXTS + LISTS]
    bad += [f"{k} must be a text" for k in TEXTS if not isinstance(g.get(k), str) or not g[k].strip()]
    bad += [f"{k} must be a list" for k in LISTS if not isinstance(g.get(k), list)]
    if bad:
        return bad
    texts = lambda v: isinstance(v, list) and v and all(isinstance(x, str) and x.strip() for x in v)
    keys = lambda v, want: isinstance(v, dict) and set(v) == set(want) and all(isinstance(x, str) and x.strip() for x in v.values())
    bad += [f"{k} must hold only texts" for k in ("keywords", "keyTakeaways", "related") if not texts(g[k])]
    bad += [f"{k} must hold only texts" for k in ("calculators", "terms") if g[k] and not texts(g[k])]
    bad += ["each faq needs q and a" for f in g["faqs"] if not keys(f, ("q", "a"))]
    bad += ["each source needs label and href" for s in g["sources"] if not keys(s, ("label", "href"))]
    for s in g["sections"]:
        if not isinstance(s, dict) or set(s) != {"id", "heading", "body"} or not isinstance(s["body"], list) or not s["body"]:
            bad.append("each section needs id, heading and a body list")
            continue
        for b in s["body"]:
            if isinstance(b, str) and b.strip():
                continue
            kind = b.get("type") if isinstance(b, dict) else None
            need, extra = BLOCKS.get(kind, (None, None))
            if need is None or not need <= set(b) - {"type"} <= need | extra:
                bad.append(f"block not allowed or incomplete in {s['id']}: {kind}")
            elif kind == "list" and not texts(b["items"]):
                bad.append(f"list items in {s['id']} must be texts")
            elif kind == "callout" and b["tone"] not in ("tip", "warning", "info"):
                bad.append("callout tone must be tip, warning or info")
            elif kind == "table" and not (texts(b["columns"]) and isinstance(b["rows"], list) and b["rows"] and all(isinstance(r, list) and len(r) == len(b["columns"]) and all(isinstance(c, str) for c in r) for r in b["rows"])):
                bad.append(f"table in {s['id']}: every row needs one text per column")
            elif kind in ITEMS and not (isinstance(b[ITEMS[kind][0]], list) and all(keys(i, ITEMS[kind][1]) for i in b[ITEMS[kind][0]])):
                bad.append(f"{kind} in {s['id']}: items need {', '.join(sorted(ITEMS[kind][1]))}")
    return bad


def problems(g, source, sitemap, code=http_code):
    bad = shape(g)
    if bad:
        return bad
    paths = set(re.findall(r"<loc>https://[^/<]+([^<]*)</loc>", sitemap))
    existing = [(s, json.loads(f'"{t}"')) for s, t in re.findall(r'\n    slug: "([^"]+)",\s*title:\s*"((?:[^"\\]|\\.)+)"', source)]
    everything = " ".join(strings(g))
    article = [visible(b) for s in g["sections"] for b in s["body"]]
    count = len(" ".join(article).split())
    need = lambda ok, why: None if ok else bad.append(why)

    need(re.fullmatch(r"[a-z0-9]+(-[a-z0-9]+){1,8}", g["slug"]), "slug must be short words joined by hyphens")
    need(g["category"] in CATEGORIES, f"category must be one of {', '.join(sorted(CATEGORIES))}")
    need(20 <= len(g["title"]) <= 70, f"title has {len(g['title'])} characters; use 20 to 70")
    need(140 <= len(g["excerpt"]) <= 160, f"excerpt (meta description) has {len(g['excerpt'])} characters; use 140 to 160")
    need(count >= 600, f"the article has {count} words; at least 600 needed, without the FAQ")
    need(len(g["sections"]) >= 4, "at least 4 sections (H2) needed")
    need(len({s["id"] for s in g["sections"]}) == len(g["sections"]) and all(re.fullmatch(r"[a-z0-9-]+", s["id"]) for s in g["sections"]), "section ids must be unique and simple")
    need(3 <= len(g["keyTakeaways"]) <= 5, "3 to 5 key takeaways needed")
    need(3 <= len(g["faqs"]) <= 8, "3 to 8 questions needed")
    need(len(g["sources"]) >= 3, "at least 3 sources needed")
    need(len({s["label"] for s in g["sources"]}) == len(g["sources"]), "source labels must be unique")
    need(len(g["related"]) >= 2, "at least 2 related guides needed")
    key = words_in(g["mainKeyword"])
    need(key and key <= words_in(g["title"]), "the main keyword must be in the title")
    need(key <= words_in(article[0]), "the main keyword must be in the first paragraph")
    found = FORBIDDEN.search(everything)
    need(not found, f"text not allowed: {found.group(0) if found else ''}")
    seen = set()
    for text in (t for t in article if len(t) > 80):
        need(text not in seen, f"repeated paragraph: {text[:60]}")
        seen.add(text)

    need(f"/guides/{g['slug']}/" not in paths and g["slug"] not in dict(existing), "this guide already exists")
    for slug, title in existing:
        for a, b in ((words_in(g["slug"]), words_in(slug)), (words_in(g["title"]), words_in(title))):
            need(len(a & b) / max(len(a | b), 1) < 0.6, f"too close to the published guide {slug}")
    used = {k.lower() for block in re.findall(r"\n    keywords: \[([^\]]*)\]", source) for k in re.findall(r'"([^"]+)"', block)}
    need(g["mainKeyword"].lower() not in used, "a published guide already targets this main keyword")

    slugs = {"calculators": "/calculators/{}/", "related": "/guides/{}/", "terms": "/glossary/{}/"}
    bad += [f"{field}: {s} does not exist" for field, form in slugs.items() for s in g[field] if form.format(s) not in paths]
    links = [u for _, u in LINK.findall(everything)]
    inside = [u for u in links if u.startswith("/")]
    outside = {u for u in links if not u.startswith("/")} | {s["href"] for s in g["sources"]}
    need(len(set(inside)) >= 2, "at least 2 internal links needed in the text")
    bad += [f"internal link does not exist: {u}" for u in inside if u.split("#")[0].rstrip("/") + "/" not in paths]
    for url in sorted(outside):
        host = (urlsplit(url).hostname or "") if url.startswith("https://") else ""
        if not host or re.search(r'[\s"<>]', url):
            bad.append(f"external links need https: {url}")
        elif not any(host == h or host.endswith("." + h) for h in SHY):
            answer = code(url)
            need(answer.startswith("2") or answer in ("401", "403", "429"), f"link did not open ({answer}): {url}")
    return list(dict.fromkeys(bad))


def to_ts(value, pad=2):
    """TypeScript literal in the style of guides.ts. Bare keys matter: other scripts look for `slug: "..."`."""
    space = " " * (pad + 2)
    if isinstance(value, dict):
        key = lambda k: k if re.fullmatch(r"[A-Za-z]\w*", k) else json.dumps(k, ensure_ascii=False)
        rows = [f"{space}{key(k)}: {to_ts(v, pad + 2)},\n" for k, v in value.items()]
        return "{\n" + "".join(rows) + " " * pad + "}"
    if isinstance(value, list):
        return "[\n" + "".join(f"{space}{to_ts(v, pad + 2)},\n" for v in value) + " " * pad + "]" if value else "[]"
    return json.dumps(value, ensure_ascii=False)


def add(g, source):
    minutes = max(3, round(len(" ".join(visible(b) for s in g["sections"] for b in s["body"]).split()) / 200))
    keywords = list(dict.fromkeys([g["mainKeyword"], *g["keywords"]]))
    guide = {
        "slug": g["slug"], "title": g["title"], "excerpt": g["excerpt"], "category": SAME_CATEGORY.get(g["category"], g["category"]), "keywords": keywords, "readTime": f"{minutes} min",
        "author": "editorial-team", "reviewer": "", "published": TODAY, "updated": TODAY, "keyTakeaways": g["keyTakeaways"], "sections": g["sections"],
        "faqs": g["faqs"], "sources": [s["label"] for s in g["sources"]], "sourceLinks": {s["label"]: s["href"] for s in g["sources"]},
        "calculators": g["calculators"], "related": g["related"], "terms": g["terms"],
    }
    if source.count(END) != 1:
        raise SystemExit(f"{GUIDES} changed format")
    return source.replace(END, f"\n  {to_ts(guide)},{END}")


def read(path):
    return Path(path).read_text(encoding="utf8")


def report(article):
    status = json.loads(read(STATUS)) if os.path.exists(STATUS) else {}
    status["article"] = article
    Path(STATUS).write_text(json.dumps(status, indent=1, ensure_ascii=False), encoding="utf8")


def current():
    article = json.loads(read(STATUS)).get("article") if os.path.exists(STATUS) else None
    return article if article and article["result"] == "aceito" else None


def git(*args):
    return subprocess.run(["git", *args], capture_output=True, text=True, encoding="utf8").stdout


def pick():
    """Reads the file out of the branch; nothing else from that branch is used or run."""
    source, sitemap, rejected = read(GUIDES), read("public/sitemap.xml"), None
    oldest = datetime.datetime.now(datetime.timezone.utc).timestamp() - MAX_AGE_DAYS * 86400
    refs = git("for-each-ref", "--sort=committerdate", "--format=%(committerdate:unix) %(refname)", "refs/remotes/origin/claude/")
    for when, ref in (line.split(" ", 1) for line in refs.splitlines()):
        if int(when) < oldest:
            continue
        for path in git("ls-tree", "--name-only", ref, INBOX + "/").splitlines():
            if not re.fullmatch(INBOX + r"/[a-z0-9-]+\.json", path) or f'\n    slug: "{Path(path).stem}"' in source:
                continue
            try:
                g = json.loads(git("show", f"{ref}:{path}"))
                bad = problems(g, source, sitemap)
                if not bad and g["slug"] != Path(path).stem:
                    bad = ["the file name must be the slug"]
            except ValueError as why:
                bad = [f"invalid JSON: {why}"]
            if not bad:
                Path(GUIDES).write_text(add(g, source), encoding="utf8")
                report({"slug": g["slug"], "title": g["title"], "result": "aceito", "why": ""})
                print("accepted", g["slug"])
                return
            print("rejected", path, *bad, sep="\n  ")
            rejected = {"slug": Path(path).stem, "title": Path(path).stem, "result": "recusado", "why": "; ".join(bad)[:400]}
    if rejected:
        report(rejected)
    else:
        print("no guide waiting")


def check_og():
    """The new guide must have an Open Graph image of its own, different from every other one."""
    article = current()
    if not article:
        return
    root = Path(".output/public/og")
    mine = root / "guides" / f"{article['slug']}.png"
    if not mine.exists():
        raise SystemExit("the new guide has no Open Graph image")
    digest = lambda f: hashlib.sha256(f.read_bytes()).hexdigest()
    same = [str(f) for f in root.rglob("*.png") if f != mine and digest(f) == digest(mine)]
    if same:
        raise SystemExit(f"the Open Graph image repeats {same[0]}")
    print("Open Graph image is unique:", mine)


def main(args):
    if args[:1] in (["check"], ["add"]) and len(args) == 2:
        g, source = json.loads(read(args[1])), read(GUIDES)
        bad = problems(g, source, read("public/sitemap.xml"))
        if not bad and Path(args[1]).stem != g["slug"]:
            bad = ["the file name must be the slug"]
        if bad:
            sys.exit("Not ready:\n- " + "\n- ".join(bad))
        if args[0] == "add":
            Path(GUIDES).write_text(add(g, source), encoding="utf8")
        print("OK:", g["title"])
    elif args == ["pick"]:
        pick()
    elif args == ["og"]:
        check_og()
    elif args[:1] == ["drop"] and len(args) == 2:
        article = current() or sys.exit("no guide in this run")
        git("checkout", "--", GUIDES, "public/sitemap.xml")
        report({**article, "result": "recusado", "why": args[1]})
    elif args == ["message"]:
        article, rates = current(), json.loads(read(STATUS)).get("changed")
        print(f"Publish guide: {article['title']}" + ("\n\nAlso updates published rates." if rates else "") if article else "Update published rates")
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main(sys.argv[1:])
