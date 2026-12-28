"""python3 -m unittest discover tests"""
import datetime
import importlib.util
import json
import tempfile
import unittest

spec = importlib.util.spec_from_file_location("rate_watch", "scripts/rate-watch.py")
rw = importlib.util.module_from_spec(spec)
spec.loader.exec_module(rw)

PAGE = "Online Savings Account Earn a great rate of 3.75% APY on every balance with no fees. Updated 12/21/2026."


def product(**extra):
    return {"id": "x", "type": "savings", "institution": "X Bank", "product": "Savings", "rate": {"value": "3.75%"}, "rateTable": [], **extra}


def watch(page=PAGE):
    return {"anchors": {"3.75%": rw.learn_anchor(page, "3.75%")}, "also": []}


class Banks(unittest.TestCase):
    def test_counts_deposit_accounts_by_bank(self):
        rows = {"a": product(), "b": product(), "c": product(institution="Chase"), "d": product(type="credit-card"), "e": product()}
        got = rw.by_bank(rows, {"a": "Ally", "b": "Ally"}, {"a", "c", "d"}, [{"id": "c"}], [], [{"id": "b"}], [])
        zero = {"review": 0, "closed": 0}
        self.assertEqual(got, [{"name": "Ally", "accounts": 2, "checked": 1, "changed": 0, "manual": 1, **zero},
                               {"name": "Chase", "accounts": 1, "checked": 1, "changed": 1, "manual": 0, **zero}])


class Compare(unittest.TestCase):
    def test_same_rate(self):
        self.assertEqual(rw.compare(product(), watch(), PAGE.replace("12/21", "1/02"), "savings"), {})

    def test_new_rate(self):
        self.assertEqual(rw.compare(product(), watch(), PAGE.replace("3.75", "3.60"), "savings"), {"3.75%": "3.60%"})

    def test_holds_doubtful_changes(self):
        cases = {
            "big move": PAGE.replace("3.75", "1.00"),
            "zero": PAGE.replace("3.75", "0.00"),
            "layout changed": "Our savings account pays 3.60% APY",
            "old rate still shown": PAGE.replace("3.75", "3.60") + " Existing customers get 3.75% APY.",
            "two answers": PAGE + " " + PAGE.replace("3.75", "3.60"),
        }
        for name, page in cases.items():
            with self.subTest(name), self.assertRaises(rw.Review):
                rw.compare(product(), watch(), page, "savings")

    def test_holds_when_the_table_was_not_checked(self):
        with self.assertRaises(rw.Review):
            rw.compare(product(rateTable=[{"label": "a", "value": "2.00%"}]), watch(), PAGE.replace("3.75", "3.60"), "savings")


    def test_holds_a_rate_shared_by_several_terms(self):
        rows = [{"label": "36 months", "value": "3.75%"}, {"label": "48 months", "value": "3.75%"}]
        with self.assertRaises(rw.Review):
            rw.compare(product(rateTable=rows), watch(), PAGE.replace("3.75", "3.60"), "savings")


class Text(unittest.TestCase):
    def test_swap_is_simultaneous_and_exact(self):
        self.assertEqual(rw.swap("18.74% to 28.74%, 8.74%", {"18.74%": "28.74%", "28.74%": "27.99%"}), "28.74% to 27.99%, 8.74%")

    def test_swap_keeps_links(self):
        self.assertEqual(rw.swap({"officialUrl": "https://a.b/3.75%", "why": "3.75%"}, {"3.75%": "3.60%"}), {"officialUrl": "https://a.b/3.75%", "why": "3.60%"})

    def test_picks_change_only_that_product(self):
        src = 'p(\n  "a",\n  "pays 3.75%",\n  "w",\n);\np("b", "pays 3.75%");'
        self.assertEqual(rw.swap_picks(src, "a", {"3.75%": "3.60%"}), 'p(\n  "a",\n  "pays 3.60%",\n  "w",\n);\np("b", "pays 3.75%");')


