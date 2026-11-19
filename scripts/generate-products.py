"""Build src/data/products.generated.ts from data/product-research/*.json.

Usage: python3 scripts/generate-products.py data/product-research src/data/products.generated.ts

Each research file holds products copied from institutions' official pages,
with source URLs and an as-of date. Low-confidence products and products
without an official URL are dropped so the site never shows unverified terms.
"""
import glob
import json
import sys

research_dir, out_path = sys.argv[1], sys.argv[2]

STR_FIELDS = [
    "category", "introApr", "balanceTransferFee", "annualFee", "monthlyFee", "monthlyFeeWaiver",
    "minimumDeposit", "minimumBalanceForRate", "overdraft", "foreignTransactionFee", "insurance",
    "access", "creditRequirement", "rewards", "welcomeBonus", "graduation", "reportsToBureaus", "eligibility",
]
LIST_FIELDS = ["perks", "otherFees", "restrictions", "highlights", "sourceUrls"]


def clean(value):
    if value is None:
        return None
    if isinstance(value, (list, dict)):
        return value
    text = str(value).strip()
    return text or None


products, dropped = [], []
for path in sorted(glob.glob(f"{research_dir}/*.json")):
    for raw in json.load(open(path)):
        if raw.get("confidence") == "low" or not raw.get("officialUrl"):
            dropped.append(raw.get("id", "?"))
            continue
        rate = raw.get("rate") or {}
        item = {
            "id": raw["id"],
            "institution": raw["institution"],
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
            item[field] = [str(x).strip() for x in (raw.get(field) or []) if str(x).strip()]
        item["officialUrl"] = raw["officialUrl"]
        item["asOf"] = clean(raw.get("asOf")) or "checked"
        products.append(item)

src = f'''/**
 * Real bank accounts and credit cards, with terms copied from each
 * institution's official pages (see sourceUrls / asOf). Generated — do not
 * hand-edit. Update data/product-research/*.json and run:
 *   python3 scripts/generate-products.py data/product-research src/data/products.generated.ts
 */
import type {{ FinancialProduct }} from "@/data/product-types";

export const PRODUCTS_CHECKED = "November 2026";

export const products: FinancialProduct[] = {json.dumps(products, indent=2, ensure_ascii=False)};

export const productById = (id: string) => products.find((p) => p.id === id);
'''
open(out_path, "w").write(src)
print(f"kept {len(products)} products; dropped {len(dropped)}: {', '.join(dropped) or '-'}")
