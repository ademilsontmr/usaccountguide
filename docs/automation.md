# Automatic rate updates

```
GitHub Actions (US business days, 11:20 and 17:20 New York time) -> reads official pages -> unambiguous change? -> full build -> commit to main -> Cloudflare Pages
                                             |
                                    rate-status branch -> Control Center (Cloudflare Worker, read-only)
```

No database, paid API or AI. The secrets are the panel password and the GitHub token of the clock. If any part stops, the site stays online with its last numbers.

## When it runs

Rates are checked twice on each US business day: after 11:20 and after 17:20 in New York. On weekends and Federal Reserve
holidays no rate is read; one run after 11:20 only publishes the daily guide. GitHub starts scheduled runs hours late or
skips them, so the Control Center's Worker looks every 10 minutes (`monitor/src/clock.js`) and starts `rates-timer.yml` when a turn is
open and not done. GitHub's half-hour schedule and every push are the backup. `rate-watch.py due` decides in all cases, so nothing
runs twice. A failed run gets two more tries. The hours are in `TURNS` (`scripts/rate-watch.py`) and in `monitor/src/calendar.js`;
change both, and the `crons` in `monitor/wrangler.jsonc` if a turn leaves 15:00-23:59 UTC.

The clock needs the secret `GITHUB_TOKEN` in Cloudflare > Workers & Pages > usaccountguide-monitor > Settings > Variables and Secrets:
a fine-grained GitHub token for this repository only, with "Actions: Read and write". Without it, or when it expires, the
panel says so and only the backup is left.

## What is checked

- `data/rate-watch.json` holds, per product, the page and the words around each rate. Rebuild it with
  `python3 scripts/rate-watch.py learn` after adding products, then read the passages before committing:
  a matching number can belong to another account (see `BY_HAND` in the script).
- Entries with `"scripted": true` are read with headless Chrome, because the page draws its rates with JavaScript.
- Mortgage tables (Chase, Navy Federal, Veterans United, Wells Fargo, U.S. Bank, Better) and four CD tables have their
  own readers, because the whole table must change together.
- `"lag"` marks a marketing page that still shows an older number than the bank's own terms (Chase after the Prime Rate
  rise of December 10, 2026). Before changing a card by 0.25 point by hand, check the Prime Rate in the Fed's H.15 release:
  the page may be the one that is behind.
- Annual fees, monthly fees, welcome bonuses and intro APRs are read by `scripts/terms.py`. It keeps one passage of the page with
  all figures of the field ("Earn $200 after you spend $500 ... first 3 months") and reads them together, so numbers of two
  offers never mix. Banks show different offers to different visits, so a new value goes out, or to review, only when two checks in a row
  read the same one; until then it is in `pending` of the report. Rebuild the passages with
  `python3 scripts/rate-watch.py learn-terms` after adding products or editing these fields.
- Eligibility, credit requirements, perks and rewards still need a person.

## When a change is not published

The item goes to "Para revisar" and the site keeps the old number if: the page changed format, the old rate is still on
the page, the move is too large, the rate covers several terms, a table row could not be confirmed, the change alters
which account has the highest rate, or our articles quote the old number. To resolve one, edit
`data/product-research/*.json` (and any text), run `scripts/generate-products.py` and then `learn`.

A page that does not open is tried twice and then left for the next run. It goes to "Para revisar" only after six runs in a
row (3 days).

Sites that refuse automated reading, or whose robots.txt forbids it, are never worked around. They are listed under
"Conferência manual".

## Limits

GitHub Actions is free for this public repository. The check runs twice on business days and publishes only when a rate changed or a guide
is ready, so at most about 55 builds a month. The robot stops at 80 builds in a month (`MONTH_CAP`), out of the 500 that Cloudflare
Pages allows for the whole account. Status commits start with `[CF-Pages-Skip]`, so they build nothing.

## Year in titles

`src/data/year.ts` holds the year shown in comparison titles. The first check after January 1 (New York time) moves it.
URLs never contain it, and it does not change "Updated". Years that belong to a fact (tax limits, laws) are not touched.

## One new guide a day

A cloud scheduled task on claude.ai writes one guide a day and leaves it in a `claude/` branch as a single JSON file
(`docs/guide-format.md`). The next rate check publishes it in the same commit and build as the rates. Only that file is read
from the branch. If the guide is refused or breaks the build, the rates are published without it. Pause it at
claude.ai/code/routines.

## IndexNow

`.github/workflows/indexnow.yml` runs after every publication, waits for Cloudflare, reads the live sitemap and sends only
the pages whose date changed. What was already sent is kept on the `rate-status` branch.

## Pages changed in the last 7 days

After each publication, and after each rate check, `indexnow.yml` runs `scripts/page-history.py`. It compares the sitemap of
each commit with the one before: a new address is a new page, a later `<lastmod>` is an update. The reason comes from the
product terms, guides or title year that changed in the same commit. To explain an editorial change in the panel, add a line
`Motivo: ...` to the commit message. Changes of layout that do not move the page date are not listed.

## Panel password

Cloudflare > Workers & Pages > usaccountguide-monitor > Settings > Variables and Secrets > Add: type Secret, name
`ADMIN_PASSWORD`, 12 characters or more. Any user name works with it. Without the secret the panel stays closed (503). The password
protects the panel only: the report it shows is on the public `rate-status` branch.

## Stop or undo

- Stop: GitHub > Actions > Check rates > Disable workflow, and the same for Rate timer.
- Undo: `git revert` the "Update published rates" commit and push.