class Robots(unittest.TestCase):
    def test_rules(self):
        r = "User-agent: *\nDisallow: /private\nAllow: /private/ok\nDisallow: /*.pdf$\n\nUser-agent: other\nDisallow: /"
        for path, ok in {"/": True, "/private/x": False, "/private/ok": True, "/a.pdf": False, "/a.pdf?x": True}.items():
            self.assertEqual(rw.robots_allows(r, path), ok, path)


class Mortgages(unittest.TestCase):
    page = ("7.000% Interest rate 7.204% APR These example purchase results are based on a $350,000 loan using a 30-year fixed rate conventional loan "
            "for ZIP code 60629 with 2.029 discount points. Rates as of 9:31 AM ET, December 24th, 2026 .")
    old = {"id": "chase-home-lending", "type": "mortgage", "rate": {"value": "30-year fixed conventional: 6.990% rate / 7.181% APR", "conditions": ""},
           "rateTable": [{"label": "30-year fixed conventional, $350,000 loan, ZIP 60629, 1.9 points", "value": "6.990% rate / 7.181% APR"}]}

    def test_rate_points_and_date_move_together(self):
        new = rw.check_mortgage(self.old, self.page)
        self.assertEqual(new["rate"]["value"], "30-year fixed conventional: 7.000% rate / 7.204% APR")
        self.assertIn("2.029 discount points. Rates as of 9:31 AM ET, December 24th, 2026.", new["rate"]["conditions"])
        self.assertIn("2.029 points", new["rateTable"][0]["label"])

    def test_holds_impossible_or_large_values(self):
        for a, b in (("7.204", "6.204"), ("7.000", "9.000"), ("2.029", "9.000")):
            with self.subTest(b), self.assertRaises(rw.Review):
                rw.check_mortgage(self.old, self.page.replace(a, b))

    def test_us_bank_finds_each_term_in_its_own_table(self):
        block = lambda head, loan, rows: f"{head} Term The term is the time. {rows} The rates and monthly payments shown are based on a loan amount of {loan} and more. "
        line = lambda term, r, a, p: f"{term} {r}% {a}% $2,000 {p} Learn more Prequalify "
        page = "monthly payments and points are current as of 12/24/2026 " + "".join(
            block(h, loan, line("10/6 mo" if "ARM" in h else "30-year", f"7.{n}00", f"7.{n}50", "0.5")) for n, (h, loan, _) in enumerate(rw.USB, 1))
        old = {"id": "us-bank-mortgage", "type": "mortgage", "rate": {"value": "x", "conditions": "Current as of 12/1/2026 with 0.9 points, a loan"},
               "rateTable": [{"label": "Conventional fixed 30-year (0.941 points)", "value": "7.125% rate / 7.308% APR"},
                             {"label": "FHA 30-year ($270,019 loan, 0.891 points)", "value": "7.250% rate / 7.300% APR"}]}
        new = rw.check_mortgage(old, page + page)
        self.assertEqual([r["value"] for r in new["rateTable"]], ["7.100% rate / 7.150% APR", "7.300% rate / 7.350% APR"])
        self.assertEqual(new["rate"]["conditions"], "Current as of 12/24/2026 with 0.5 points, a loan")
        self.assertIn("$270,019 loan, 0.5 points", new["rateTable"][1]["label"])
        with self.assertRaises(rw.Review):
            rw.check_mortgage(old, page.replace("Federal Housing", "Other"))

    def test_wells_fargo_points_are_dollars(self):
        page = ("These rates are based on a home in Austin, TX with a purchase price of $400,000 and a down payment of $80,000 "
                + " ".join(f"Loan {n} Interest 6.500% APR 6.737% Points $2,400" for n in rw.WELLS.values())
                + " Rates, terms, and fees as of 12/24/2026 10:15 AM Eastern Standard Time")
        old = {"id": "wells-fargo-home-mortgage", "type": "mortgage", "rate": {"value": "x", "conditions": ""},
               "rateTable": [{"label": f"{k} (points $1)", "value": "6.600% rate / 6.700% APR"} for k in rw.WELLS]}
        self.assertEqual(rw.check_mortgage(old, page)["rateTable"][0], {"label": "30-year fixed rate (points $2,400)", "value": "6.500% rate / 6.737% APR"})
        with self.assertRaises(rw.Review):
            rw.check_mortgage(old, page.replace("Austin", "Dallas"))


    def test_better_reads_rate_points_and_cost(self):
        page = ("Today’s 30-year fixed mortgage rate in 50307 is 6.750% " + " ".join(f"Term {n} Get Started See my rates Rate 6.750% APR 7.025% Points (cost) 2.30 ($8,051)" for n in rw.BETTER_ROWS.values())
                + " estimated rates current as of: 2:22 p.m. UTC on Dec 25 Rates")
        old = {"id": "better-mortgage", "type": "mortgage", "rate": {"value": "x", "conditions": "Estimated rate current as of Dec 21, 2026 (2:11 p.m. GMT-3) with 2.05 points ($7,176), shown for the site's default ZIP code 37501."},
               "rateTable": [{"label": f"{k} (2.05 points, $7,176)", "value": "6.500% rate / 6.999% APR"} for k in rw.BETTER_ROWS]}
        new = rw.check_mortgage(old, page)
        self.assertEqual(new["rateTable"][1], {"label": "30-year fixed FHA (2.30 points, $8,051)", "value": "6.750% rate / 7.025% APR"})
        self.assertEqual(new["rate"]["conditions"], f"Estimated rate current as of Dec 25, {rw.TODAY[:4]} with 2.30 points ($8,051), shown for ZIP code 50307.")


