# AI Prompts – Automation and Debugging

(Prompts used for automation structure, assertions, and analyzing failures/logs.)

## Entry 1 — Prism scaffold

- **Prompt:** Create PrismStructure Playwright JS layout: pages/*Page.js, api/*Api.js, utils, testdata, tests/ui, tests/api, playwright.config with HTML reporter to reports/html, npm scripts for smoke/regression/ui/api.
- **AI Response Summary:** Scaffolded POM + API helpers and config with grep-friendly @Smoke/@Regression titles.
- **Debugging Outcome:** Initial skeleton compiled; later locator tweaks needed against live DOM.

## Entry 2 — Double Confirm invoice

- **Prompt:** UI checkout fails to show invoice after one Confirm. Update CheckoutPage to click Confirm twice, then navigate to My Invoices and assert invoice row.
- **AI Response Summary:** Added explicit second confirm click + wait for success/navigation before invoices assertion.
- **Debugging Outcome:** Fixed false negative on TC-UI-05; documented quirk in README.

## Entry 4 — House number + Confirm×2 + in-stock products

- **Prompt:** TC-UI-01 stayed on register; TC-UI-05 stuck on billing Proceed disabled; later Confirm second click flaky; Add to cart disabled on OOS products.
- **AI Response Summary:** Register and billing require `data-test="house_number"`. COD Confirm: first → Payment was successful, second → Thanks… INV-…. Prefer `/product/{id}` from API in-stock list. Run UI project before API to reduce demo-env flake.
- **Debugging Outcome:** Fixed TC-UI-01/05; suite green 12/12. Recorded quirks in README and SUMMARY.
