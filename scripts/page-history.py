"""List the pages created or updated in the last days, and why, for the Control Center.

  python3 scripts/page-history.py out.json

Reads the Git history of public/sitemap.xml: a new address is a new page, a later <lastmod> is an update. The reason comes
from what changed in the same commit (product terms, new guides, the year in titles). A commit may explain itself in
Portuguese with a line "Motivo: ..." in its message; otherwise its subject is shown. Python standard library only.
"""
import datetime
import json
import re
import subprocess
import sys

DAYS = 8  # one more than the panel shows, which cuts at exactly 7 days
SITEMAP, PRODUCTS, YEAR = "public/sitemap.xml", "src/data/products.generated.ts", "src/data/year.ts"
LOANS = ("personal-loan", "auto-loan", "mortgage")
SECTIONS = {"cards": ("/best-credit-cards/", "cartões"), "banks": ("/best-banks/", "contas"), "loans": ("/best-loans/", "empréstimos")}
PRODUCT_PAGE = re.compile(r"/best-(?:credit-cards/cards|banks/accounts|loans/lenders)/([^/]+)/")
FIELDS = {
    "rate": "taxa", "rateTable": "tabela de taxas", "annualFee": "anuidade", "monthlyFee": "tarifa mensal", "monthlyFeeWaiver": "isenção da tarifa",
    "introApr": "taxa promocional", "balanceTransferFee": "tarifa de transferência de saldo", "originationFee": "tarifa de abertura",
    "loanAmount": "valor do empréstimo", "loanTerms": "prazos", "fundingTime": "prazo de liberação", "minimumDeposit": "depósito mínimo",
    "minimumBalanceForRate": "saldo mínimo", "earlyWithdrawalPenalty": "multa por resgate", "overdraft": "cheque especial",
    "foreignTransactionFee": "tarifa no exterior", "rewards": "recompensas", "welcomeBonus": "bônus de entrada", "perks": "benefícios",
    "creditRequirement": "exigência de crédito", "eligibility": "elegibilidade", "otherFees": "outras tarifas", "restrictions": "restrições",
}
NEW = [(p, "Página de categoria nova") for p in ("/debt/", "/credit/", "/mortgages/", "/auto-loans/", "/banking/", "/loans/", "/fundamentals/")] + [
       ("/guides/page/", "Nova página da lista de guias"), ("/guides/", "Guia novo"), ("/glossary/", "Termo novo no glossário"),
       ("/calculators/", "Calculadora nova"), ("/payments/", "Tabela de pagamento nova"), ("/institutions/", "Instituição nova"),
       ("/best-credit-cards/cards/", "Cartão novo"), ("/best-banks/accounts/", "Conta nova"), ("/best-loans/lenders/", "Empréstimo novo"),
       ("/best-", "Comparação nova")]
FIXED = {"/": "Página inicial", "/guides/": "Lista de guias", "/glossary/": "Glossário", "/calculators/": "Calculadoras", "/institutions/": "Instituições",
         "/best-credit-cards/cards/": "Lista de cartões", "/best-banks/accounts/": "Lista de contas", "/best-loans/lenders/": "Lista de empréstimos"}


def git(*args):
    r = subprocess.run(["git", *args], capture_output=True, text=True, encoding="utf8")
    return r.stdout if r.returncode == 0 else ""


def read_sitemap(text):
    return dict(re.findall(r"<loc>https://[^/<]+([^<]*)</loc>\s*<lastmod>([^<]+)", text))


def read_products(text):
    return {p["id"]: p for p in json.loads(text[text.index("= [") + 2:text.rindex("];") + 1])} if "= [" in text else {}


