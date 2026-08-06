# AI Prompts – Requirements and Planning

(Record prompts and responses used for understanding the Toolshop flow, identifying risks, and drafting the test plan.)

## Entry 1 — Extract ACs and scope

- **Prompt:** Extract AC1 (register/login/profile) and AC2 (browse/cart/checkout COD/invoice) from the QA assessment guide for practicesoftwaretesting.com. List in-scope vs out-of-scope for a balanced Core of max 6 manual, 6 UI, 6 API tests. Note the invoice Confirm-twice quirk.
- **AI Response (short summary):** Proposed Core around auth + cart + COD invoice; out of scope wishlist/admin/other payments; flagged double Confirm as a critical UI risk for false failures.
- **Validation Notes:** Confirmed SUT URLs and that invoice visibility depends on second Confirm. Locked Balanced Core mapping TC-*-01..06.

## Entry 2 — Risk analysis

- **Prompt:** List top QA risks for Toolshop checkout: auth validation, cart quantity updates, COD payment, invoice generation via UI and API, demo-env flakiness. Map each risk to Smoke or Regression.
- **AI Response (short summary):** Auth negatives and bad cart_id → Regression; happy-path register/login/cart/invoice → Smoke; double Confirm and race after order submit called out as high defect-escape risk.
- **Validation Notes:** Accepted risk list; used it to prioritize TC-UI-05 / TC-API-05 as Smoke with explicit double-confirm steps.

## Entry 3 — UI vs API strategy

- **Prompt:** Propose UI vs API split for AC1/AC2. Smoke should be fast; Regression covers negatives and multi-item. Suggest tags @Smoke @Regression only.
- **AI Response (short summary):** UI owns profile + My Invoices path; API owns token, cart CRUD, invoice POST payload validation; shared data factory for unique emails.
- **Validation Notes:** Adopted PrismStructure with `tests/ui` and `tests/api`; npm scripts filter by tag title.
