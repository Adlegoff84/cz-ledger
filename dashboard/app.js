/* cz-ledger dashboard — vanilla JS, no dependencies, runs offline. */
(function () {
  "use strict";

  const L = window.CZ_LEDGER;
  const C = window.CZ_CONFIG;
  if (!L) { document.getElementById("app").innerHTML = "<p class='empty'>Could not load data/ledger.js</p>"; return; }

  // ---------- helpers ----------
  const fmt = (n) => (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const fmt0 = (n) => (n < 0 ? "-$" : "$") + Math.abs(n).toLocaleString("en-US", { maximumFractionDigits: 0 });
  const monthOf = (d) => d.slice(0, 7);
  const monthLabel = (m) => {
    const [y, mo] = m.split("-");
    return new Date(Date.UTC(+y, +mo - 1, 1)).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
  };
  const dayOf = (d) => +d.slice(8, 10);
  const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const acctName = (suffix) => { const a = L.accounts.find((x) => x.suffix === suffix); return a ? a.name : suffix; };

  // categorize a transaction (use stored category, else fall back to rules)
  function categoryOf(t) {
    if (t.category) return t.category;
    const rules = (C && C.categoryRules) || [];
    const hay = (t.desc || "").toUpperCase();
    for (const r of rules) if (r.match.some((k) => hay.includes(k.toUpperCase()))) return r.category;
    return "Uncategorized";
  }
  const isIncome = (cat) => (C ? C.incomeCategories : ["Income"]).includes(cat);
  const isTransfer = (cat) => (C ? C.transferCategories : ["Transfer"]).includes(cat);
  const isSpending = (cat) => !isIncome(cat) && !isTransfer(cat);

  const allMonths = [...new Set(L.transactions.map((t) => monthOf(t.date)))].sort();
  const allTx = L.transactions.map((t) => ({ ...t, _month: monthOf(t.date), _cat: categoryOf(t) }));

  // ---------- state ----------
  const state = { account: "0010", month: "all", tab: "overview", txSearch: "", txCategory: "all" };

  function filtered() {
    return allTx.filter((t) =>
      (state.account === "all" || t.suffix === state.account) &&
      (state.month === "all" || t._month === state.month)
    );
  }

  // ---------- filter controls ----------
  function initControls() {
    const acc = document.getElementById("filter-account");
    acc.appendChild(new Option("All accounts", "all"));
    L.accounts.forEach((a) => acc.appendChild(new Option(`${a.name} ·#${a.suffix}`, a.suffix)));
    acc.value = state.account;
    acc.onchange = () => { state.account = acc.value; render(); };

    const mon = document.getElementById("filter-month");
    mon.appendChild(new Option("All periods", "all"));
    allMonths.forEach((m) => mon.appendChild(new Option(monthLabel(m), m)));
    mon.value = state.month;
    mon.onchange = () => { state.month = mon.value; render(); };

    document.querySelectorAll(".tab").forEach((b) => {
      b.onclick = () => {
        state.tab = b.dataset.tab;
        document.querySelectorAll(".tab").forEach((x) => x.classList.toggle("active", x === b));
        document.querySelectorAll(".panel-group").forEach((p) => p.classList.toggle("hidden", p.dataset.panel !== state.tab));
      };
    });

    document.getElementById("brand-sub").textContent = `${L.institution} · ${L.owners.join(" & ")}`;
    document.getElementById("footer-meta").textContent =
      `${allTx.length} transactions · ${allMonths.length} statements · data generated ${L.generated}`;
  }

  // ---------- KPIs ----------
  function renderKpis() {
    const tx = filtered();
    const spendTx = tx.filter((t) => isSpending(t._cat));
    const income = tx.filter((t) => isIncome(t._cat)).reduce((s, t) => s + t.amount, 0);
    const spend = spendTx.reduce((s, t) => s + t.amount, 0); // negative
    const net = income + spend;

    // ending balance: latest balance for the chosen account scope & period
    let endBal = null, endScope = "";
    const balScope = state.account === "all" ? "0010" : state.account; // checking is the meaningful balance
    const stmts = L.statements
      .filter((s) => s.suffix === balScope && (state.month === "all" || s.month === state.month))
      .sort((a, b) => a.month.localeCompare(b.month));
    if (stmts.length) { endBal = stmts[stmts.length - 1].end; endScope = `${acctName(balScope)} · ${monthLabel(stmts[stmts.length - 1].month)}`; }

    const cards = [
      { label: "Income", value: fmt(income), cls: "pos", sub: `${tx.filter((t) => isIncome(t._cat)).length} deposits` },
      { label: "Spending", value: fmt(spend), cls: "neg", sub: `${spendTx.length} transactions` },
      { label: "Net cash flow", value: fmt(net), cls: net >= 0 ? "pos" : "neg", sub: net >= 0 ? "surplus" : "shortfall" },
      { label: "Ending balance", value: endBal == null ? "—" : fmt(endBal), cls: "", sub: endScope || "select an account" },
    ];
    const root = document.getElementById("kpis");
    root.innerHTML = "";
    cards.forEach((c) => {
      const k = el("div", "kpi");
      k.innerHTML = `<div class="label">${c.label}</div><div class="value num ${c.cls}">${c.value}</div><div class="sub">${c.sub}</div>`;
      root.appendChild(k);
    });
  }

  // ---------- Balance history (SVG line) ----------
  function renderBalanceChart() {
    const scope = state.account === "all" ? "0010" : state.account;
    const pts = L.statements.filter((s) => s.suffix === scope).sort((a, b) => a.month.localeCompare(b.month));
    document.getElementById("balance-hint").textContent = `${acctName(scope)} · ending balance`;
    const host = document.getElementById("balance-chart");
    if (pts.length < 2) { host.innerHTML = "<p class='empty'>Not enough periods to chart.</p>"; return; }

    const W = 640, H = 200, P = { t: 16, r: 16, b: 28, l: 52 };
    const vals = pts.map((p) => p.end);
    const max = Math.max(...vals) * 1.08, min = Math.min(...vals, 0) * 0.98;
    const x = (i) => P.l + (i * (W - P.l - P.r)) / (pts.length - 1);
    const y = (v) => P.t + (1 - (v - min) / (max - min)) * (H - P.t - P.b);

    let grid = "", labels = "";
    for (let g = 0; g <= 4; g++) {
      const v = min + (g / 4) * (max - min);
      const yy = y(v);
      grid += `<line class="grid-line" x1="${P.l}" y1="${yy}" x2="${W - P.r}" y2="${yy}"/>`;
      labels += `<text class="axis-label" x="${P.l - 8}" y="${yy + 3}" text-anchor="end">${fmt0(v)}</text>`;
    }
    const line = pts.map((p, i) => `${i ? "L" : "M"}${x(i)},${y(p.end)}`).join(" ");
    const area = `M${x(0)},${y(min)} ` + pts.map((p, i) => `L${x(i)},${y(p.end)}`).join(" ") + ` L${x(pts.length - 1)},${y(min)} Z`;
    const dots = pts.map((p, i) =>
      `<circle cx="${x(i)}" cy="${y(p.end)}" r="3.5" fill="#57c66a"/>` +
      `<text class="axis-label" x="${x(i)}" y="${y(p.end) - 9}" text-anchor="middle" fill="#e8efe6">${fmt0(p.end)}</text>`
    ).join("");
    const xlabels = pts.map((p, i) => `<text class="axis-label" x="${x(i)}" y="${H - 8}" text-anchor="middle">${monthLabel(p.month)}</text>`).join("");

    host.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet">
      <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#57c66a" stop-opacity=".35"/><stop offset="100%" stop-color="#57c66a" stop-opacity="0"/>
      </linearGradient></defs>
      ${grid}<path d="${area}" fill="url(#ag)"/><path d="${line}" fill="none" stroke="#57c66a" stroke-width="2.5"/>${dots}${labels}${xlabels}
    </svg>`;
  }

  // ---------- Cash flow by month (in/out bars) ----------
  function renderCashflow() {
    const host = document.getElementById("cashflow-chart");
    const scopeMonths = state.month === "all" ? allMonths : [state.month];
    const rows = scopeMonths.map((m) => {
      const tx = allTx.filter((t) => t._month === m && (state.account === "all" || t.suffix === state.account));
      const inc = tx.filter((t) => isIncome(t._cat)).reduce((s, t) => s + t.amount, 0);
      const out = -tx.filter((t) => isSpending(t._cat)).reduce((s, t) => s + t.amount, 0);
      return { m, inc, out };
    });
    const max = Math.max(1, ...rows.map((r) => Math.max(r.inc, r.out)));
    const wrap = el("div", "bars-month");
    rows.forEach((r) => {
      const col = el("div", "bar-col");
      col.innerHTML =
        `<div class="bar-stack" title="In ${fmt(r.inc)} · Out ${fmt(r.out)}">
           <div class="bar in" style="height:${(r.inc / max) * 100}%"></div>
           <div class="bar out" style="height:${(r.out / max) * 100}%"></div>
         </div><div class="bar-label">${monthLabel(r.m).split(" ")[0]}</div>`;
      wrap.appendChild(col);
    });
    host.innerHTML = "";
    host.appendChild(wrap);
    host.appendChild(el("div", "budget-meta", `<span class="dot" style="background:var(--in)"></span>Income&nbsp;&nbsp;<span class="dot" style="background:var(--out)"></span>Spending`));
  }

  // ---------- Statement reconciliation ----------
  function renderRecon() {
    const host = document.getElementById("recon-list");
    host.innerHTML = "";
    const stmts = L.statements
      .filter((s) => (state.account === "all" || s.suffix === state.account) && (state.month === "all" || s.month === state.month))
      .sort((a, b) => b.month.localeCompare(a.month) || a.suffix.localeCompare(b.suffix));
    if (!stmts.length) { host.innerHTML = "<p class='empty'>No statements in scope.</p>"; return; }
    stmts.forEach((s) => {
      const tx = allTx.filter((t) => t.suffix === s.suffix && t._month === s.month);
      const sum = tx.reduce((a, t) => a + t.amount, 0);
      const computed = Math.round((s.begin + sum) * 100) / 100;
      const ok = Math.abs(computed - s.end) < 0.005;
      const row = el("div", "recon-row");
      row.innerHTML =
        `<div><span class="payee">${acctName(s.suffix)}</span> <span class="acct">· ${monthLabel(s.month)}</span></div>
         <div>${ok ? '<span class="badge ok">balanced</span>' : `<span class="badge miss">off ${fmt(computed - s.end)}</span>`}
         <span class="num acct" style="margin-left:8px">${fmt(s.end)}</span></div>`;
      host.appendChild(row);
    });
  }

  // ---------- category aggregation ----------
  function categoryTotals(tx) {
    const map = {};
    tx.filter((t) => isSpending(t._cat)).forEach((t) => { map[t._cat] = (map[t._cat] || 0) + (-t.amount); });
    return Object.entries(map).map(([cat, amt]) => ({ cat, amt })).sort((a, b) => b.amt - a.amt);
  }

  function renderOverviewCategories() {
    const tx = filtered();
    const totals = categoryTotals(tx);
    const host = document.getElementById("overview-categories");
    document.getElementById("overview-cat-hint").textContent = state.month === "all" ? "all periods" : monthLabel(state.month);
    host.innerHTML = "";
    if (!totals.length) { host.innerHTML = "<p class='empty'>No spending in scope.</p>"; return; }
    const max = totals[0].amt;
    totals.slice(0, 8).forEach((r) => {
      const b = el("div", "barline");
      b.innerHTML =
        `<div class="barline-top"><span>${r.cat}</span><span class="amt">${fmt(r.amt)}</span></div>
         <div class="track"><div class="fill" style="width:${(r.amt / max) * 100}%"></div></div>`;
      host.appendChild(b);
    });
  }

  // ---------- Budgets vs actual ----------
  function renderBudgets() {
    const host = document.getElementById("budget-bars");
    const breakdown = document.getElementById("category-breakdown");
    const budgets = (C && C.budgets) || {};
    const months = state.month === "all" ? allMonths.length : 1;
    document.getElementById("budget-hint").textContent =
      state.month === "all" ? `budgets ×${months} months` : monthLabel(state.month);

    const tx = filtered();
    const totals = categoryTotals(tx);
    const totMap = Object.fromEntries(totals.map((t) => [t.cat, t.amt]));
    const cats = [...new Set([...Object.keys(budgets), ...totals.map((t) => t.cat)])]
      .filter((c) => c !== "Uncategorized" || totMap[c])
      .sort((a, b) => (totMap[b] || 0) - (totMap[a] || 0));

    host.innerHTML = "";
    cats.forEach((cat) => {
      const actual = totMap[cat] || 0;
      const budget = (budgets[cat] || 0) * months;
      const pct = budget > 0 ? (actual / budget) * 100 : (actual > 0 ? 100 : 0);
      const over = budget > 0 && actual > budget;
      const b = el("div", "barline");
      b.innerHTML =
        `<div class="barline-top"><span>${cat}</span>
           <span class="amt">${fmt(actual)}${budget > 0 ? " / " + fmt0(budget) : ""}</span></div>
         <div class="track"><div class="fill ${over ? "over" : ""}" style="width:${Math.min(100, pct)}%"></div></div>
         <div class="budget-meta">${budget > 0 ? (over ? `over by ${fmt(actual - budget)}` : `${Math.round(pct)}% of budget · ${fmt(budget - actual)} left`) : "no budget set"}</div>`;
      host.appendChild(b);
    });
    if (!cats.length) host.innerHTML = "<p class='empty'>No spending in scope.</p>";

    // donut-ish breakdown list
    const totalSpend = totals.reduce((s, t) => s + t.amt, 0);
    breakdown.innerHTML = "";
    if (!totals.length) { breakdown.innerHTML = "<p class='empty'>No spending in scope.</p>"; return; }
    const palette = ["#57c66a", "#5aa6e0", "#e7b450", "#ef7a6d", "#9b7ad6", "#48b6a0", "#d98ec0", "#b0b54e", "#6f846f"];
    totals.forEach((r, i) => {
      const row = el("div", "recon-row");
      row.innerHTML =
        `<div><span class="dot" style="background:${palette[i % palette.length]}"></span>${r.cat}</div>
         <div><span class="num acct">${fmt(r.amt)}</span> <span class="pill">${Math.round((r.amt / totalSpend) * 100)}%</span></div>`;
      breakdown.appendChild(row);
    });
  }

  // ---------- Auto-pay reconciliation ----------
  function autopayMonth() {
    // reconcile against a specific month: the selected one, or the latest available
    return state.month === "all" ? allMonths[allMonths.length - 1] : state.month;
  }
  function renderAutopay() {
    const m = autopayMonth();
    const list = (C && C.autopay) ? C.autopay.filter((a) => a.active !== false) : [];
    document.getElementById("autopay-hint").textContent = `reconciled against ${monthLabel(m)}`;
    const monthTx = allTx.filter((t) => t._month === m);

    const results = list.map((a) => {
      const hits = monthTx.filter((t) => t.suffix === a.account && t.payee === a.payee && t.amount < 0);
      if (!hits.length) return { a, status: "miss", actual: null, day: null, total: 0 };
      const total = -hits.reduce((s, t) => s + t.amount, 0);
      const last = hits.sort((x, y) => x.date.localeCompare(y.date))[hits.length - 1];
      const day = dayOf(last.date);
      let status = "ok";
      if (!a.variable && Math.abs(total - a.amount) > (a.tolerance || 0.5)) status = "drift";
      else if (a.expectedDay && day > a.expectedDay + 5) status = "late";
      return { a, status, actual: total, day, count: hits.length };
    });

    const paid = results.filter((r) => r.status !== "miss");
    const expected = results.reduce((s, r) => s + (r.a.variable ? (r.actual || r.a.amount) : r.a.amount), 0);
    const actualTot = results.reduce((s, r) => s + (r.actual || 0), 0);
    const missing = results.filter((r) => r.status === "miss");

    const summary = document.getElementById("autopay-summary");
    summary.innerHTML = "";
    [
      { l: "Scheduled", v: results.length, cls: "" },
      { l: "Posted", v: paid.length, cls: "pos" },
      { l: "Missing", v: missing.length, cls: missing.length ? "neg" : "" },
      { l: "Auto-pay total", v: fmt0(actualTot), cls: "" },
    ].forEach((k) => {
      const e = el("div", "mini-kpi");
      e.innerHTML = `<div class="v num ${k.cls}">${k.v}</div><div class="l">${k.l}</div>`;
      summary.appendChild(e);
    });

    const badge = { ok: '<span class="badge ok">posted</span>', drift: '<span class="badge drift">amount off</span>', late: '<span class="badge late">late</span>', miss: '<span class="badge miss">missing</span>' };
    const host = document.getElementById("autopay-table");
    const tbl = el("table");
    tbl.innerHTML = `<thead><tr><th>Payee</th><th>Status</th><th class="r">Expected</th><th class="r">Actual</th><th class="r">Day</th><th>Note</th></tr></thead>`;
    const tb = el("tbody");
    results.sort((a, b) => ({ miss: 0, drift: 1, late: 2, ok: 3 }[a.status] - { miss: 0, drift: 1, late: 2, ok: 3 }[b.status]));
    results.forEach((r) => {
      const tr = el("tr");
      tr.innerHTML =
        `<td><span class="payee">${r.a.payee}</span><div class="tx-desc">${acctName(r.a.account)}</div></td>
         <td>${badge[r.status]}</td>
         <td class="r num">${r.a.variable ? "~" + fmt0(r.a.amount) : fmt(r.a.amount)}</td>
         <td class="r num">${r.actual == null ? "—" : fmt(r.actual)}${r.count > 1 ? ` <span class="pill">${r.count}×</span>` : ""}</td>
         <td class="r num">${r.day == null ? "—" : r.day + (r.a.expectedDay ? "/" + r.a.expectedDay : "")}</td>
         <td class="tx-desc">${r.a.note || ""}</td>`;
      tb.appendChild(tr);
    });
    tbl.appendChild(tb);
    host.innerHTML = "";
    if (!results.length) host.innerHTML = "<p class='empty'>No active auto-pays in data/budgets.js.</p>";
    else host.appendChild(tbl);
  }

  // ---------- Detected recurring payees ----------
  function renderRecurring() {
    const host = document.getElementById("recurring-table");
    const byPayee = {};
    allTx.filter((t) => t.amount < 0 && isSpending(t._cat)).forEach((t) => {
      (byPayee[t.payee] = byPayee[t.payee] || { months: new Set(), tot: 0, n: 0, cat: t._cat, last: t.date }).months.add(t._month);
      byPayee[t.payee].tot += -t.amount; byPayee[t.payee].n++;
      if (t.date > byPayee[t.payee].last) byPayee[t.payee].last = t.date;
    });
    const scheduled = new Set((C && C.autopay ? C.autopay : []).map((a) => a.payee));
    const rows = Object.entries(byPayee)
      .map(([payee, d]) => ({ payee, months: d.months.size, avg: d.tot / d.n, tot: d.tot, n: d.n, cat: d.cat, last: d.last, sched: scheduled.has(payee) }))
      .filter((r) => r.months >= 2)
      .sort((a, b) => b.months - a.months || b.tot - a.tot);

    const tbl = el("table");
    tbl.innerHTML = `<thead><tr><th>Payee</th><th>Category</th><th class="r">Months</th><th class="r">Avg</th><th class="r">Total</th><th>Scheduled?</th></tr></thead>`;
    const tb = el("tbody");
    rows.forEach((r) => {
      const tr = el("tr");
      tr.innerHTML =
        `<td class="payee">${r.payee}</td><td>${r.cat}</td>
         <td class="r num">${r.months}</td><td class="r num">${fmt(r.avg)}</td><td class="r num">${fmt(r.tot)}</td>
         <td>${r.sched ? '<span class="badge ok">tracked</span>' : '<span class="badge muted">not tracked</span>'}</td>`;
      tb.appendChild(tr);
    });
    tbl.appendChild(tb);
    host.innerHTML = "";
    host.appendChild(tbl);
  }

  // ---------- Transactions explorer ----------
  function initTxControls() {
    const sel = document.getElementById("tx-category");
    sel.appendChild(new Option("All categories", "all"));
    [...new Set(allTx.map((t) => t._cat))].sort().forEach((c) => sel.appendChild(new Option(c, c)));
    sel.onchange = () => { state.txCategory = sel.value; renderTx(); };
    const s = document.getElementById("tx-search");
    s.oninput = () => { state.txSearch = s.value.toLowerCase(); renderTx(); };
  }
  function renderTx() {
    const host = document.getElementById("tx-table");
    let tx = filtered();
    if (state.txCategory !== "all") tx = tx.filter((t) => t._cat === state.txCategory);
    if (state.txSearch) tx = tx.filter((t) => (t.payee + " " + t.desc).toLowerCase().includes(state.txSearch));
    tx = tx.slice().sort((a, b) => b.date.localeCompare(a.date));

    const tbl = el("table");
    tbl.innerHTML = `<thead><tr><th>Date</th><th>Payee / Description</th><th>Category</th><th>Acct</th><th class="r">Amount</th><th class="r">Balance</th></tr></thead>`;
    const tb = el("tbody");
    tx.forEach((t) => {
      const tr = el("tr");
      tr.innerHTML =
        `<td class="num">${t.date}</td>
         <td><span class="payee">${t.payee}</span><div class="tx-desc">${t.desc}</div></td>
         <td><span class="pill">${t._cat}</span></td>
         <td class="acct">#${t.suffix}</td>
         <td class="r num ${t.amount < 0 ? "neg" : "pos"}">${fmt(t.amount)}</td>
         <td class="r num acct">${fmt(t.balance)}</td>`;
      tb.appendChild(tr);
    });
    tbl.appendChild(tb);
    const scroll = el("div", "table-scroll");
    scroll.appendChild(tbl);
    host.innerHTML = "";
    if (!tx.length) host.innerHTML = "<p class='empty'>No transactions match.</p>";
    else host.appendChild(scroll);
  }

  // ---------- render all ----------
  function render() {
    renderKpis();
    renderBalanceChart();
    renderCashflow();
    renderRecon();
    renderOverviewCategories();
    renderBudgets();
    renderAutopay();
    renderRecurring();
    renderTx();
  }

  initControls();
  initTxControls();
  render();
})();
