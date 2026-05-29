/*
 * household-ledger — sample transaction data
 * ------------------------------------------
 * This file contains SYNTHETIC data derived from a real household's bank
 * statements. All personal names, institution identifiers, and employer names
 * have been replaced with fictional equivalents so this file is safe to
 * commit and share publicly.
 *
 * To use with your own statements:
 *   1. Parse your PDFs into the same shape (see README.md § Data format).
 *   2. Replace this file's content with your own data.
 *   3. Keep your personal copy out of version control (.gitignore is pre-set).
 *
 * Amount convention: negative = money OUT (withdrawal/debit),
 *                     positive = money IN (deposit/credit).
 *
 * To add a month: parse the new PDF, append its rows to `transactions`, and
 * add a row to `statements`. To add an account: add an entry to `accounts`
 * and tag its transactions with that account's `suffix`. See README.md.
 *
 * Loaded as a plain <script> (not fetch) so the dashboard opens offline by
 * double-clicking index.html — no server, nothing leaves the machine.
 */
window.CZ_LEDGER = {
  generated: "2026-01-01",
  institution: "First State Federal Credit Union",
  member: "XXXXXXX000",
  owners: ["Alex J Smith", "Jordan A Smith"],

  // One entry per real sub-account. Both share the joint-0000 statement PDFs.
  accounts: [
    { suffix: "0010", name: "Advantage Checking", type: "checking", folder: "accounts/joint-0000", primary: true },
    { suffix: "0000", name: "Regular Share Acct", type: "savings",  folder: "accounts/joint-0000", primary: false }
  ],

  // Per (account, month) reconciliation summary straight from each statement.
  // creditAmt/debitAmt/creditCount/debitCount come from the statement footer
  // (checking only — the share account footer reports dividends, not counts).
  statements: [
    { suffix: "0010", month: "2026-01", begin: 2279.29, end: 1758.35, creditCount: 4, debitCount: 51, creditAmt: 3091.75, debitAmt: 3612.69 },
    { suffix: "0010", month: "2026-02", begin: 1758.35, end: 3732.62, creditCount: 6, debitCount: 14, creditAmt: 5488.77, debitAmt: 3514.50 },
    { suffix: "0010", month: "2026-03", begin: 3732.62, end: 3827.01, creditCount: 3, debitCount: 29, creditAmt: 2522.92, debitAmt: 2428.53 },
    { suffix: "0010", month: "2026-04", begin: 3827.01, end: 5703.17, creditCount: 6, debitCount: 25, creditAmt: 5615.09, debitAmt: 3738.93 },
    { suffix: "0000", month: "2026-01", begin: 505.26, end: 905.44, dividend: 0.18 },
    { suffix: "0000", month: "2026-02", begin: 905.44, end: 5.00,   dividend: 0.10 },
    { suffix: "0000", month: "2026-03", begin: 5.00,   end: 5.05,   dividend: 0.05 },
    { suffix: "0000", month: "2026-04", begin: 5.05,   end: 5.05,   dividend: 0.00 }
  ],

  transactions: [
    // ===== JANUARY 2026 — Share Acct #0000 =====
    { date: "2026-01-01", suffix: "0000", type: "Dividend", payee: "First State Dividend", category: "Income", amount: 0.18, balance: 505.44, desc: "Dividend (APY 0.200% on 1,043.97)" },
    { date: "2026-01-24", suffix: "0000", type: "Online banking Deposit", payee: "Internal Transfer", category: "Transfer", amount: 400.00, balance: 905.44, desc: "Online banking Deposit S10" },

    // ===== JANUARY 2026 — Advantage Checking #0010 =====
    { date: "2026-01-01", suffix: "0010", type: "POS Card purchase", payee: "Dollar General", category: "Groceries", amount: -35.82, balance: 2243.47, desc: "DOLLAR GENERAL #-DG 21752320 S MAIN-ANYTOWN-TX" },
    { date: "2026-01-01", suffix: "0010", type: "Debit Card purchase", payee: "Wendy's", category: "Dining", amount: -3.67, balance: 2239.80, desc: "WENDYS 13830-915 N MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-01", suffix: "0010", type: "Debit Card purchase", payee: "Speedy Stop", category: "Fuel & Convenience", amount: -16.23, balance: 2223.57, desc: "SPEEDY STOP 32-690 N MAIN-ANYTOWN-TX" },
    { date: "2026-01-03", suffix: "0010", type: "Debit Card purchase", payee: "Speedy Stop", category: "Fuel & Convenience", amount: -16.23, balance: 2207.34, desc: "SPEEDY STOP 32-690 N MAIN-ANYTOWN-TX" },
    { date: "2026-01-03", suffix: "0010", type: "POS Card purchase", payee: "Market Basket", category: "Groceries", amount: -171.21, balance: 2036.13, desc: "MARKET BASKET #4-800 N MAIN-ANYTOWN-TX" },
    { date: "2026-01-04", suffix: "0010", type: "Debit Card purchase", payee: "Speedy Stop", category: "Fuel & Convenience", amount: -16.23, balance: 2019.90, desc: "SPEEDY STOP 32-690 N MAIN-ANYTOWN-TX" },
    { date: "2026-01-05", suffix: "0010", type: "ACH Withdrawal", payee: "Capital One", category: "Credit Card", amount: -1020.31, balance: 999.59, desc: "CAPITAL ONE/MOBILE PMT/Alex J Smith" },
    { date: "2026-01-06", suffix: "0010", type: "Debit Card purchase", payee: "Superstar", category: "Fuel & Convenience", amount: -5.17, balance: 994.42, desc: "SUPERSTAR-420 S MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-06", suffix: "0010", type: "Debit Card purchase", payee: "Market Basket", category: "Groceries", amount: -8.99, balance: 985.43, desc: "MARKET BASKET #4-800 N MAIN-ANYTOWN-TX" },
    { date: "2026-01-06", suffix: "0010", type: "Debit Card purchase", payee: "Market Basket", category: "Groceries", amount: -21.32, balance: 964.11, desc: "MARKET BASKET #4-800 N MAIN-ANYTOWN-TX" },
    { date: "2026-01-06", suffix: "0010", type: "Debit Card purchase", payee: "Speedy Stop", category: "Fuel & Convenience", amount: -15.16, balance: 948.95, desc: "SPEEDY STOP 32-690 N MAIN-ANYTOWN-TX" },
    { date: "2026-01-06", suffix: "0010", type: "POS Card purchase", payee: "Dollar General", category: "Groceries", amount: -23.22, balance: 925.73, desc: "DOLLAR GENERAL #-DG 21752320 S MAIN-ANYTOWN-TX" },
    { date: "2026-01-07", suffix: "0010", type: "Debit Card purchase", payee: "Superstar", category: "Fuel & Convenience", amount: -14.38, balance: 911.35, desc: "SUPERSTAR-420 S MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-07", suffix: "0010", type: "ACH Withdrawal", payee: "City of Anytown", category: "Utilities", amount: -22.49, balance: 888.86, desc: "CITY OF ANYTOWN/BILL PAYMT/SMITH ALEX" },
    { date: "2026-01-07", suffix: "0010", type: "ACH Withdrawal", payee: "Water District", category: "Utilities", amount: -61.40, balance: 827.46, desc: "WATER DISTRICT/BILL PAYMT/SMITH ALEX" },
    { date: "2026-01-07", suffix: "0010", type: "ACH Withdrawal", payee: "SBA / Small Business Loan", category: "Loans", amount: -193.00, balance: 634.46, desc: "US SMALL BUSINES/BILL PAYMT/SMITH ALEX" },
    { date: "2026-01-07", suffix: "0010", type: "ACH Withdrawal", payee: "ACH 8773096576", category: "Uncategorized", amount: -72.00, balance: 562.46, desc: "762656692 ADD/8773096576/ALEX SMITH" },
    { date: "2026-01-07", suffix: "0010", type: "Debit Card purchase", payee: "Speedy Stop", category: "Fuel & Convenience", amount: -15.06, balance: 547.40, desc: "SPEEDY STOP 32-690 N MAIN-ANYTOWN-TX" },
    { date: "2026-01-07", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 938.30, balance: 1485.70, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-01-09", suffix: "0010", type: "Debit Card purchase", payee: "Dollar General", category: "Groceries", amount: -7.75, balance: 1477.95, desc: "DOLLAR GENERAL #-320 S MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-09", suffix: "0010", type: "POS Card purchase", payee: "Walmart", category: "Groceries", amount: -28.50, balance: 1449.45, desc: "WAL-MART #457-1350 N MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-10", suffix: "0010", type: "Debit Card purchase", payee: "Superstar", category: "Fuel & Convenience", amount: -14.38, balance: 1435.07, desc: "SUPERSTAR-420 S MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-11", suffix: "0010", type: "Debit Card purchase", payee: "Texas.gov", category: "Government & Fees", amount: -2.00, balance: 1433.07, desc: "TEXAS.GOV*SERVIC-300 W 15TH ST SUITE-AUSTIN-TX" },
    { date: "2026-01-11", suffix: "0010", type: "Debit Card purchase", payee: "County Vehicle Reg", category: "Government & Fees", amount: -72.00, balance: 1361.07, desc: "COUNTY VEHREG-123 S. 6TH ST. STE-COUNTY-TX" },
    { date: "2026-01-11", suffix: "0010", type: "Debit Card purchase", payee: "Speedy Stop", category: "Fuel & Convenience", amount: -17.42, balance: 1343.65, desc: "SPEEDY STOP 32-690 N MAIN-ANYTOWN-TX" },
    { date: "2026-01-11", suffix: "0010", type: "Debit Card purchase", payee: "Speedy Stop", category: "Fuel & Convenience", amount: -31.60, balance: 1312.05, desc: "SPEEDY STOP 32-690 N MAIN-ANYTOWN-TX" },
    { date: "2026-01-13", suffix: "0010", type: "Debit Card purchase", payee: "Benefits Center", category: "Healthcare", amount: -54.97, balance: 1257.08, desc: "BENEFITS CENTER-3101 N FEDERAL HWY-FORT LAUDERDA-FL" },
    { date: "2026-01-13", suffix: "0010", type: "Debit Card purchase", payee: "Speedy Stop", category: "Fuel & Convenience", amount: -15.16, balance: 1241.92, desc: "SPEEDY STOP 32-690 N MAIN-ANYTOWN-TX" },
    { date: "2026-01-14", suffix: "0010", type: "Debit Card purchase", payee: "Superstar", category: "Fuel & Convenience", amount: -11.60, balance: 1230.32, desc: "SUPERSTAR-420 S MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-14", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 273.08, balance: 1503.40, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-01-17", suffix: "0010", type: "Debit Card purchase", payee: "Dollar General", category: "Groceries", amount: -14.35, balance: 1489.05, desc: "DOLLAR GENERAL #-320 S MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-18", suffix: "0010", type: "Debit Card purchase", payee: "Verizon Wireless", category: "Utilities", amount: -142.13, balance: 1346.92, desc: "VZWRLSS*BILL PAY-600 COOLIDGE DRIVE-FOLSOM-CA" },
    { date: "2026-01-18", suffix: "0010", type: "Debit Card purchase", payee: "Ace Hardware", category: "Home & Hardware", amount: -16.55, balance: 1330.37, desc: "ACE HARDWARE-1230 NORTH MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-18", suffix: "0010", type: "Debit Card purchase", payee: "Superstar", category: "Fuel & Convenience", amount: -11.60, balance: 1318.77, desc: "SUPERSTAR-420 S MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-18", suffix: "0010", type: "Debit Card purchase", payee: "Dollar General", category: "Groceries", amount: -2.75, balance: 1316.02, desc: "DOLLAR GENERAL #-320 S MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-18", suffix: "0010", type: "Debit Card purchase", payee: "Wendy's", category: "Dining", amount: -15.56, balance: 1300.46, desc: "WENDYS 13830-915 N MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-19", suffix: "0010", type: "Debit Card purchase", payee: "Dollar General", category: "Groceries", amount: -14.53, balance: 1285.93, desc: "DOLLAR GENERAL #-320 S MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-20", suffix: "0010", type: "POS Card purchase", payee: "Domino's", category: "Dining", amount: -14.06, balance: 1271.87, desc: "DOMINO'S 6661--ANYTOWN-TX" },
    { date: "2026-01-20", suffix: "0010", type: "Debit Card purchase", payee: "Superstar", category: "Fuel & Convenience", amount: -21.60, balance: 1250.27, desc: "SUPERSTAR-420 S MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-20", suffix: "0010", type: "ACH Withdrawal", payee: "Allstate (Auto/Property)", category: "Insurance", amount: -272.28, balance: 977.99, desc: "ALLSTATE V&P INS/INS PREM/SMITH" },
    { date: "2026-01-20", suffix: "0010", type: "ACH Withdrawal", payee: "Allstate (Insurance Co)", category: "Insurance", amount: -165.33, balance: 812.66, desc: "ALLSTATE INS CO/INS PREM/SMITH" },
    { date: "2026-01-20", suffix: "0010", type: "ACH Withdrawal", payee: "Spectrum", category: "Utilities", amount: -60.32, balance: 752.34, desc: "SPECTRUM/SPECTRUM/JORDAN A SMITH" },
    { date: "2026-01-21", suffix: "0010", type: "ACH Withdrawal", payee: "Entergy", category: "Utilities", amount: -237.00, balance: 515.34, desc: "Entergy Services/Bill Pay/Jordan Smith" },
    { date: "2026-01-21", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 1360.13, balance: 1875.47, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-01-21", suffix: "0010", type: "Debit Card purchase", payee: "Whataburger", category: "Dining", amount: -19.08, balance: 1856.39, desc: "WHATABURGER 490-528 UNIVERSITY BLVD-GALVESTON-TX" },
    { date: "2026-01-22", suffix: "0010", type: "Debit Card purchase", payee: "Speedy Stop", category: "Fuel & Convenience", amount: -29.28, balance: 1827.11, desc: "SPEEDY STOP 32-690 N MAIN-ANYTOWN-TX" },
    { date: "2026-01-22", suffix: "0010", type: "Debit Card purchase", payee: "Speedy Stop", category: "Fuel & Convenience", amount: -15.16, balance: 1811.95, desc: "SPEEDY STOP 32-690 N MAIN-ANYTOWN-TX" },
    { date: "2026-01-22", suffix: "0010", type: "ACH Withdrawal", payee: "InstaMed (Regional Medical)", category: "Healthcare", amount: -50.00, balance: 1761.95, desc: "InstaMed/REGIONAL MEDICAL/JORDAN SMITH" },
    { date: "2026-01-24", suffix: "0010", type: "Debit Card purchase", payee: "Superstar", category: "Fuel & Convenience", amount: -11.60, balance: 1750.35, desc: "SUPERSTAR-420 S MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-24", suffix: "0010", type: "Online banking Withdrawal", payee: "Internal Transfer", category: "Transfer", amount: -400.00, balance: 1350.35, desc: "Online banking Withdrawal S0" },
    { date: "2026-01-26", suffix: "0010", type: "Cash Withdrawal", payee: "Cash Withdrawal", category: "Cash", amount: -60.00, balance: 1290.35, desc: "Cash Withdrawal" },
    { date: "2026-01-26", suffix: "0010", type: "POS Card purchase", payee: "Wendy's", category: "Dining", amount: -8.66, balance: 1281.69, desc: "WENDYS 13830-915 N MAIN ST-ANYTOWN-TX" },
    { date: "2026-01-28", suffix: "0010", type: "ACH Withdrawal", payee: "Tractor Supply", category: "Home & Hardware", amount: -31.98, balance: 1249.71, desc: "TRACTOR SUPPLY/ONLINE PMT/ALEX SMITH" },
    { date: "2026-01-28", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 520.24, balance: 1769.95, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-01-30", suffix: "0010", type: "Debit Card purchase", payee: "Superstar", category: "Fuel & Convenience", amount: -11.60, balance: 1758.35, desc: "SUPERSTAR-420 S MAIN ST-ANYTOWN-TX" },

    // ===== FEBRUARY 2026 — Share Acct #0000 =====
    { date: "2026-02-01", suffix: "0000", type: "Dividend", payee: "First State Dividend", category: "Income", amount: 0.10, balance: 905.54, desc: "Dividend (APY 0.190% on 608.67)" },
    { date: "2026-02-12", suffix: "0000", type: "Online banking Withdrawal", payee: "Internal Transfer", category: "Transfer", amount: -900.54, balance: 5.00, desc: "Online banking Withdrawal S10" },

    // ===== FEBRUARY 2026 — Advantage Checking #0010 =====
    { date: "2026-02-02", suffix: "0010", type: "POS Card purchase", payee: "Big D's", category: "Dining", amount: -8.18, balance: 1750.17, desc: "BIG D`S-2050 S MAJOR DR-BEAUMONT-TX" },
    { date: "2026-02-04", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 815.96, balance: 2566.13, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-02-06", suffix: "0010", type: "ATM Withdrawal", payee: "ATM Withdrawal", category: "Cash", amount: -40.00, balance: 2526.13, desc: "TX-ANYTOWN-ANYTOWN-1430 N. MAIN ST" },
    { date: "2026-02-11", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 520.24, balance: 3046.37, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-02-12", suffix: "0010", type: "Online banking Deposit", payee: "Internal Transfer", category: "Transfer", amount: 900.54, balance: 3946.91, desc: "Online banking Deposit S0" },
    { date: "2026-02-13", suffix: "0010", type: "ACH Withdrawal", payee: "Capital One", category: "Credit Card", amount: -903.48, balance: 3043.43, desc: "CAPITAL ONE/MOBILE PMT/Alex J Smith" },
    { date: "2026-02-13", suffix: "0010", type: "ACH Withdrawal", payee: "Capital One", category: "Credit Card", amount: -842.98, balance: 2200.45, desc: "CAPITAL ONE/MOBILE PMT/Alex J Smith" },
    { date: "2026-02-13", suffix: "0010", type: "Debit Card purchase", payee: "Benefits Center", category: "Healthcare", amount: -54.97, balance: 2145.48, desc: "BENEFITS CENTER-3101 N FEDERAL HWY-FORT LAUDERDA-FL" },
    { date: "2026-02-15", suffix: "0010", type: "Debit Card purchase", payee: "Superstar", category: "Fuel & Convenience", amount: -14.38, balance: 2131.10, desc: "SUPERSTAR-420 S MAIN ST-ANYTOWN-TX" },
    { date: "2026-02-17", suffix: "0010", type: "ACH Withdrawal", payee: "City of Anytown", category: "Utilities", amount: -22.49, balance: 2108.61, desc: "CITY OF ANYTOWN/BILL PAYMT/SMITH ALEX" },
    { date: "2026-02-17", suffix: "0010", type: "ACH Withdrawal", payee: "Water District", category: "Utilities", amount: -59.39, balance: 2049.22, desc: "WATER DISTRICT/BILL PAYMT/SMITH ALEX" },
    { date: "2026-02-18", suffix: "0010", type: "ACH Withdrawal", payee: "Allstate (Auto/Property)", category: "Insurance", amount: -272.28, balance: 1776.94, desc: "ALLSTATE V&P INS/INS PREM/SMITH" },
    { date: "2026-02-18", suffix: "0010", type: "ACH Withdrawal", payee: "Allstate (Insurance Co)", category: "Insurance", amount: -165.33, balance: 1611.61, desc: "ALLSTATE INS CO/INS PREM/SMITH" },
    { date: "2026-02-18", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 1145.00, balance: 2756.61, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-02-18", suffix: "0010", type: "Online banking Deposit", payee: "Internal Transfer", category: "Transfer", amount: 1000.00, balance: 3756.61, desc: "Online banking Deposit Jordan A Smith" },
    { date: "2026-02-20", suffix: "0010", type: "Check Clearing", payee: "Check #5165", category: "Uncategorized", amount: -1000.00, balance: 2756.61, desc: "Check Clearing - Check # 5165" },
    { date: "2026-02-25", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 1107.03, balance: 3863.64, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-02-26", suffix: "0010", type: "Debit Card purchase", payee: "McDonald's", category: "Dining", amount: -7.24, balance: 3856.40, desc: "MCDONALDS F3565-910 S MAJOR DR-BEAUMONT-TX" },
    { date: "2026-02-27", suffix: "0010", type: "Debit Card purchase", payee: "Goodwill", category: "Shopping", amount: -117.31, balance: 3739.09, desc: "GOODWILL DELAWAR-6180 DELAWARE ST-BEAUMONT-TX" },
    { date: "2026-02-27", suffix: "0010", type: "Debit Card purchase", payee: "McDonald's", category: "Dining", amount: -6.47, balance: 3732.62, desc: "McDonalds 35654-910 S MAJOR-BEAUMONT-TX" },

    // ===== MARCH 2026 — Share Acct #0000 =====
    { date: "2026-03-01", suffix: "0000", type: "Dividend", payee: "First State Dividend", category: "Income", amount: 0.05, balance: 5.05, desc: "Dividend (APY 0.180% on 358.78)" },

    // ===== MARCH 2026 — Advantage Checking #0010 =====
    { date: "2026-03-01", suffix: "0010", type: "Debit Card purchase", payee: "McDonald's", category: "Dining", amount: -2.17, balance: 3730.45, desc: "McDonalds 3325-765 N MAIN-ANYTOWN-TX" },
    { date: "2026-03-02", suffix: "0010", type: "Debit Card purchase", payee: "McDonald's", category: "Dining", amount: -2.17, balance: 3728.28, desc: "McDonalds 3325-765 N MAIN-ANYTOWN-TX" },
    { date: "2026-03-04", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 1304.94, balance: 5033.22, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-03-05", suffix: "0010", type: "Debit Card purchase", payee: "McDonald's", category: "Dining", amount: -2.17, balance: 5031.05, desc: "McDonalds 3325-765 N MAIN-ANYTOWN-TX" },
    { date: "2026-03-05", suffix: "0010", type: "Debit Card purchase", payee: "Verizon Wireless", category: "Utilities", amount: -142.13, balance: 4888.92, desc: "VZWRLSS*BILL PAY-600 COOLIDGE DRIVE-FOLSOM-CA" },
    { date: "2026-03-05", suffix: "0010", type: "ACH Withdrawal", payee: "Spectrum", category: "Utilities", amount: -60.32, balance: 4828.60, desc: "SPECTRUM/SPECTRUM/JORDAN SMITH" },
    { date: "2026-03-05", suffix: "0010", type: "ACH Withdrawal", payee: "Capital One", category: "Credit Card", amount: -109.47, balance: 4719.13, desc: "CAPITAL ONE/MOBILE PMT/Alex J Smith" },
    { date: "2026-03-05", suffix: "0010", type: "ACH Withdrawal", payee: "Capital One", category: "Credit Card", amount: -453.15, balance: 4265.98, desc: "CAPITAL ONE/MOBILE PMT/Alex J Smith" },
    { date: "2026-03-05", suffix: "0010", type: "ACH Withdrawal", payee: "BCBS Health", category: "Insurance", amount: -65.80, balance: 4200.18, desc: "BCBS HEALTH/BILL PAY/JORDAN SMITH" },
    { date: "2026-03-05", suffix: "0010", type: "ACH Withdrawal", payee: "Entergy", category: "Utilities", amount: -239.00, balance: 3961.18, desc: "Entergy Services/Bill Pay/Jordan Smith" },
    { date: "2026-03-06", suffix: "0010", type: "ACH Withdrawal", payee: "City of Anytown", category: "Utilities", amount: -22.49, balance: 3938.69, desc: "CITY OF ANYTOWN/BILL PAYMT/SMITH ALEX" },
    { date: "2026-03-06", suffix: "0010", type: "ATM Withdrawal", payee: "ATM Withdrawal", category: "Cash", amount: -80.00, balance: 3858.69, desc: "TX-ANYTOWN-ANYTOWN-1430 N. MAIN ST" },
    { date: "2026-03-06", suffix: "0010", type: "POS Card purchase", payee: "Hair Salon", category: "Personal Care", amount: -30.00, balance: 3828.69, desc: "SQ *HAIR SALON--ANYTOWN-TX" },
    { date: "2026-03-10", suffix: "0010", type: "Debit Card purchase", payee: "McDonald's", category: "Dining", amount: -11.68, balance: 3817.01, desc: "McDonalds 3325-765 N MAIN-ANYTOWN-TX" },
    { date: "2026-03-11", suffix: "0010", type: "POS Card purchase", payee: "The Big Store", category: "Shopping", amount: -41.65, balance: 3775.36, desc: "THE BIG STORE--CRYSTAL BEACH-TX" },
    { date: "2026-03-11", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 874.67, balance: 4650.03, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-03-13", suffix: "0010", type: "Debit Card purchase", payee: "Benefits Center", category: "Healthcare", amount: -54.97, balance: 4595.06, desc: "BENEFITS CENTER-3101 N FEDERAL HWY-FORT LAUDERDA-FL" },
    { date: "2026-03-16", suffix: "0010", type: "Debit Card purchase", payee: "Whataburger", category: "Dining", amount: -5.41, balance: 4589.65, desc: "WHATABURGER 490-528 UNIVERSITY BLVD-GALVESTON-TX" },
    { date: "2026-03-17", suffix: "0010", type: "Debit Card purchase", payee: "Whataburger", category: "Dining", amount: -9.18, balance: 4580.47, desc: "WHATABURGER 490-528 UNIVERSITY BLVD-GALVESTON-TX" },
    { date: "2026-03-18", suffix: "0010", type: "ACH Withdrawal", payee: "Allstate (Auto/Property)", category: "Insurance", amount: -272.28, balance: 4308.19, desc: "ALLSTATE V&P INS/INS PREM/SMITH" },
    { date: "2026-03-18", suffix: "0010", type: "ACH Withdrawal", payee: "Allstate (Insurance Co)", category: "Insurance", amount: -165.33, balance: 4142.86, desc: "ALLSTATE INS CO/INS PREM/SMITH" },
    { date: "2026-03-18", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 343.31, balance: 4486.17, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-03-18", suffix: "0010", type: "Debit Card purchase", payee: "Whataburger", category: "Dining", amount: -5.93, balance: 4480.24, desc: "WHATABURGER 490-528 UNIVERSITY BLVD-GALVESTON-TX" },
    { date: "2026-03-19", suffix: "0010", type: "Debit Card purchase", payee: "County Tax Office", category: "Government & Fees", amount: -117.46, balance: 4362.78, desc: "COUNTY TAX OFFICE-460 E MAIN ST-ANYTOWN-TX" },
    { date: "2026-03-22", suffix: "0010", type: "Debit Card purchase", payee: "Whataburger", category: "Dining", amount: -7.57, balance: 4355.21, desc: "WHATABURGER 490-528 UNIVERSITY BLVD-GALVESTON-TX" },
    { date: "2026-03-23", suffix: "0010", type: "Debit Card purchase", payee: "Whataburger", category: "Dining", amount: -22.71, balance: 4332.50, desc: "WHATABURGER 490-528 UNIVERSITY BLVD-GALVESTON-TX" },
    { date: "2026-03-24", suffix: "0010", type: "Debit Card purchase", payee: "Whataburger", category: "Dining", amount: -11.57, balance: 4320.93, desc: "WHATABURGER 490-528 UNIVERSITY BLVD-GALVESTON-TX" },
    { date: "2026-03-24", suffix: "0010", type: "Debit Card purchase", payee: "Regional Pharmacy", category: "Healthcare", amount: -35.36, balance: 4285.57, desc: "REGIONAL PHARMACY-301 MAIN ST-ANYTOWN-TX" },
    { date: "2026-03-25", suffix: "0010", type: "Debit Card purchase", payee: "Whataburger", category: "Dining", amount: -12.09, balance: 4273.48, desc: "WHATABURGER 490-528 UNIVERSITY BLVD-GALVESTON-TX" },
    { date: "2026-03-27", suffix: "0010", type: "ACH Withdrawal", payee: "Spectrum", category: "Utilities", amount: -60.32, balance: 4213.16, desc: "SPECTRUM/SPECTRUM/JORDAN SMITH" },
    { date: "2026-03-27", suffix: "0010", type: "ACH Withdrawal", payee: "Entergy", category: "Utilities", amount: -237.00, balance: 3976.16, desc: "Entergy Services/Bill Pay/Jordan Smith" },
    { date: "2026-03-27", suffix: "0010", type: "Debit Card purchase", payee: "Verizon Wireless", category: "Utilities", amount: -149.15, balance: 3827.01, desc: "VZWRLSS*BILL PAY-600 COOLIDGE DRIVE-FOLSOM-CA" },

    // ===== APRIL 2026 — Share Acct #0000 =====
    // No activity during this statement period (begin = end = 5.05)

    // ===== APRIL 2026 — Advantage Checking #0010 =====
    { date: "2026-04-01", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 598.39, balance: 4425.40, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-04-06", suffix: "0010", type: "ACH Withdrawal", payee: "ACH 8773096576", category: "Uncategorized", amount: -72.00, balance: 4353.40, desc: "762656692 ADD/8773096576/ALEX SMITH" },
    { date: "2026-04-07", suffix: "0010", type: "POS Card purchase", payee: "Walmart", category: "Groceries", amount: -59.48, balance: 4293.92, desc: "WAL-MART #457-1350 N MAIN ST-ANYTOWN-TX" },
    { date: "2026-04-07", suffix: "0010", type: "ATM Withdrawal", payee: "ATM Withdrawal", category: "Cash", amount: -100.00, balance: 4193.92, desc: "TX-ANYTOWN-ANYTOWN-1430 N. MAIN ST" },
    { date: "2026-04-08", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 887.74, balance: 5081.66, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-04-10", suffix: "0010", type: "ACH Withdrawal", payee: "Capital One", category: "Credit Card", amount: -1244.35, balance: 3837.31, desc: "CAPITAL ONE/MOBILE PMT/Alex J Smith" },
    { date: "2026-04-10", suffix: "0010", type: "ACH Withdrawal", payee: "Capital One", category: "Credit Card", amount: -171.83, balance: 3665.48, desc: "CAPITAL ONE/MOBILE PMT/Alex J Smith" },
    { date: "2026-04-10", suffix: "0010", type: "Debit Card purchase", payee: "County Tax Office", category: "Government & Fees", amount: -83.80, balance: 3581.68, desc: "COUNTY TAX OFFICE-460 E MAIN ST-ANYTOWN-TX" },
    { date: "2026-04-12", suffix: "0010", type: "Debit Card purchase", payee: "McDonald's", category: "Dining", amount: -9.07, balance: 3572.61, desc: "McDonalds 3325-765 N MAIN-ANYTOWN-TX" },
    { date: "2026-04-13", suffix: "0010", type: "ACH Withdrawal", payee: "City of Anytown", category: "Utilities", amount: -22.49, balance: 3550.12, desc: "CITY OF ANYTOWN/BILL PAYMT/SMITH ALEX" },
    { date: "2026-04-13", suffix: "0010", type: "ACH Deposit", payee: "H&R Block", category: "Income", amount: 2358.76, balance: 5908.88, desc: "H&R BLOCK 01/HRBLOCK RT/smith Alex Jordan" },
    { date: "2026-04-13", suffix: "0010", type: "Debit Card purchase", payee: "Benefits Center", category: "Healthcare", amount: -54.97, balance: 5853.91, desc: "BENEFITS CENTER-3101 N FEDERAL HWY-FORT LAUDERDA-FL" },
    { date: "2026-04-15", suffix: "0010", type: "Debit Card purchase", payee: "McDonald's", category: "Dining", amount: -12.63, balance: 5841.28, desc: "McDonalds 3325-765 N MAIN-ANYTOWN-TX" },
    { date: "2026-04-15", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 373.59, balance: 6214.87, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-04-16", suffix: "0010", type: "ACH Withdrawal", payee: "BCBS Health", category: "Insurance", amount: -65.80, balance: 6149.07, desc: "BCBS HEALTH/BILL PAY/JORDAN SMITH" },
    { date: "2026-04-17", suffix: "0010", type: "ACH Withdrawal", payee: "Allstate (Auto/Property)", category: "Insurance", amount: -272.28, balance: 5876.79, desc: "ALLSTATE V&P INS/INS PREM/SMITH" },
    { date: "2026-04-17", suffix: "0010", type: "ACH Withdrawal", payee: "Allstate (Insurance Co)", category: "Insurance", amount: -165.33, balance: 5711.46, desc: "ALLSTATE INS CO/INS PREM/SMITH" },
    { date: "2026-04-17", suffix: "0010", type: "Debit Card purchase", payee: "McDonald's", category: "Dining", amount: -7.56, balance: 5703.90, desc: "McDonalds 35654-910 S MAJOR-BEAUMONT-TX" },
    { date: "2026-04-18", suffix: "0010", type: "Debit Card purchase", payee: "McDonald's", category: "Dining", amount: -2.17, balance: 5701.73, desc: "McDonalds 3325-765 N MAIN-ANYTOWN-TX" },
    { date: "2026-04-20", suffix: "0010", type: "Cash Withdrawal", payee: "Cash Withdrawal", category: "Cash", amount: -300.00, balance: 5401.73, desc: "Cash Withdrawal" },
    { date: "2026-04-21", suffix: "0010", type: "Debit Card purchase", payee: "McDonald's", category: "Dining", amount: -13.07, balance: 5388.66, desc: "McDonalds 3325-765 N MAIN-ANYTOWN-TX" },
    { date: "2026-04-22", suffix: "0010", type: "Debit Card purchase", payee: "McDonald's", category: "Dining", amount: -4.86, balance: 5383.80, desc: "McDonalds 3325-765 N MAIN-ANYTOWN-TX" },
    { date: "2026-04-22", suffix: "0010", type: "ACH Withdrawal", payee: "Entergy", category: "Utilities", amount: -225.00, balance: 5158.80, desc: "Entergy Services/Bill Pay/Jordan Smith" },
    { date: "2026-04-22", suffix: "0010", type: "ACH Withdrawal", payee: "Spectrum", category: "Utilities", amount: -60.32, balance: 5098.48, desc: "SPECTRUM/SPECTRUM/JORDAN SMITH" },
    { date: "2026-04-22", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 945.20, balance: 6043.68, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" },
    { date: "2026-04-22", suffix: "0010", type: "Debit Card purchase", payee: "Verizon Wireless", category: "Utilities", amount: -133.73, balance: 5909.95, desc: "VZWRLSS*BILL PAY-600 COOLIDGE DRIVE-FOLSOM-CA" },
    { date: "2026-04-23", suffix: "0010", type: "Debit Card purchase", payee: "SBA / Small Business Loan", category: "Loans", amount: -579.00, balance: 5330.95, desc: "SBA LOAN PAYMENT-721 19TH ST-DENVER-CO" },
    { date: "2026-04-23", suffix: "0010", type: "Debit Card purchase", payee: "County Vehicle Reg", category: "Government & Fees", amount: -72.00, balance: 5258.95, desc: "COUNTY VEHREG-123 S. 6TH ST. STE-COUNTY-TX" },
    { date: "2026-04-23", suffix: "0010", type: "Debit Card purchase", payee: "Texas.gov", category: "Government & Fees", amount: -2.00, balance: 5256.95, desc: "TEXAS.GOV*SERVIC-300 W 15TH ST SUITE-AUSTIN-TX" },
    { date: "2026-04-24", suffix: "0010", type: "Debit Card purchase", payee: "Whataburger", category: "Dining", amount: -5.19, balance: 5251.76, desc: "WHATABURGER 490-528 UNIVERSITY BLVD-GALVESTON-TX" },
    { date: "2026-04-29", suffix: "0010", type: "ACH Deposit", payee: "Acme Corporation", category: "Income", amount: 451.41, balance: 5703.17, desc: "ACME CORPORATION/PAYROLL/SMITH, ALEX J" }
  ]
};
