# Project Info — QA AI Capability Exercise

**Primary AI Tool(s) Used:** Cursor (Auto / Composer for planning & docs; coding model for Prism Playwright automation & debugging)

**Application Under Test:** PracticeSoftwareTesting Toolshop – Checkout & Application Flow  
**UI:** https://practicesoftwaretesting.com/  
**API:** https://api.practicesoftwaretesting.com  

**Assessment Start Date:** 2026-08-03  
**Submission Date:** 2026-08-03  

## Project Summary

This assessment covers AI-assisted QA for Toolshop: new-user registration/login, product browse/cart updates, Cash on Delivery checkout, and invoice verification (UI requires Confirm twice). Scope is a balanced Core of manual, UI, and API tests with Smoke and Regression tags, delivered under a Prism-style Playwright JavaScript structure.

## Tools Used

- Browsers: Chromium (Playwright)
- Automation: Playwright Test (PrismStructure — UI POM + API helpers)
- API: Playwright `APIRequestContext` against Toolshop OpenAPI
- AI: Cursor
- Supporting: CSV manual suite, HTML reporter, execution-evidence screenshots

## Setup Summary

### 1. How you provide project and system-under-test context to the tool

- Point Cursor at this repo and load `.cursor/rules` for Prism conventions, tag limits, and the invoice double-confirm quirk.
- Paste AC1/AC2 and SUT URLs at the start of each focused chat; avoid dumping entire chats into one thread (Caveman-style).

### 2. How you use AI for requirement analysis

- Ask AI to extract flows, risks, and status transitions from the Toolshop ACs and live app/API docs.
- Validate against the real UI (especially Confirm ×2) and OpenAPI paths before locking scope.

### 3. How you use AI for test planning and strategy (UI vs API, smoke vs regression)

- Split Smoke (happy path auth + cart + invoice) vs Regression (negatives, multi-item/qty).
- Prefer API for lifecycle setup/negatives; UI for user-visible checkout and My Invoices.

### 4. How you use AI for manual test case design (functional, edge, negative, non-functional)

- Generate draft rows for `FunctionalTestCase.csv`, then trim to 6 Core cases with Positive/Negative/Edge types.
- Reject fluff scenarios outside AC1/AC2.

### 5. How you use AI for automation design (framework choice, structure, data, reusable utilities)

- Scaffold PrismStructure: `pages/*Page.js`, `api/*Api.js`, `utils/`, `testdata/`, tagged specs.
- Reuse unique user factories and shared invoice payload builders.

### 6. How you validate and refine AI-generated test cases and scripts

- Review locators against the live DOM; run smoke then full suite; fix flaky waits and Confirm timing.
- Record Validation Notes in `ai-prompts/`.

### 7. How you use AI for test data generation, environment assumptions, and API payloads

- Unique emails/timestamps for registration; COD invoice body aligned to the assessment sample payload.
- Assume public demo env availability; no private secrets.

### 8. How you use AI for debugging failing tests and interpreting logs

- Share failure message + relevant locator/API status (not tokens); iterate with traces/screenshots.
- Document Debugging Outcome in `ai-prompts/automation-and-debugging.md`.

### 9. What information you avoid sharing unnecessarily with AI tools

- Real passwords beyond throwaway demo users, bearer tokens, private keys, personal PII, internal credentials.

### 10. How you would reuse this QA workflow in a real project

- Keep the same phase order: risks → manual CSV → Prism scaffold → UI/API Smoke → Regression → evidence → prompt history.
- Enforce tag budgets and iterative commits so AI output stays reviewable and maintainable.
