# QA AI Practical Assessment — Toolshop (Playwright Prism)

## Project Information

Prism-style **Playwright JavaScript** automation for [Practice Software Testing Toolshop](https://practicesoftwaretesting.com/), covering UI + API Smoke and Regression flows (registration, cart, COD checkout, invoice).

| Item | Location |
|------|----------|
| Manual suite | [`FunctionalTestCase.csv`](FunctionalTestCase.csv) |
| Automation | [`PrismStructure/`](PrismStructure/) |
| AI workflow | [`project-info.md`](project-info.md) |
| Prompt history | [`ai-prompts/`](ai-prompts/) |
| Cursor rules | [`.cursor/rules/`](.cursor/rules/) |

## Prerequisites

- Node.js 18+
- npm

## Setup

```bash
cd PrismStructure
npm install
npx playwright install chromium
```

## How to run

```bash
cd PrismStructure

# All tests
npm test

# Smoke only (@Smoke)
npm run test:smoke

# Regression only (@Regression)
npm run test:regression

# UI or API only
npm run test:ui
npm run test:api
```

## Test data

- Generated at runtime in `utils/testData.js` (unique emails/passwords).
- Invoice payload template: `testdata/invoicePayload.json`.
- Manual cases: root `FunctionalTestCase.csv`.

## Reports & evidence

- HTML report: `PrismStructure/reports/html/index.html` (after run: `npx playwright show-report reports/html`)
- Submission evidence: `PrismStructure/execution-evidence/`

## Known quirks

1. On UI checkout, press **Confirm twice** before the invoice appears (1st: Payment was successful, 2nd: Thanks… INV-…).
2. Registration and billing address require **House number**.
3. Prefer API-resolved in-stock product IDs (`/product/{id}`) — some home-page cards are out of stock.

## AI prompts

See `ai-prompts/` for iterative prompt history (requirements, design, data, automation/debugging, documentation).