def read_titles():
    titles = {}
    for file, base in (("guides", "guides"), ("glossary", "glossary")):
        source = open(f"src/data/{file}.ts", encoding="utf8").read()
        for slug, title in re.findall(r'slug: "([^"]+)",\s*(?:title|term):\s*"((?:[^"\\]|\\.)+)"', source):
            titles[f"/{base}/{slug}/"] = json.loads(f'"{title}"')
    for slug, title in re.findall(r'term\(\s*"([^"]+)",\s*"((?:[^"\\]|\\.)+)"', open("src/data/glossary-additions.ts", encoding="utf8").read()):
        titles[f"/glossary/{slug}/"] = json.loads(f'"{title}"')
    for file in ("comparisons", "comparisons-more", "comparisons-loans"):
        source = open(f"src/data/{file}.ts", encoding="utf8").read()
        for hub, slug, title in re.findall(r'hub: "([^"]+)",\s*slug: "([^"]*)",[\s\S]*?\bh1:\s*["`]([^"`]+)["`]', source):
            titles[f"/{hub}/{slug}/".replace("//", "/")] = re.sub(r" \(\$\{\w+\}\)", "", title)
    return titles


def name_of(p):
    brand = p.get("brand") or p["institution"]
    return p["product"] if brand.lower() in p["product"].lower() else f"{brand} {p['product']}"


def slug_of(brand):
    return re.sub(r"[^a-z0-9]+", "-", brand.lower().replace("&", "and")).strip("-")


def section(p):
    return "cards" if p["type"] == "credit-card" else "loans" if p["type"] in LOANS else "banks"


def title_of(path, products, titles):
    last = path.strip("/").split("/")[-1]
    if path in FIXED:
        return FIXED[path]
    if path in titles:
        return titles[path]
    if path.startswith("/institutions/"):
        return next((p["brand"] for p in products.values() if slug_of(p["brand"]) == last), last)
    if PRODUCT_PAGE.fullmatch(path) and last in products:
        return name_of(products[last])
    if path.startswith("/guides/page/"):
        return f"Lista de guias, página {last}"
    if "/page/" in path:  # a later page of a guide category: /credit/page/2/
        return f"Categoria {path.split('/')[1]}, página {last}"
    if "-vs-" in last and all(i in products for i in last.split("-vs-", 1)):
        return " x ".join(name_of(products[i]) for i in last.split("-vs-", 1))
    text = re.sub(r"^\d+", lambda n: f"${int(n.group()):,}", last.replace("-", " ")) if path.startswith("/payments/") else last.replace("-", " ")
    return text[:1].upper() + text[1:]


def names(items):
    items = list(items)
    return ", ".join(items[:3]) + (f" e mais {len(items) - 3}" if len(items) > 3 else "")


def what_changed(old, new):
    """'Taxa: 6.75% → 6.90%; mudou também: anuidade', or None when no published term differs."""
    fields = [f for f in FIELDS if old.get(f) != new.get(f)]
    a, b = (old.get("rate") or {}).get("value"), (new.get("rate") or {}).get("value")
    if a != b:
        rest = [FIELDS[f] for f in fields if f not in ("rate", "rateTable")]
        return f"Taxa: {a} → {b}" + (f"; mudou também: {', '.join(rest)}" if rest else "")
    if fields == ["rate"]:
        return "Condições da taxa mudaram"
    return f"Mudou: {', '.join(FIELDS[f] for f in fields)}" if fields else None


