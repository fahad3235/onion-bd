# Test results — onion-bd (factory run #717, 2026-12-22)

- `node tests/run-tests.js` — **104/104 unit tests passed** (data shape EN/বাংলা, kitchen/field/loss/nutrition calculators incl. boundary and invalid inputs, log validation, totals, import validation).
- `node tests/smoke.mjs` — **38/38 headless-Chromium smoke tests passed** at 1280px and 390px (6 tabs, 8 fact cards, search + empty state, calculators, validation error, log persistence, quiz scoring, বাংলা toggle, 0 page errors, 0 network requests, no horizontal overflow).

No repairs needed; both suites passed on first run.
