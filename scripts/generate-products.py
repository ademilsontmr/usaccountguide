"""Build src/data/products.generated.ts from data/product-research/*.json.

Usage: python3 scripts/generate-products.py data/product-research src/data/products.generated.ts

Each research file holds products copied from institutions' official pages,
with source URLs and an as-of date. Low-confidence products and products
without an official URL are dropped so the site never shows unverified terms.
"""
import glob
import json
import re
import sys

research_dir, out_path = sys.argv[1], sys.argv[2]

# Brand fallback for research files written before the "brand" field existed.
BRAND_BY_PREFIX = {
    "chase-": "Chase", "bank-of-america-": "Bank of America", "bofa-": "Bank of America",
    "wells-fargo-": "Wells Fargo", "citi-": "Citi", "us-bank-": "U.S. Bank", "pnc-": "PNC",
    "capital-one-": "Capital One", "ally-": "Ally", "schwab-": "Charles Schwab", "sofi-": "SoFi",
    "marcus-": "Marcus", "amex-": "American Express", "synchrony-": "Synchrony", "barclays-": "Barclays",
    "cit-": "CIT Bank", "varo-": "Varo", "discover-": "Discover", "chime-": "Chime",
}


def brand_for(raw):
    if raw.get("brand"):
        return str(raw["brand"]).strip()
    for prefix, brand in BRAND_BY_PREFIX.items():
        if raw["id"].startswith(prefix):
            return brand
    return raw["institution"]


def editorial_for(raw):
    e = raw.get("editorial") or {}
    if all(e.get(k) for k in ("bestFor", "why", "goodFor", "watchOut")):
        return {k: strip_asides(e[k]) for k in ("bestFor", "why", "goodFor", "watchOut")}
    return None


STR_FIELDS = [
    "earlyWithdrawalPenalty", "loanAmount", "loanTerms", "originationFee", "fundingTime",
    "category", "introApr", "balanceTransferFee", "annualFee", "monthlyFee", "monthlyFeeWaiver",
    "minimumDeposit", "minimumBalanceForRate", "overdraft", "foreignTransactionFee", "insurance",
    "access", "creditRequirement", "rewards", "welcomeBonus", "graduation", "reportsToBureaus", "eligibility",
]
LIST_FIELDS = ["perks", "otherFees", "restrictions", "highlights", "sourceUrls"]


# Researcher asides such as "(amount not stated on page)" are notes to us, not reader copy.
ASIDE = re.compile(
    r"\s*\((?:[^()]*\b(?:on (?:the )?(?:product )?page|not stated|not itemized|not listed|not named|not specified|as stated)\b[^()]*)\)|;\s*checked \d{4}-\d{2}-\d{2}",
    re.I,
)


def strip_asides(text):
    return ASIDE.sub("", str(text)).strip()


def clean(value):
    if value is None:
        return None
    if isinstance(value, (list, dict)):
        return value
    text = strip_asides(value)
    if re.search(r"on (?:the )?product page", text, re.I):
        return None
    return text or None


products, dropped, seen = [], [], set()
for path in sorted(glob.glob(f"{research_dir}/*.json")):
    for raw in json.load(open(path)):
        if raw.get("confidence") == "low" or not raw.get("officialUrl") or raw.get("id") in seen:
            dropped.append(raw.get("id", "?"))
            continue
        seen.add(raw["id"])
        rate = raw.get("rate") or {}
        item = {
            "id": raw["id"],
            "brand": brand_for(raw),
            "institution": strip_asides(raw["institution"]),
            "product": raw["product"],
            "type": raw["type"],
            "rate": {
                "kind": rate.get("kind") or ("APR" if raw["type"] == "credit-card" else "APY"),
                "value": clean(rate.get("value")) or "Not stated",
                "conditions": clean(rate.get("conditions")),
            },
        }
        for field in STR_FIELDS:
            item[field] = clean(raw.get(field))
        for field in LIST_FIELDS:
            item[field] = [strip_asides(x) for x in (raw.get(field) or []) if strip_asides(x)]
        item["rateTable"] = [
            {"label": strip_asides(t.get("label", "")), "value": strip_asides(t.get("value", ""))}
            for t in (raw.get("rateTable") or [])
            if t.get("label") and t.get("value")
        ]
        item["officialUrl"] = raw["officialUrl"]
        item["asOf"] = clean(raw.get("asOf")) or "checked"
        # Date the published terms last actually changed (YYYY-MM-DD, or with the New York time), as opposed to asOf, the last check.
        item["termsChanged"] = clean(raw.get("termsChanged")) or None
        item["editorial"] = editorial_for(raw)
        products.append(item)

src = f'''/**
 * Real bank accounts and credit cards, with terms copied from each
 * institution's official pages (see sourceUrls / asOf). Generated — do not
 * hand-edit. Update data/product-research/*.json and run:
 *   python3 scripts/generate-products.py data/product-research src/data/products.generated.ts
 */
import type {{ FinancialProduct }} from "@/data/product-types";

export const PRODUCTS_CHECKED = "December 2026";

export const products: FinancialProduct[] = {json.dumps(products, indent=2, ensure_ascii=False)};

export const productById = (id: string) => products.find((p) => p.id === id);
'''
open(out_path, "w").write(src)
print(f"kept {len(products)} products; dropped {len(dropped)}: {', '.join(dropped) or '-'}")
