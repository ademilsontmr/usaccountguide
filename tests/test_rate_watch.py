"""python3 -m unittest discover tests"""
import importlib.util
import unittest

spec = importlib.util.spec_from_file_location("rate_watch", "scripts/rate-watch.py")
rw = importlib.util.module_from_spec(spec)
spec.loader.exec_module(rw)

PAGE = "Online Savings Account Earn a great rate of 3.75% APY on every balance with no fees. Updated 12/21/2026."


def product(**extra):
    return {"id": "x", "type": "savings", "institution": "X Bank", "product": "Savings", "rate": {"value": "3.75%"}, "rateTable": [], **extra}


def watch(page=PAGE):
    return {"anchors": {"3.75%": rw.learn_anchor(page, "3.75%")}, "also": []}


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
    old = {"id": "chase-home-lending", "rate": {"value": "30-year fixed conventional: 6.990% rate / 7.181% APR", "conditions": ""},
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


if __name__ == "__main__":
    unittest.main()
