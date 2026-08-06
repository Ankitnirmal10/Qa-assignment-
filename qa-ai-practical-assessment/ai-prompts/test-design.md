# AI Prompts – Test Design

(Prompts used to generate or refine test scenarios and test cases for UI + API.)

## Entry 1 — Manual suite draft

- **Prompt:** Generate exactly 6 manual test cases for Toolshop AC1/AC2 as CSV rows: TC-M-01..06 with Positive/Negative/Edge, Smoke/Regression, steps, expected results. Include double Confirm for invoice.
- **AI Response Summary:** Drafted auth happy/negative, cart add, qty update, COD invoice with Confirm×2, empty-cart/negative checkout.
- **Validation Notes:** Trimmed wording; aligned IDs with UI/API counterparts; kept within 5–8 limit.

## Entry 2 — UI/API scenario parity

- **Prompt:** Map TC-M-01..06 to TC-UI-* and TC-API-* with the same intent. Call out where UI must assert My Invoices and API must assert invoice create response.
- **AI Response Summary:** 1:1 mapping table; API uses bearer token + cart_id; UI uses page objects through checkout.
- **Validation Notes:** Accepted mapping into plan and specs; ensured each tier has 3 Smoke + 3 Regression equivalent coverage (tags on titles).
