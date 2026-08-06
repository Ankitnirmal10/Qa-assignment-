# AI Prompts – Test Data

(Prompts used to generate test data for UI + API.)

## Entry 1 — Unique registration data

- **Prompt:** Design a JS helper that builds unique Toolshop registration payloads (email, password meeting complexity, first/last name, address, phone, DOB) without hardcoding secrets. Use timestamp or random suffix.
- **AI Response Summary:** Suggested `buildUser()` with `qa+{timestamp}@example.com` and strong password pattern acceptable to Toolshop.
- **Validation Notes:** Verified password rules against live register form; kept helper in `utils/testData.js`.

## Entry 2 — Invoice payload

- **Prompt:** Create invoice POST body matching assessment sample: billing_street/city/state/country/postal_code, payment_method cash-on-delivery, cart_id, payment_details {}.
- **AI Response Summary:** JSON template plus function `buildInvoicePayload(cartId)` merging dynamic cart_id.
- **Validation Notes:** Country code kept as in sample (`TG`); validated against API docs during automation phase.