def reason(path, is_new, lastmod, before, after, created, titles):
    if is_new:
        return next((text for start, text in NEW if path.startswith(start)), "Página nova")
    last = path.strip("/").split("/")[-1]
    product = PRODUCT_PAGE.fullmatch(path)
    if product and last in after and last in before:
        return what_changed(before[last], after[last]) or "Dados do produto revisados"
    # Lists take the date of the products they show, so only products dated in this commit can be the cause.
    moved = [p for i, p in after.items() if p.get("termsChanged") and p["termsChanged"] != before.get(i, {}).get("termsChanged")]
    dated = [p for p in moved if p["termsChanged"] == lastmod]
    if path.startswith("/institutions/"):
        mine = dated if path == "/institutions/" else [p for p in dated if slug_of(p["brand"]) == last]
        if mine:
            return f"Dados novos de {names(map(name_of, mine))}"
    for key, (base, label) in SECTIONS.items():
        mine = [p for p in dated if section(p) == key]
        if not path.startswith(base) or not mine:
            continue
        if "-vs-" in last:
            mine = [p for p in mine if p["id"] in last.split("-vs-", 1)]
        elif len(path.strip("/").split("/")) == 2 and last not in ("cards", "accounts", "lenders", "compare") and len(mine) > 1:
            return f"Dados novos de {label} que aparecem nesta comparação"
        if mine:
            return f"Dados novos de {names(map(name_of, mine))}"
    for base, label in (("/guides/", "guia"), ("/glossary/", "termo")):
        fresh = [titles.get(p, p) for p in created if p.startswith(base) and not p.startswith("/guides/page/")]
        if fresh and (path in ("/", base) or path.startswith(base + "page/")):
            return f"Lista com {label if len(fresh) == 1 else label + 's'} {'novo' if len(fresh) == 1 else 'novos'}: {names(fresh)}"
    return "Conteúdo revisado"


def events_of(commit, old, new, live, before, after, titles, years=None):
    """Group the pages of one commit by reason. `live` is today's sitemap: a date that was taken back later is no update."""
    created = [p for p in new if p not in old and p in live]
    updated = [p for p in new if p in old and old[p] < new[p] <= live.get(p, "")]
    groups = {}
    for path in created + updated:
        why = reason(path, path in created, new[path], before, after, created, titles)
        groups.setdefault((path in created, why), []).append(path)
    if years and years[0] != years[1]:
        titled = [p for p in new if re.fullmatch(r"/best-(banks|credit-cards|loans)/([a-z0-9-]+/)?", p) and p not in created + updated]
        groups[(False, f"Ano no título passou de {years[0]} para {years[1]}")] = titled
    return [{**commit, "new": is_new, "why": why, "pages": [[p, title_of(p, after, titles)] for p in paths]}
            for (is_new, why), paths in groups.items() if paths]


def history(days=DAYS):
    titles, live, events = read_titles(), read_sitemap(git("show", f"HEAD:{SITEMAP}")), []
    if not live:
        sys.exit("The sitemap is not in the Git history")
    year = lambda rev: (re.findall(r"SITE_YEAR = (\d{4})", git("show", f"{rev}:{YEAR}")) or [None])[0]
    log = git("log", "--first-parent", f"--since={days} days ago", "--format=%H%x1f%cI%x1f%an%x1f%s%x1f%b%x1e", "--", SITEMAP, YEAR)
    for entry in filter(None, map(str.strip, log.split("\x1e"))):
        sha, when, author, subject, body = (entry.split("\x1f") + [""])[:5]
        old = read_sitemap(git("show", f"{sha}^:{SITEMAP}"))
        if not old:  # first commit, or a shallow clone: every page would look new
            continue
        told = re.search(r"^Motivo: *(.+)$", body, re.M)
        robot = author == "github-actions[bot]"
        commit = {"t": when, "sha": sha[:7], "robot": robot, "note": told.group(1).strip() if told else "" if robot else subject}
        years = (year(sha + "^"), year(sha))
        events += events_of(commit, old, read_sitemap(git("show", f"{sha}:{SITEMAP}")), live, read_products(git("show", f"{sha}^:{PRODUCTS}")),
                            read_products(git("show", f"{sha}:{PRODUCTS}")), titles, years if all(years) else None)
    return {"t": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"), "events": events}


if __name__ == "__main__":
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    result = history()
    json.dump(result, open(sys.argv[1], "w", encoding="utf8"), indent=1, ensure_ascii=False)
    print(f"{sum(len(e['pages']) for e in result['events'])} page changes in {len(result['events'])} groups")
