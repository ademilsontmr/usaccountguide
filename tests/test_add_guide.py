"""python3 -m unittest discover tests"""
import copy
import importlib.util
import unittest

spec = importlib.util.spec_from_file_location("add_guide", "scripts/add-guide.py")
ag = importlib.util.module_from_spec(spec)
spec.loader.exec_module(ag)

SOURCE = '''export const guides: Guide[] = [
  {
    slug: "how-to-switch-banks",
    title: "How to Switch Banks: A Step-by-Step Checklist",
    keywords: [
      "switch banks",
    ],
    updated: "2026-12-21",
  },
];

export const guideBySlug = 1;
'''
PATHS = ["/guides/how-to-switch-banks/", "/guides/cd-ladder-guide/", "/glossary/apr/", "/calculators/loan-calculator/"]
SITEMAP = "".join(f"<loc>https://usaccountguide.com{p}</loc>" for p in PATHS)
TEXT = "Overdraft fees are charged when a payment is larger than the balance. See [[APR|/glossary/apr]] and [[switching|/guides/how-to-switch-banks]]. "
GUIDE = {
    "slug": "avoid-overdraft-fees", "title": "How to Avoid Overdraft Fees at Your Bank", "excerpt": "x" * 150, "category": "Banking", "mainKeyword": "overdraft fees",
    "keywords": ["avoid overdraft fees"], "keyTakeaways": ["a", "b", "c"], "faqs": [{"q": str(i), "a": "b"} for i in range(3)],
    "sections": [{"id": f"s{i}", "heading": "H", "body": [TEXT + f"word{i} " * 160, {"type": "subheading", "text": "Sub"}]} for i in range(4)],
    "sources": [{"label": str(i), "href": f"https://example.gov/{i}"} for i in range(3)],
    "calculators": ["loan-calculator"], "related": ["how-to-switch-banks", "cd-ladder-guide"], "terms": ["apr"],
}


def check(code="200", **changes):
    return ag.problems({**copy.deepcopy(GUIDE), **changes}, SOURCE, SITEMAP, code=lambda url: code)


class AddGuide(unittest.TestCase):
    def test_good_guide(self):
        self.assertEqual(check(), [])

    def test_refuses(self):
        section = lambda *body: [{"id": f"s{i}", "heading": "H", "body": list(body)} for i in range(4)]
        cases = {
            "words; at least 600": {"sections": section(TEXT)},
            "repeated paragraph": {"sections": section(TEXT + "word " * 160)},
            "too close": {"slug": "switch-banks", "title": "How to Switch Banks and Overdraft Fees"},
            "already targets": {"mainKeyword": "switch banks"},
            "must be in the title": {"mainKeyword": "wire transfer"},
            "text not allowed": {"keyTakeaways": ["As an AI model", "b", "c"]},
            "internal link does not exist": {"keyTakeaways": ["[[x|/guides/nope]]", "b", "c"]},
            "external links need https": {"sources": [{"label": str(i), "href": "javascript:x"} for i in range(3)]},
            "related: nope does not exist": {"related": ["nope", "cd-ladder-guide"]},
            "block not allowed": {"sections": section({"type": "html", "text": "x"})},
            "every row needs": {"sections": section({"type": "table", "caption": "c", "columns": ["a", "b"], "rows": [["1"]]})},
            "unknown field": {"author": "someone"},
        }
        for why, changes in cases.items():
            with self.subTest(why):
                self.assertIn(why, " | ".join(check(**changes)))
        self.assertIn("did not open (404)", " | ".join(check(code="404")))

    def test_added_in_the_format_other_scripts_read(self):
        text = ag.add({**GUIDE, "title": 'A "quoted" title'}, SOURCE)
        self.assertIn('\n    slug: "avoid-overdraft-fees",\n    title: "A \\"quoted\\" title",', text)
        self.assertIn(f'\n    updated: "{ag.TODAY}",', text)
        self.assertIn('reviewer: ""', text)
        self.assertEqual(text.count(ag.END), 1)


if __name__ == "__main__":
    unittest.main()
