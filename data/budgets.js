/*
 * household-ledger — budgets, auto-pay schedule, and categorization rules
 * -----------------------------------------------------------------------
 * This file is meant to be hand-edited. It is YOUR plan; ledger.js is the
 * historical fact. The dashboard reconciles the two: it matches each scheduled
 * auto-pay against the actual transactions for the selected month and flags
 * anything missing, early/late, or off-amount.
 */
window.CZ_CONFIG = {

  /*
   * AUTO-PAY SCHEDULE — recurring charges you expect every period.
   *   payee      : must match the `payee` used in ledger.js to reconcile
   *   account    : suffix the charge hits ("0010" = checking)
   *   amount     : expected amount (the typical/most recent value)
   *   variable   : true if the amount changes month to month (we then only
   *                check that *something* posted, not the exact amount)
   *   expectedDay: day-of-month you expect it (used to flag early/late)
   *   tolerance  : +/- dollars before a fixed charge is flagged as drifted
   *   cadence    : "monthly" (only cadence supported today)
   *   active     : set false to mute without deleting
   */
  autopay: [
    { payee: "Allstate (Auto/Property)", account: "0010", amount: 272.28, variable: false, expectedDay: 18, tolerance: 1,  cadence: "monthly", active: true,  note: "Auto + property insurance premium" },
    { payee: "Allstate (Insurance Co)",  account: "0010", amount: 165.33, variable: false, expectedDay: 18, tolerance: 1,  cadence: "monthly", active: true,  note: "Insurance premium (2nd Allstate draft)" },
    { payee: "Spectrum",                 account: "0010", amount: 60.32,  variable: false, expectedDay: 22, tolerance: 1,  cadence: "monthly", active: true,  note: "Internet" },
    { payee: "City of Anytown",          account: "0010", amount: 22.49,  variable: false, expectedDay: 10, tolerance: 1,  cadence: "monthly", active: true,  note: "City utility / trash" },
    { payee: "BCBS Health",              account: "0010", amount: 65.80,  variable: false, expectedDay: 10, tolerance: 1,  cadence: "monthly", active: true,  note: "Health insurance (began Mar 2026)" },
    { payee: "Benefits Center",          account: "0010", amount: 54.97,  variable: false, expectedDay: 13, tolerance: 1,  cadence: "monthly", active: true,  note: "Recurring benefits debit" },
    { payee: "Verizon Wireless",         account: "0010", amount: 142.13, variable: true,  expectedDay: 10, tolerance: 25, cadence: "monthly", active: true,  note: "Mobile phone (amount varies)" },
    { payee: "Entergy",                  account: "0010", amount: 235.00, variable: true,  expectedDay: 22, tolerance: 75, cadence: "monthly", active: true,  note: "Electricity (seasonal)" },
    { payee: "Capital One",              account: "0010", amount: 600.00, variable: true,  expectedDay: 10, tolerance: 9999, cadence: "monthly", active: true, note: "Credit-card payment (highly variable, may post twice)" },
    { payee: "Water District",           account: "0010", amount: 60.00,  variable: true,  expectedDay: 12, tolerance: 20, cadence: "monthly", active: true,  note: "Water district" },
    { payee: "ACH 8773096576",           account: "0010", amount: 72.00,  variable: false, expectedDay: 6,  tolerance: 1,  cadence: "monthly", active: false, note: "Unidentified $72 ACH (Jan + Apr only) — confirm what this is" }
  ],

  /*
   * MONTHLY BUDGETS by category (checking-side spend targets, dollars/month).
   * Seeded from the Jan–Apr 2026 averages — adjust to taste. The dashboard
   * shows actual vs. budget per category for the selected month.
   */
  budgets: {
    "Insurance":          505,
    "Utilities":          520,
    "Credit Card":       1200,
    "Loans":              200,
    "Groceries":          200,
    "Dining":             150,
    "Fuel & Convenience": 175,
    "Healthcare":         120,
    "Cash":               150,
    "Government & Fees":   80,
    "Shopping":            80,
    "Home & Hardware":     50,
    "Personal Care":       40,
    "Uncategorized":        0
    // "Income" and "Transfer" are intentionally not budgeted (not spending).
  },

  // Categories treated as money coming in / internal movement, excluded from
  // "spending" totals so they don't pollute the spend analysis.
  incomeCategories:   ["Income"],
  transferCategories: ["Transfer"],

  /*
   * CATEGORIZATION RULES — fallback for transactions that don't carry a
   * `category` yet. First matching rule wins; matched case-insensitively
   * against the transaction description. Keeps adding new months cheap:
   * append the raw row and let these rules tag it.
   */
  categoryRules: [
    { match: ["ACME", "PAYROLL", "H&R BLOCK", "HRBLOCK", "DIVIDEND"], category: "Income" },
    { match: ["ONLINE BANKING", "INTERNAL TRANSFER"], category: "Transfer" },
    { match: ["ALLSTATE", "BCBS", "INS PREM"], category: "Insurance" },
    { match: ["SPECTRUM", "ENTERGY", "CITY OF ANYTOWN", "WATER DISTRICT", "VZWRLSS", "VERIZON"], category: "Utilities" },
    { match: ["CAPITAL ONE"], category: "Credit Card" },
    { match: ["SBA", "US SMALL BUSINES", "LOAN PAYMENT"], category: "Loans" },
    { match: ["MARKET BASKET", "WAL-MART", "WALMART", "DOLLAR GENERAL"], category: "Groceries" },
    { match: ["SPEEDY STOP", "SUPERSTAR"], category: "Fuel & Convenience" },
    { match: ["WENDYS", "MCDONALD", "WHATABURGER", "DOMINO", "BIG D"], category: "Dining" },
    { match: ["BENEFITS CENTER", "INSTAMED", "REGIONAL MEDICAL", "REGIONAL PHARMACY", "PHARMACY"], category: "Healthcare" },
    { match: ["TEXAS.GOV", "VEHREG", "COUNTY TAX OFFICE", "COUNTY VEHREG"], category: "Government & Fees" },
    { match: ["ACE", "TRACTOR SUPPLY"], category: "Home & Hardware" },
    { match: ["GOODWILL", "BIG STORE"], category: "Shopping" },
    { match: ["HAIR SALON", "HAIR BY"], category: "Personal Care" },
    { match: ["CASH WITHDRAWAL", "ATM"], category: "Cash" }
  ]
};
