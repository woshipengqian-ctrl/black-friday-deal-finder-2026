# Bargain Beacon — Black Friday 2026 deal finder

A static deal-finder site for Black Friday 2026: 13 real deals, each price
checked at its store (or in a deals roundup naming the store) on 28 Nov
2026, with an honest verdict (true low / strong / decent / modest), a
same-product comparison across stores, and search + filters by category,
store and discount.

## Run it

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library
(`vendor/makefun-frontend.ts`).

## Layout

- `app/index.html` — page shell
- `app/main.js` — hash router (`#/` list, `#/deal/<id>` detail)
- `app/deals.js` — the 13 verified deals, with source and check time
- `app/filters.js` — filtering, deal scoring and sorting
- `app/views.js` — list and detail HTML
- `app/style.css` — original design, no external assets
- `screenshots/` — 4 real headless-Chrome renders (desktop list, deal
  detail, TVs filter, phone)

## Sources

Prices were read on 28 Nov 2026 from the Best Buy, Target and Walmart
product pages, The Shortcut's Black Friday deals roundup, 9to5Mac and
MacRumors. Each deal page names where its price was read.
