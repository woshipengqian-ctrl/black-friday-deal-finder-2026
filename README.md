# black-friday-deal-finder-2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/woshipengqian-ctrl/black-friday-deal-finder-2026/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/woshipengqian-ctrl/black-friday-deal-finder-2026/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Bargain Beacon — a Black Friday 2026 deal finder: 13 real deals, each price checked at its store on 28 Nov 2026, with honest verdicts and same-product comparison across stores.

## Run it

```sh
node serve.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=rrx2yx5v&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>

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
