"""Fees, welcome bonuses and intro APRs: find our figures together in one passage of the official page and read them again later.

Used by rate-watch.py. A figure is a number with what it counts: $95, 75,000 points, 3 months, 0%.
Python standard library only.
"""
import re

FIELDS = {  # field: (name in the panel, words the passage must contain, words of our own sentences about it)
    "annualFee": ("anuidade", r"annual (?:membership )?fee", r"annual fee"),
    "monthlyFee": ("tarifa mensal", r"monthly (?:service |maintenance |account )*fee|/ ?month|per month|(?:service|maintenance) fee", r"month"),
    "welcomeBonus": ("bônus", r"bonus|cash ?back|offer|earn", r"bonus|offer|welcome"),
    "introApr": ("taxa promocional", r"intro", r"intro|0%"),
}
UNITS = r"points|miles|months?|days|(?:billing |statement )?cycles|statements?"
FIGURE = re.compile(r"\$\d[\d,]*(?:\.\d\d)?|\d[\d,]*(?:\.\d+)? ?%|(?<![\d./$,])\d[\d,]*(?= (?:[A-Za-z®™]+ ){0,4}(?:" + UNITS + r")\b)")
NUMBER = re.compile(r"\d(?:[\d,]*\d)?(?:\.\d+)?")
MAX_SPAN = 320
FREE = {  # how banks say $0 in words
    "annualFee": r"\b(?:no|without an?) annual (?:membership )?fee",
    "monthlyFee": r"\b(?:no|zero|without) (?:monthly|(?:\w+,? ){0,3}(?:or|and) monthly|account|maintenance|hidden|service)(?: \w+){0,4} fees?\b|\bno (?:monthly )?fees\b|\bfee-free\b",
}


def figures(value):
    """[(kind, number, start, end)] of a field; the position is where the number stands in our text."""
    out = []
    for m in FIGURE.finditer(value if isinstance(value, str) else ""):
        n = NUMBER.search(m.group())
        unit = re.match(r"(?: [A-Za-z®™]+){0,4}? (" + UNITS + r")\b", value[m.end():])
        kind = "$" if m.group()[0] == "$" else "%" if m.group()[-1] == "%" else re.sub(r"s$", "", unit.group(1).split()[-1])
        out.append((kind, n.group(), m.start() + n.start(), m.start() + n.end()))
    return out


def spots(text, kind, number):
    for m in re.finditer(r"(?<![\d.,])" + re.escape(number) + r"(?![\d%]|[.,]\d)" if kind != "%" else r"(?<![\d.,])" + re.escape(number) + r"(?= ?%)", text):
        after = text[m.end():m.end() + 60]
        if kind == "$" and text[:m.start()].rstrip()[-1:] == "$" or kind == "%" or kind not in "$%" and re.match(r"[ -]*(?:[A-Za-z®™]+[ -]+){0,4}?" + kind, after, re.I):
            yield m.start(), m.end()


def shape(passage):
    """The passage as a pattern in which every number is free."""
    parts, last = [], 0
    for m in NUMBER.finditer(passage):
        parts += [re.escape(passage[last:m.start()]), "(" + NUMBER.pattern + ")"]
        last = m.end()
    return "".join(parts + [re.escape(passage[last:])])


def read(text, spec):
    """The figures the passage shows now, in our order; None if it is gone or the page shows more than one version."""
    if "free" in spec:
        return ["0"] if re.search(FREE[spec["free"]], text, re.I) else None
    found = {tuple(m.groups()[i] for i in spec["at"]) for m in re.finditer(r"(?<![\d.,])" + shape(spec["passage"]) + r"(?![\d]|[.,]\d)", text)}
    return list(found.pop()) if len(found) == 1 else None


def learn(text, field, value):
    """How to find the figures of the field on the page. `part`: only those of our first clause are there."""
    mine = figures(value)
    first = [f for f in mine if f[2] < len(re.split(r"; |\. | \(|: ", value)[0])]
    if field in FREE and first and first[0][:2] == ("$", "0") and len(mine) == 1:
        return passage_of(text, field, mine) or ({"free": field} if re.search(FREE[field], text, re.I) else None)
    whole = passage_of(text, field, mine)
    if whole and len(set(whole["at"])) < len(mine):  # one number of the page stands for two of ours
        whole["part"] = True
    if whole or not first or first == mine or first[0] != mine[0]:
        return whole
    some = passage_of(text, field, first)
    return some and {**some, "part": True}


def passage_of(text, field, mine):
    """The shortest passage of the page that holds all these figures and always says the same."""
    places = [list(spots(text, k, n))[:60] for k, n, _, _ in mine]
    if not mine or not all(places):
        return None
    spans = set()
    for start in {s for some in places for s, _ in some}:
        ends = [next((p for p in some if p[0] >= start), None) for some in places]
        if all(ends) and max(e for _, e in ends) - start <= MAX_SPAN:
            spans.add((max(e for _, e in ends) - start, start, tuple(ends)))
    for _, start, chosen in sorted(spans)[:25]:
        end = max(e for _, e in chosen)
        if not re.search(FIELDS[field][1], text[max(0, start - 60):end + 60], re.I):
            continue
        for room in (40, 25, 60, 90):
            a, b = max(0, start - room), min(len(text), end + room)
            a, b = (text.find(" ", a, start) + 1 or start) if a else 0, (text.rfind(" ", end, b) if b < len(text) else b)
            b = max(b, end)
            passage = text[a:b]
            if not re.search(FIELDS[field][1], passage, re.I):
                continue
            at = [next(i for i, m in enumerate(NUMBER.finditer(passage)) if a + m.start() == s) if any(a + m.start() == s for m in NUMBER.finditer(passage)) else None for s, _ in chosen]
            spec = {"passage": passage, "at": at}
            if None not in at and read(text, spec) == [n for _, n, _, _ in mine]:
                return spec
    return None


def doubt(value, now):
    """Why a new reading must not go out by itself, or None."""
    for (kind, old, _, _), new in zip(figures(value), now):
        a, b = (float(x.replace(",", "")) for x in (old, new))
        if a != b and (not a or not b or not 0.4 <= b / a <= 2.5 or kind == "%"):
            return f"mudança grande demais para publicar sozinho: {old} para {new}"
    return None


def put(value, now):
    """Our text with the new numbers in the places of the old ones."""
    for (_, _, start, end), new in reversed(list(zip(figures(value), now))):
        value = value[:start] + new + value[end:]
    return value


def written(kind, number):
    return "$" + number if kind == "$" else number


def moved(value, now):
    """{old: new} as written, only what changed."""
    return {written(k, old): written(k, new) for (k, old, _, _), new in zip(figures(value), now) if old != new}


def has(sentence, number):
    return re.search(r"(?<![\d.,$])" + re.escape(number) + r"(?![\d%]|[.,]\d)", sentence)


def follow(field, moves, words):
    """The same change in another of our texts. Returns (text, left): `left` when an old figure stands where we cannot tell what it means."""
    out, left = [], False
    for sentence in re.split(r"(?<=[.;!?]) ", words):
        if any(has(sentence, old) for old in moves):
            if re.search(FIELDS[field][2], sentence, re.I):
                sentence = re.sub("|".join(r"(?<![\d.,$])" + re.escape(old) + r"(?![\d%]|[.,]\d)" for old in moves), lambda m: moves[m.group()], sentence)
            else:
                left = True
        out.append(sentence)
    return " ".join(out), left
