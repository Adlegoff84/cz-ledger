# CLAUDE.md

This file provides guidance to Claude Code when working with code in this repository.

## What this is

`household-ledger` is an **open-source household financial dashboard**. It parses monthly
bank statements into a clean transaction dataset and visualizes spending by category,
cash-flow trends, recurring bills, and balance history.

The dashboard is a single-page app in `dashboard/` that reads from two plain JS data
files in `data/`. No server required — open `dashboard/index.html` directly in a browser.

## Repository layout

```
dashboard/       Vanilla JS/CSS/HTML dashboard (no build step, no dependencies)
data/
  ledger.js      Transaction data — one JS object with accounts, statements, transactions
  budgets.js     Budget targets, auto-pay schedule, categorization rules
accounts/
  <id>/
    statements/  Source PDFs (gitignored; not committed)
```

## Data model

**`data/ledger.js`** exports `window.CZ_LEDGER`:

- `institution`, `member`, `owners` — display metadata
- `accounts[]` — one entry per sub-account (suffix, name, type)
- `statements[]` — one entry per (suffix, month) with begin/end balances and footer counts
- `transactions[]` — one row per transaction with: `date`, `suffix`, `type`, `payee`,
  `category`, `amount` (negative = out), `balance` (running), `desc` (raw)

**`data/budgets.js`** exports `window.CZ_CONFIG`:

- `autopay[]` — expected recurring charges with payee, amount, expectedDay, tolerance
- `budgets{}` — monthly spending targets by category
- `categoryRules[]` — fallback categorization rules matched against `desc`

## Statement parsing notes (multi-bank format)

Each statement PDF may contain multiple sub-accounts. The folder name does NOT
imply a single ledger — model each `(statement-month, account-suffix)` pair separately.

Common parsing gotchas:
- **Year is absent from transaction rows.** Derive from the `STATEMENT PERIOD` header.
- **Descriptions wrap onto a second line.** Rejoin continuation lines before parsing.
- **Page 2 is often boilerplate.** Skip it — no transactions.
- **Empty months happen.** Handle zero-row accounts.
- **Amounts use thousands separators.** Strip commas before parsing.
- **Checks may appear twice** (as a transaction and in a check listing). Don't double-count.

Reconciliation invariants to assert on every parse:
- `ENDING BALANCE = BEGINNING BALANCE + sum(Deposits) − sum(Withdrawals)` per account
- This month's beginning balance == last month's ending balance (for same suffix)
- Footer `CREDIT COUNT`/`CREDIT AMT` and `DEBIT COUNT`/`DEBIT AMT` match computed values

## Dashboard code

`dashboard/app.js` is a single IIFE — vanilla JS, no build, no dependencies. It reads
`window.CZ_LEDGER` and `window.CZ_CONFIG` and renders everything. Adding a new tab or
chart means adding a render function and calling it from `render()`.

`dashboard/styles.css` uses CSS custom properties for theming. All layout is CSS Grid.
No preprocessor.

## Tooling

No build system. Open `dashboard/index.html` in a browser. If adding a parser, document
the run command here. If adding a build step, document it here too.

## Privacy

This repo ships synthetic sample data only. If you use this with real statements:
- Keep PDFs and real `ledger.js` out of version control (`.gitignore` is pre-set)
- Never push personal financial data to a public remote
