# Automatic rate updates

```
GitHub Actions (daily, 16:20 UTC) -> reads official pages -> unambiguous change? -> full build -> commit to main -> Cloudflare Pages
                                             |
                                    rate-status branch -> Control Center (Cloudflare Worker, read-only)
```

No database, paid API or AI. The only secret is the panel password. If any part stops, the site stays online with its last numbers.

## What is checked

- `data/rate-watch.json` holds, per product, the page and the words around each rate. Rebuild it with
  `python3 scripts/rate-watch.py learn` after adding products, then read the passages before committing:
  a matching number can belong to another account (see `BY_HAND` in the script).
- Mortgage tables (Chase, Navy Federal, Veterans United) have their own readers, because rate, APR, points and date
  must change together.
- Only rates are checked. Fees, bonuses and eligibility still need a person.

## When a change is not published

The item goes to "Para revisar" and the site keeps the old number if: the page changed format, the old rate is still on
the page, the move is too large, the rate covers several terms, a table row could not be confirmed, the change alters
which account has the highest rate, or our articles quote the old number. To resolve one, edit
`data/product-research/*.json` (and any text), run `scripts/generate-products.py` and then `learn`.

Sites that refuse automated reading, or whose robots.txt forbids it, are never worked around. They are listed under
"Conferência manual".

## Limits

GitHub Actions is free for this public repository. There is at most one site build per scheduled run, about 31 a month, out of the 500
that Cloudflare Pages allows per account. Status commits start with `[CF-Pages-Skip]`, so they build nothing.

## Panel password

Cloudflare > Workers & Pages > usaccountguide-monitor > Settings > Variables and Secrets > Add: type Secret, name
`ADMIN_PASSWORD`, 12 characters or more. Any user name works with it. Without the secret the panel is open.

## Stop or undo

- Stop: GitHub > Actions > Check rates > Disable workflow.
- Undo: `git revert` the "Update published rates" commit and push.
