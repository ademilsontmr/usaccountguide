/**
 * Year shown in the titles of comparison pages, e.g. "Best Banks in the USA (2026)".
 * scripts/rate-watch.py moves it on January 1 (New York time). It never appears in
 * a URL and does not count as an update of the page. Years that belong to a fact
 * (tax limits, laws, dates) must stay written out where they are.
 */
export const SITE_YEAR = 2026;
