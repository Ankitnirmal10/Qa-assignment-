# Execution Evidence

- Date: 2026-08-04
- Command: `npx playwright test`
- Result: **12 passed** (6 UI + 6 API) — all `@Smoke` and `@Regression` cases green
- HTML report: `execution-evidence/html-report/index.html`
- JSON: `execution-evidence/results.json`

## Quirks validated during execution

1. UI Confirm must be clicked **twice** (payment success → invoice number)
2. Register + billing require `house_number` (`data-test="house_number"`)
3. Prefer API in-stock product IDs via `/product/{id}` for stable cart UI tests
4. Playwright projects: UI runs before API to reduce demo-env flake on COD invoice
