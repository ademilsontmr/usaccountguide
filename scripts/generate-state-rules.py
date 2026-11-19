"""Build src/data/state-rules.ts from the research JSON files in data/state-research/.

Usage: python3 scripts/generate-state-rules.py data/state-research src/data/state-rules.ts

Only facts with a source URL are kept; low-confidence states are dropped
entirely so the site never shows an unverified rule.
"""
import glob
import json
import re
import sys

research_dir, out_path = sys.argv[1], sys.argv[2]
rows = []
for path in sorted(glob.glob(f"{research_dir}/group*.json")):
    rows.extend(json.load(open(path)))


def slugify(name):
    return re.sub(r"[^a-z]+", "-", name.lower()).strip("-")


def ts(s):
    return json.dumps(s, ensure_ascii=False)


def fact(obj, kind):
    if not obj or not obj.get("sourceUrl") or not obj.get("summary"):
        return None
    details = []
    if kind == "transfer":
        if obj.get("rate"):
            details.append(("State rate", obj["rate"]))
        if obj.get("localAddOns"):
            details.append(("Local taxes", obj["localAddOns"]))
    else:
        if obj.get("amount"):
            details.append(("Amount", obj["amount"]))
        if obj.get("condition"):
            details.append(("Eligibility", obj["condition"]))
    return {
        "summary": obj["summary"].strip(),
        "details": details,
        "sourceName": obj.get("sourceName") or obj["sourceUrl"],
        "sourceUrl": obj["sourceUrl"],
        "asOf": obj.get("asOf"),
    }


kept, dropped = [], []
for r in rows:
    if r.get("confidence") == "low":
        dropped.append(r["state"])
        continue
    t, h = fact(r.get("transferTax"), "transfer"), fact(r.get("homestead"), "homestead")
    if not t and not h:
        dropped.append(r["state"])
        continue
    kept.append((slugify(r["state"]), t, h))


def fact_ts(f):
    if f is None:
        return "null"
    details = ", ".join(f"[{ts(k)}, {ts(v)}]" for k, v in f["details"])
    as_of = ts(str(f["asOf"])) if f["asOf"] else "null"
    return (
        f"{{ summary: {ts(f['summary'])}, details: [{details}], sourceName: {ts(f['sourceName'])}, "
        f"sourceUrl: {ts(f['sourceUrl'])}, asOf: {as_of} }}"
    )


lines = [f"  {{ slug: {ts(s)}, transferTax: {fact_ts(t)}, homestead: {fact_ts(h)} }}," for s, t, h in sorted(kept)]
src = f'''/**
 * State real estate transfer tax and homestead exemption summaries for the
 * state mortgage calculator pages. Each fact links to the official (or, where
 * noted, secondary) source it was taken from. States whose research could not
 * be verified are omitted rather than guessed. Generated from research notes —
 * edit the source data and regenerate instead of hand-editing values.
 */
export interface SourcedFact {{
  summary: string;
  details: [string, string][];
  sourceName: string;
  sourceUrl: string;
  asOf: string | null;
}}

export interface StateRules {{
  slug: string;
  transferTax: SourcedFact | null;
  homestead: SourcedFact | null;
}}

/** Month the rules were last checked against their sources. */
export const STATE_RULES_CHECKED = "November 2026";

export const stateRules: StateRules[] = [
{chr(10).join(lines)}
];

export const stateRulesBySlug = (slug: string) => stateRules.find((r) => r.slug === slug);
'''
open(out_path, "w").write(src)
print(f"kept {len(kept)} states; dropped {len(dropped)}: {', '.join(dropped) or '-'}")