class Cards(unittest.TestCase):
    def test_asterisks_tell_rows_apart(self):
        self.assertIn("$9,999** 0.350%", rw.page_text("Flagship $1,500 to $9,999** | 0.350%"))

    def test_new_wording_with_the_same_rates(self):
        page = "a completely new sentence says the range is 18.49% to 27.99% for everybody who applies"
        card = product(rate={"value": "18.49%–27.99%"})
        self.assertEqual(set(rw.same_rates(card, page)), {"18.49%", "27.99%"})
        self.assertIsNone(rw.same_rates(card, page.replace("27.99", "28.24")))

    def test_small_differences_in_the_same_page(self):
        a = rw.page_text("in value your first year Opens overlay . APR 19.49%–27.99% variable APR. † Opens pricing and terms in new window")
        b = rw.page_text("in value your first year . APR 19.24% - 27.74 % variable APR. ANNUAL FEE $95")
        spec = {"anchors": {r: rw.learn_anchor(a, r) for r in ("19.49%", "27.99%")}, "also": []}
        self.assertEqual(rw.compare(product(rate={"value": "19.49%–27.99%"}), spec, b, "cards"), {"19.49%": "19.24%", "27.99%": "27.74%"})

    def test_min_of_notation(self):
        self.assertEqual(rw.page_text("<b>17.99 Min. of (7.00+10.99) and 29.99 %– 28.74 Min. of (7.00+21.74) and 29.99 %</b>").strip(), "17.99% – 28.74%")

    def test_purchase_and_transfer_share_a_range(self):
        page = "After the intro period enjoy a variable purchase APR of 18.49% to all approved customers today"
        rows = [{"label": "Purchase", "value": "18.49%"}, {"label": "Transfer", "value": "18.49%"}, {"label": "Penalty", "value": "Up to 29.99%"}]
        spec = {"anchors": {"18.49%": rw.learn_anchor(page, "18.49%")}, "also": []}
        card = product(type="credit-card", rate={"value": "18.49%"}, rateTable=rows)
        self.assertEqual(rw.compare(card, spec, page.replace("18.49", "18.24"), "cards"), {"18.49%": "18.24%"})


    def test_unconfirmed_cash_advance_rate_is_dropped(self):
        card = {"rate": {"conditions": "Varies with Prime Rate (7.25% as of 12/15/2026). Cash advance APR 28.99% variable. Penalty APR up to 29.99%."},
                "fees": ["Cash advance APR: 28.99% variable", "Late fee up to $40"]}
        rw.forget(card, {"18.49%": "18.49%"}, "APR 18.49%")
        self.assertEqual(card["rate"]["conditions"], "Varies with Prime Rate. Penalty APR up to 29.99%.")
        self.assertEqual(card["fees"], ["Late fee up to $40"])


