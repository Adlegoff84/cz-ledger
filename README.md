# household-ledger

A zero-dependency, offline-first financial dashboard for parsing monthly bank
statements and visualizing household spending, cash flow, and recurring bills.

**No server. No cloud. No tracking.** Open `dashboard/index.html` in any browser and
everything runs locally — data never leaves your machine.

---

## Features

- **Balance history** — line chart of ending balances across months
- **Cash flow** — in/out bar chart per month
- **Spending vs. budget** — actual vs. configured budget by category
- **Auto-pay tracking** — reconcile expected recurring charges against what posted
  (flags missing, late, or off-amount charges)
- **Recurring payee detection** — automatically surfaces payees that appear in 2+ months
- **Transaction explorer** — searchable, filterable transaction table
- **Statement reconciliation** — verifies computed totals match statement footers

---

## Getting started

### 1. Open the demo

Clone the repo and open `dashboard/index.html` directly in your browser. The included
`data/ledger.js` contains four months of synthetic sample data (Jan–Apr 2026) that
demonstrates all dashboard features.

### 2. Add your own data

The dashboard reads two plain JS files:

| File | Purpose |
|------|---------|
| `data/ledger.js` | Transaction data exported from parsed statements |
| `data/budgets.js` | Budget targets, auto-pay schedule, and categorization rules |

Both are loaded as `<script>` tags so the page works offline without a dev server.

**Replace `data/ledger.js`** with your own parsed data following the schema below,
then open the dashboard. Your statement PDFs should live in
`accounts/<account-id>/statements/` and are excluded from git by default.

---

## Data format

### `data/ledger.js`

Exports a single `window.CZ_LEDGER` object:

```js
window.CZ_LEDGER = {
  generated: "2026-01-01",        // ISO date this file was generated
  institution: "My Credit Union", // bank/CU name (shown in header)
  member: "XXXXXXX000",           // member number (partially masked)
  owners: ["Primary Owner", "Joint Owner"],

  accounts: [
    { suffix: "0010", name: "Checking", type: "checking", folder: "accounts/joint-0000", primary: true },
    { suffix: "0000", name: "Savings",  type: "savings",  folder: "accounts/joint-0000", primary: false }
  ],

  statements: [
    // One row per (account, month) — taken verbatim from each statement footer.
    { suffix: "0010", month: "2026-01", begin: 1000.00, end: 1234.56,
      creditCount: 3, debitCount: 20, creditAmt: 2500.00, debitAmt: 2265.44 },
    // Savings: no count/amount footer, just dividend
    { suffix: "0000", month: "2026-01", begin: 500.00, end: 500.25, dividend: 0.25 }
  ],

  transactions: [
    // One row per transaction line from the statement.
    {
      date: "2026-01-07",            // YYYY-MM-DD (derived from statement period + MM-DD)
      suffix: "0010",                // account suffix
      type: "ACH Deposit",           // transaction type prefix from raw description
      payee: "Employer Name",        // cleaned payee for display and auto-pay matching
      category: "Income",            // see category list below
      amount: 1500.00,               // positive = in, negative = out
      balance: 2734.56,              // running balance after this row (from statement)
      desc: "EMPLOYER/PAYROLL/NAME"  // raw description from statement
    }
  ]
};
```

#### Categories

The dashboard understands these categories for spending / income / transfer analysis:

| Category | Type |
|----------|------|
| `Income` | Income (excluded from spending totals) |
| `Transfer` | Internal transfer (excluded from spending totals) |
| `Insurance` | Spending |
| `Utilities` | Spending |
| `Credit Card` | Spending |
| `Loans` | Spending |
| `Groceries` | Spending |
| `Dining` | Spending |
| `Fuel & Convenience` | Spending |
| `Healthcare` | Spending |
| `Cash` | Spending |
| `Government & Fees` | Spending |
| `Shopping` | Spending |
| `Home & Hardware` | Spending |
| `Personal Care` | Spending |
| `Uncategorized` | Spending |

Add or rename categories freely — just keep `data/budgets.js` in sync.

### `data/budgets.js`

Exports `window.CZ_CONFIG` with three sections:

```js
window.CZ_CONFIG = {
  autopay: [
    // One entry per recurring charge you want the dashboard to track.
    {
      payee: "Internet Provider",  // must match `payee` in ledger.js exactly
      account: "0010",
      amount: 79.99,
      variable: false,             // true = only check presence, not amount
      expectedDay: 15,             // day-of-month expected
      tolerance: 1,                // ± dollars before flagging "amount off"
      cadence: "monthly",
      active: true,
      note: "Home internet"
    }
  ],

  budgets: {
    "Groceries": 300,
    "Dining": 150,
    // ... one entry per spending category
  },

  incomeCategories:   ["Income"],
  transferCategories: ["Transfer"],

  categoryRules: [
    // Fallback: first match wins, case-insensitive against `desc`.
    { match: ["EMPLOYER", "PAYROLL"], category: "Income" },
    { match: ["NETFLIX", "HULU"],     category: "Subscription" }
  ]
};
```

---

## Parsing your statements

This project intentionally ships **no parser** — statement formats vary by bank and
change over time. A few approaches:

- **Manual entry:** For low-volume accounts, transcribe the rows yourself into `ledger.js`.
  The schema is simple enough that this takes ~10 minutes per month.
- **PDF extraction:** Tools like `pdfplumber` (Python), `pdf-parse` (Node), or Camelot can
  extract tables from PDFs. You'll need to handle multi-line description continuations,
  year derivation from the statement period header, and thousands-separator stripping.
- **CSV export:** Many banks offer CSV download from online banking — map those columns
  to the schema above.

### Reconciliation invariants

A correctly-parsed statement must satisfy:

```
ending_balance = beginning_balance + sum(deposits) − sum(withdrawals)
```

Also verify that footer `CREDIT COUNT` / `CREDIT AMT` / `DEBIT COUNT` / `DEBIT AMT`
match your computed values. If they don't, you have a parsing error.

---

## File layout

```
household-ledger/
├── dashboard/
│   ├── index.html      # open this in a browser
│   ├── app.js          # all rendering logic (vanilla JS, no dependencies)
│   └── styles.css      # dark theme
├── data/
│   ├── ledger.js       # transaction data (replace with yours)
│   └── budgets.js      # budget & auto-pay config (edit to taste)
├── accounts/
│   └── joint-0000/
│       └── statements/ # your PDFs go here (gitignored by default)
└── .gitignore
```

---

## Privacy

Statement PDFs and the parsed data they generate contain personally identifiable
information (full names, account numbers, transaction history). The included `.gitignore`
excludes `accounts/*/statements/*.pdf` from version control. **Do not commit real
financial data to a public repository.**

If you fork this project, replace `data/ledger.js` with your own data (or synthetic data)
before pushing.

---

## License

MIT — see [LICENSE](LICENSE).
