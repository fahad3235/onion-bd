# Onion BD — পেঁয়াজ

Offline bilingual (English / বাংলা) guide to onion (*peyaj*, *Allium cepa*) in Bangladesh: BBS vs DAE production totals kept apart, the Pabna–Faridpur–Rajbari onion belt, BARI Piaz varieties, storage-loss scenarios, a pantry log, and a quiz. No build step, no tracking, zero network requests — open `index.html` and it works.

**Live:** https://fahad3235.github.io/onion-bd/

MUSE Project Factory Ω run #717 (2026-12-22, 18:00 slot, Asia/Dhaka).

## Problem

Onion is Bangladesh's most price-sensitive kitchen staple, and its numbers are famously contested: BBS Yearbook 2025 puts 2024-25 at 216,507 ha / 3,221,000 t, while DAE-based reporting gives far larger harvests. Demand is about 36 lakh tonnes, traditional storage loss runs 20–30%, and the September–December gap drove the 2019 and 2023 import-price shocks. This app keeps dated, sourced figures apart, labels estimates, and turns them into kitchen, field and storage-loss planners.

## Features

- **Guide** — 8 sourced fact cards (BBS vs DAE totals, the onion belt's 56% share, demand/storage gap, winter and summer BARI varieties, murikata vs hali, 2019/2023 price-shock history, USDA nutrition), each with its source named.
- **Varieties & forms** — 8 searchable/filterable cards: BARI Piaz-1…-6, BARI Bunching Onion-1, local/murikata bulb; favourites persisted.
- **Planner** — kitchen calculator (4 dishes, grams → bulb band at an assumed 40–60 g/bulb), storage-loss scenarios (air-flow 10–12%, traditional 20–30%, severe rotting 50%+), field planner (decimal → hectares, variety yield band, value at your price), nutrition scaler (USDA raw onion, FDC 170000).
- **Quality** — 6 checks: firm bulb/dry skin, sprouting, black mould, curing, airflow storage, cut-onion handling.
- **Pantry log** — buy/harvest/store/sell entries with validation (no future dates), totals, JSON export/import with strict validation, typed-DELETE erase. Ships empty; data stays in your browser (localStorage).
- **Quiz** — 8 bilingual questions with explanations and a persisted best score.
- EN/বাংলা toggle persisted, Bengali digits in বাংলা mode, responsive down to 390 px.

## Stack

Vanilla HTML/CSS/JavaScript. `js/core.js` holds data + pure calculators (also loadable in Node for tests); `js/app.js` renders the UI. No dependencies, no secrets, no network calls.

## Prerequisites

Any modern browser. Node.js only if you want to run the tests.

## Install / run

```sh
git clone https://github.com/fahad3235/onion-bd.git
cd onion-bd
# open index.html in a browser, or serve statically:
python3 -m http.server 8000
```

## Development

Edit `js/core.js` (data/calculators) or `js/app.js` (UI strings/rendering) and reload. Keep EN and বাংলা strings in step.

## Environment

None. No API keys, no `.env`, no backend.

## Testing

```sh
node tests/run-tests.js   # unit tests for calculators/validation/data shape
node tests/smoke.mjs      # headless-Chromium smoke at 1280px and 390px
```

See `TEST_RESULTS.md` for the recorded results of this run.

## Deployment

Static site: GitHub Pages from `main` branch root. Any static host works the same way.

## Limitations

- Figures are dated snapshots from the cited sources (BBS Yearbook 2025, DAE/BSS reporting via New Age and TBS, BARI handbook 10th ed. 2024, GAU Digital Herbarium, USDA FoodData Central); there are no live prices and no market data. BBS and DAE series disagree and are never combined here.
- Planner outputs are labelled estimates: yield bands are variety potential ranges, kitchen grams-per-serving and 40–60 g bulb weight are stated assumptions, storage-loss percentages are the reported scenario bands, not a decay model.
- Kitchen/storage guidance is general information, not agronomic or medical advice.

## Status

Factory run #717 — see the factory ledger for the verified publication status. Facts web-verified 2026-12-22 against BBS/DAE reporting summaries, BARI variety sources (handbook via Agro News Today, GAU Digital Herbarium, BARI journal trials) and USDA FoodData Central.