class Limits(unittest.TestCase):
    def run_in(self, today, year):
        with tempfile.TemporaryDirectory() as d:
            rw.TODAY, rw.YEAR_FILE = today, d + "/year.ts"
            open(rw.YEAR_FILE, "w").write(f"export const SITE_YEAR = {year};")
            return rw.turn_year(), open(rw.YEAR_FILE).read()

    def test_year_turns_once_and_never_back(self):
        saved = rw.TODAY, rw.YEAR_FILE
        try:
            self.assertEqual(self.run_in("2026-12-31", 2026)[0], None)
            self.assertEqual(self.run_in("2027-01-01", 2026), (2027, "export const SITE_YEAR = 2027;"))
            self.assertEqual(self.run_in("2027-01-02", 2027)[0], None)
        finally:
            rw.TODAY, rw.YEAR_FILE = saved

    def test_month_cap(self):
        with tempfile.TemporaryDirectory() as d:
            for n, stops in ((rw.MONTH_CAP - 1, False), (rw.MONTH_CAP, True)):
                json.dump({"runs": [{"outcome": "publicado", "t": rw.TODAY}] * n + [{"outcome": "publicado", "t": "2020-01-01"}] * 90}, open(d + "/s.json", "w"))
                if stops:
                    self.assertRaises(SystemExit, rw.cap, d + "/s.json")
                else:
                    rw.cap(d + "/s.json")



class Turns(unittest.TestCase):
    def at(self, text):
        return datetime.datetime.fromisoformat(text).replace(tzinfo=rw.ZoneInfo("America/New_York"))

    def due(self, now, *runs):
        got = rw.due([dict(zip(("t", "scope", "outcome"), r)) for r in runs], self.at(now))
        return got and (got[0], f"{got[1]:%H:%M}")

    def test_two_checks_on_a_business_day(self):
        first, second = ("2026-12-28T16:30:00+00:00", "all", "nada novo"), ("2026-12-28T22:30:00+00:00", "all", "publicado")
        self.assertIsNone(self.due("2026-12-28T11:19"))
        self.assertEqual(self.due("2026-12-28T11:20"), ("all", "11:20"))
        self.assertIsNone(self.due("2026-12-28T15:00", first))
        self.assertEqual(self.due("2026-12-28T17:20", first), ("all", "17:20"))
        self.assertIsNone(self.due("2026-12-28T23:59", second, first))
        # An early run, a partial one, a test or a failure does not count.
        for run in (("2026-12-28T14:00:00+00:00", "all", "nada novo"), ("2026-12-28T16:30:00+00:00", "cards", "nada novo"),
                    ("2026-12-28T16:30:00+00:00", "all", "teste"), ("2026-12-28T16:30:00+00:00", "all", "falhou")):
            self.assertEqual(self.due("2026-12-28T12:00", run), ("all", "11:20"))

    def test_only_the_guide_when_banks_are_closed(self):
        for day in ("2026-12-26", "2026-12-27", "2027-01-01", "2027-07-05"):
            self.assertEqual(self.due(day + "T18:00"), ("guide", "11:20"))
            self.assertIsNone(self.due(day + "T18:00", (day + "T18:00:00+00:00", "guide", "nada novo")))

    def test_bank_holidays(self):
        days = {f"{d:%m-%d}" for d in rw.bank_holidays(2027)}
        self.assertEqual(days, {"01-01", "01-18", "02-15", "05-31", "06-19", "07-05", "09-06", "10-11", "11-11", "11-25", "12-25"})

    def test_guide_run_keeps_the_last_rates(self):
        old = {"ran": "2026-12-25T22:30:00+00:00", "scope": "all", "checked": {"cards": 5}, "review": [{"id": "x"}], "misses": {"y": 2}, "runs": []}
        with tempfile.TemporaryDirectory() as d:
            rw.STATUS, keep = d + "/now.json", rw.STATUS
            try:
                json.dump(old, open(d + "/old.json", "w"))
                json.dump({"ran": "2026-12-26T18:00:00+00:00", "scope": "guide", "checked": {}, "changed": [], "review": [], "year": None,
                           "article": {"slug": "a", "title": "A", "result": "aceito", "why": ""}}, open(rw.STATUS, "w"))
                rw.record(d + "/old.json", "publicado", "u")
                got = json.load(open(rw.STATUS))
            finally:
                rw.STATUS = keep
        self.assertEqual([got[k] for k in ("ran", "scope", "checked", "review", "misses")], [old[k] for k in ("ran", "scope", "checked", "review", "misses")])
        self.assertEqual((got["runs"][0]["scope"], got["runs"][0]["outcome"], got["articles"][0]["result"]), ("guide", "publicado", "publicado"))



