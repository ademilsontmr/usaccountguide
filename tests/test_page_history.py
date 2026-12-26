"""python3 -m unittest discover tests"""
import importlib.util
import unittest

spec = importlib.util.spec_from_file_location("page_history", "scripts/page-history.py")
ph = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ph)

T = "2026-12-25T09:29:00-05:00"


def product(id_="better", value="6.75%", changed=None, **extra):
    return {"id": id_, "type": "mortgage", "brand": "Better", "institution": "Better", "product": "Home loans", "rate": {"value": value}, "termsChanged": changed, **extra}


def events(old, new, before=(), after=(), live=None, titles=None, years=None):
    index = lambda rows: {p["id"]: p for p in rows}
    return {(e["new"], e["why"]): [p for p, _ in e["pages"]] for e in ph.events_of({}, old, new, live or new, index(before), index(after), titles or {}, years)}


class PageHistory(unittest.TestCase):
    def test_rate_change_explains_the_product_and_its_lists(self):
        paths = ["/best-loans/lenders/better/", "/best-loans/lenders/", "/best-loans/mortgage-lenders/", "/institutions/better/"]
        got = events(dict.fromkeys(paths, "2026-12-21"), dict.fromkeys(paths, T), [product()], [product(value="6.90%", changed=T)])
        self.assertEqual(got, {(False, "Taxa: 6.75% → 6.90%"): paths[:1], (False, "Dados novos de Better Home loans"): paths[1:]})

    def test_new_guide_and_the_lists_that_show_it(self):
        old = {"/": "2026-12-21", "/guides/": "2026-12-21", "/about/": "2026-11-26"}
        new = {**old, "/": "2026-12-22", "/guides/": "2026-12-22", "/guides/x/": "2026-12-22"}
        got = events(old, new, titles={"/guides/x/": "Guide X"})
        self.assertEqual(got, {(True, "Guia novo"): ["/guides/x/"], (False, "Lista com guia novo: Guide X"): ["/", "/guides/"]})

    def test_a_date_taken_back_later_is_no_update(self):
        self.assertEqual(events({"/a/": "2026-12-15"}, {"/a/": "2026-12-21"}, live={"/a/": "2026-12-15"}), {})
        self.assertEqual(events({"/a/": "2026-12-21"}, {"/a/": "2026-12-15"}), {})

    def test_other_terms_and_plain_edits(self):
        old, new = product(annualFee="$0"), product(annualFee="$95")
        self.assertEqual(ph.what_changed(old, new), "Mudou: anuidade")
        self.assertIsNone(ph.what_changed(old, {**old, "asOf": "x"}))
        self.assertEqual(events({"/about/": "2026-11-26"}, {"/about/": "2026-12-01"}), {(False, "Conteúdo revisado"): ["/about/"]})

    def test_new_year_in_titles(self):
        pages = {"/best-loans/": T, "/best-loans/lenders/better/": T}
        self.assertEqual(events(pages, pages, years=("2026", "2027")), {(False, "Ano no título passou de 2026 para 2027"): ["/best-loans/"]})


if __name__ == "__main__":
    unittest.main()