class Terms(unittest.TestCase):
    PAGE = ("Compare cards. No foreign fee on $200 orders. New offer: Earn a $200 bonus after you spend $500 on purchases in the first 3 months "
            "from account opening. $95 annual fee. 0% intro APR for 15 months on purchases.")
    CARD = {"id": "x-card", "type": "credit-card", "institution": "X Bank", "product": "Card", "annualFee": "$95", "highlights": ["$95 annual fee", "Fast approval"],
            "welcomeBonus": "$200 bonus after $500 in purchases in the first 3 months", "introApr": "0% intro APR for 15 months on purchases"}

    def next(self, field, page, pending):
        spec = {"url": "u", **rw.terms.learn(self.PAGE, field, self.CARD[field])}
        return rw.new_terms(self.CARD, field, spec, page, pending)

    def test_reads_the_whole_offer_together(self):
        spec = rw.terms.learn(self.PAGE, "welcomeBonus", self.CARD["welcomeBonus"])
        self.assertEqual(rw.terms.read(self.PAGE.replace("$200 bonus after you spend $500", "$250 bonus after you spend $1,000"), spec), ["250", "1,000", "3"])
        self.assertIsNone(rw.terms.read(self.PAGE.replace("bonus after", "gift after"), spec))

    def test_a_change_needs_two_equal_checks(self):
        page, pending = self.PAGE.replace("$200 bonus", "$300 bonus"), {}
        self.assertIsNone(self.next("welcomeBonus", page, pending))
        self.assertEqual(self.next("welcomeBonus", page, pending), ["300", "500", "3"])
        self.assertIsNone(self.next("welcomeBonus", self.PAGE.replace("$200 bonus", "$250 bonus"), pending))
        self.assertIsNone(self.next("welcomeBonus", self.PAGE, {}))

    def test_holds_doubtful_changes(self):
        for field, old, new in (("annualFee", "$95", "$0"), ("welcomeBonus", "$200 bonus", "$2,000 bonus"), ("introApr", "0% intro", "3% intro")):
            pending = {}
            self.assertIsNone(self.next(field, self.PAGE.replace(old, new), pending))
            with self.assertRaises(rw.Review):
                self.next(field, self.PAGE.replace(old, new), pending)
        with self.assertRaises(rw.Unsure):
            self.next("annualFee", self.PAGE.replace("annual fee", "yearly cost"), {})

    def test_free_in_words(self):
        spec = rw.terms.learn("A checking account with no monthly service fee.", "monthlyFee", "$0 (no fees)")
        self.assertEqual(rw.terms.read("Now with no monthly service fee!", spec), ["0"])
        self.assertIsNone(rw.terms.read("A $5 monthly service fee.", spec))

    def test_our_other_sentences_follow(self):
        p = json.loads(json.dumps(self.CARD))
        picks = rw.apply_terms(p, "annualFee", ["125"], 'p("x-card", "Good for travel. The $95 annual fee is low.")')
        self.assertEqual((p["annualFee"], p["highlights"], p["welcomeBonus"]), ("$125", ["$125 annual fee", "Fast approval"], self.CARD["welcomeBonus"]))
        self.assertIn("The $125 annual fee", picks)
        with self.assertRaises(rw.Review):
            rw.apply_terms({**self.CARD, "perks": ["Worth $95 every year"]}, "annualFee", ["125"], "")


if __name__ == "__main__":
    unittest.main()
