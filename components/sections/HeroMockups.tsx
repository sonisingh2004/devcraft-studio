function BankingMockup() {
  return (
    <div className="flex h-full w-full select-none bg-[#f6f8fb] font-sans text-slate-900">
      {/* Left dark app rail */}
      <div className="hidden w-10 shrink-0 flex-col items-center justify-between border-r border-slate-200 bg-[#0f2238] py-2.5 text-slate-400 sm:flex">
        <div className="flex flex-col items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded bg-white text-[9px] font-bold text-[#0f2238]">
            ID
          </span>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((dot) => (
            <span
              key={dot}
              className={`h-3.5 w-3.5 rounded ${
                dot === 0 ? "bg-blue-500/40 ring-1 ring-blue-400/50" : "bg-white/10"
              }`}
            />
          ))}
        </div>
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[8px] font-bold text-slate-900">
          2
        </span>
      </div>

      {/* Main dashboard canvas */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden px-3 py-2.5 sm:px-4 sm:py-3">
        {/* Top breadcrumb & admin bar */}
        <div className="flex items-center justify-between border-b border-slate-200/80 pb-1.5 text-[9px] text-slate-500">
          <div className="flex items-center gap-1.5">
            <span className="rounded border border-slate-200 bg-white px-1 py-0.5 text-[8px] font-semibold text-slate-600">
              ID
            </span>
            <span>Home</span>
            <span>/</span>
            <span className="font-medium text-slate-700">Home</span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="hidden sm:inline">HO &middot; All Branches</span>
            <span className="hidden md:inline">18 Dec 2026</span>
            <span className="flex items-center gap-1.5">
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-slate-800 text-[8px] font-semibold text-white">
                B
              </span>
              <span className="hidden leading-tight sm:inline">
                <span className="block text-[9px] font-semibold text-slate-800">
                  Bank Administrator
                </span>
                <span className="block text-[7px] text-slate-400">
                  Super Admin
                </span>
              </span>
            </span>
          </div>
        </div>

        {/* Title & 5 action buttons */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold tracking-tight text-slate-900 sm:text-sm">
              Operations Dashboard
            </p>
            <p className="text-[8.5px] text-slate-500">
              Signed in as Bank Administrator (super admin)
            </p>
          </div>
          <div className="hidden items-center gap-1 text-[8.5px] font-medium lg:flex">
            <span className="rounded border border-slate-200 bg-white px-2 py-1 text-slate-700">
              &#8635; Refresh
            </span>
            <span className="rounded bg-[#1e40af] px-2 py-1 text-white">
              + Onboard Customer
            </span>
            <span className="rounded border border-slate-200 bg-white px-2 py-1 text-slate-700">
              New Deposit
            </span>
            <span className="rounded border border-slate-200 bg-white px-2 py-1 text-slate-700">
              New Withdrawal
            </span>
            <span className="rounded border border-slate-200 bg-white px-2 py-1 text-slate-700">
              Daily Collection
            </span>
          </div>
        </div>

        {/* 5 KPI cards */}
        <div className="mt-2 grid grid-cols-2 gap-1.5 sm:grid-cols-3 lg:grid-cols-5">
          <div className="rounded border border-slate-200/90 bg-white p-2">
            <p className="text-[7.5px] font-semibold uppercase tracking-wider text-slate-400">
              Customers &amp; KYC
            </p>
            <p className="mt-0.5 text-sm font-bold text-slate-900">2</p>
            <p className="text-[8px] text-emerald-600">
              2 verified &middot; 0 pending
            </p>
          </div>
          <div className="rounded border border-slate-200/90 bg-white p-2">
            <p className="text-[7.5px] font-semibold uppercase tracking-wider text-slate-400">
              Active Accounts
            </p>
            <p className="mt-0.5 text-sm font-bold tabular-nums text-slate-900">
              &#8377;1,17,001.00
            </p>
            <p className="text-[8px] text-slate-500">5 active of 5 total</p>
          </div>
          <div className="hidden rounded border border-slate-200/90 bg-white p-2 sm:block">
            <p className="text-[7.5px] font-semibold uppercase tracking-wider text-slate-400">
              Today&apos;s Deposits / Payouts
            </p>
            <p className="mt-0.5 text-xs font-bold tabular-nums text-emerald-600">
              &#8601; &#8377;0.00
            </p>
            <p className="text-[8px] text-slate-500">&#8599; &#8377;0.00 out</p>
          </div>
          <div className="hidden rounded border border-slate-200/90 bg-white p-2 lg:block">
            <p className="text-[7.5px] font-semibold uppercase tracking-wider text-slate-400">
              Loan Book Outstanding
            </p>
            <p className="mt-0.5 text-sm font-bold tabular-nums text-slate-900">
              &#8377;72,169.73
            </p>
            <p className="text-[8px] text-slate-500">
              2 disbursed &middot; 0 overdue EMI
            </p>
          </div>
          <div className="hidden rounded border border-slate-200/90 bg-white p-2 lg:block">
            <p className="text-[7.5px] font-semibold uppercase tracking-wider text-slate-400">
              Action Queue
            </p>
            <p className="mt-0.5 text-sm font-bold text-amber-600">2</p>
            <p className="text-[8px] text-slate-500">2 teller &middot; 0 batches</p>
          </div>
        </div>

        {/* Lower 2-column summary panels */}
        <div className="mt-2 grid flex-1 grid-cols-1 gap-2 overflow-hidden sm:grid-cols-12">
          <div className="flex flex-col justify-between rounded border border-slate-200/90 bg-white p-2.5 sm:col-span-7">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold text-slate-900">
                  Cashflow &amp; Deposit Book Summary
                </p>
                <p className="text-[8px] text-slate-500">
                  Daily counter movement, cumulative volume, and term deposit commitments
                </p>
              </div>
              <span className="shrink-0 whitespace-nowrap text-[8.5px] font-medium text-blue-700">
                FD &amp; RD Book &rarr;
              </span>
            </div>

            <div className="my-1.5 grid grid-cols-2 gap-2">
              <div className="rounded border border-slate-100 bg-slate-50/70 p-2">
                <div className="flex justify-between text-[8px] font-medium text-slate-600">
                  <span>Today&apos;s Cashflow</span>
                  <span className="text-slate-400">0 in / 0 out</span>
                </div>
                <div className="mt-1.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-[7.5px] text-slate-400">
                    <span className="w-12">Deposits</span>
                    <span className="h-1.5 flex-1 rounded bg-slate-200" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[7.5px] text-slate-400">
                    <span className="w-12">Withdrawals</span>
                    <span className="h-1.5 w-16 rounded bg-slate-200" />
                  </div>
                </div>
                <div className="mt-1.5 flex justify-between text-[8px] font-semibold tabular-nums">
                  <span className="text-emerald-600">+&#8377;0.00</span>
                  <span className="text-slate-500">-&#8377;0.00</span>
                </div>
              </div>

              <div className="rounded border border-slate-100 bg-slate-50/70 p-2">
                <div className="flex justify-between text-[8px] font-medium text-slate-600">
                  <span>Cumulative Settled Volume</span>
                  <span className="text-slate-400">5 in / 1 out</span>
                </div>
                <div className="mt-1.5 space-y-1">
                  <div className="flex items-center gap-1.5 text-[7.5px] text-slate-500">
                    <span className="w-12">Deposits</span>
                    <span className="h-1.5 flex-1 rounded bg-[#1e40af]" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[7.5px] text-slate-500">
                    <span className="w-12">Withdrawals</span>
                    <span className="h-1.5 w-8 rounded bg-slate-500" />
                  </div>
                </div>
                <div className="mt-1.5 flex justify-between text-[8px] font-semibold tabular-nums">
                  <span className="text-blue-700">&#8377;21,001.00</span>
                  <span className="text-slate-700">&#8377;5,000.00</span>
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[8px] text-slate-600">
                <span className="font-semibold">Active Book Composition</span>
                <span className="tabular-nums text-slate-500">
                  Total Exposure: &#8377;2,89,170.73
                </span>
              </div>
              <div className="mt-1 flex h-2 w-full overflow-hidden rounded-full">
                <span className="w-[41%] bg-[#1e40af]" />
                <span className="w-[31%] bg-emerald-600" />
                <span className="w-[4%] bg-sky-500" />
                <span className="w-[24%] bg-amber-600" />
              </div>
              <div className="mt-1.5 hidden flex-wrap gap-x-3 text-[7.5px] text-slate-500 md:flex">
                <span>&bull; Savings: &#8377;1,17,001.00</span>
                <span>&bull; Fixed Deposits: &#8377;90,000.00</span>
                <span>&bull; RD Collected: &#8377;10,000.00</span>
                <span>&bull; Loan Book: &#8377;72,169.73</span>
              </div>
              <div className="mt-1.5 hidden grid-cols-2 gap-1.5 lg:grid">
                <div className="flex items-center justify-between rounded border border-slate-100 bg-slate-50 px-2 py-1 text-[8px]">
                  <span className="text-slate-500">Active Fixed Deposits (2)</span>
                  <span className="font-semibold text-slate-800">&#8377;90,000.00</span>
                </div>
                <div className="flex items-center justify-between rounded border border-slate-100 bg-slate-50 px-2 py-1 text-[8px]">
                  <span className="text-slate-500">Active Recurring Deposits (1)</span>
                  <span className="font-semibold text-slate-800">&#8377;10,000.00</span>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden flex-col justify-between rounded border border-slate-200/90 bg-white p-2.5 sm:col-span-5 sm:flex">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10px] font-semibold text-slate-900">
                  Pending Approvals &amp; Risk Alerts
                </p>
                <p className="text-[7.5px] text-slate-500">
                  Maker-checker queues and KYC/credit exceptions
                </p>
              </div>
              <span className="shrink-0 rounded border border-slate-200 px-1.5 py-0.5 text-[8px] font-medium text-slate-600">
                Open Queue &rarr;
              </span>
            </div>

            <div className="mt-1 divide-y divide-slate-100 text-[8.5px]">
              {[
                { label: "Pending Deposits", count: "0", tone: "bg-slate-100 text-slate-600" },
                { label: "Pending Withdrawals", count: "2", tone: "bg-amber-100 text-amber-800" },
                { label: "Pending Daily Collections", count: "0", tone: "bg-slate-100 text-slate-600" },
                { label: "Pending Reversals", count: "0", tone: "bg-slate-100 text-slate-600" },
                { label: "Pending Loan Applications", count: "0", tone: "bg-slate-100 text-slate-600" },
                { label: "Customers Awaiting KYC", count: "0", tone: "bg-slate-100 text-slate-600" },
              ].map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between py-1"
                >
                  <span className="text-slate-600">{row.label}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[8px] font-semibold tabular-nums ${row.tone}`}
                  >
                    {row.count}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-1 rounded border border-emerald-200 bg-emerald-50 px-2 py-1 text-[8px] font-medium text-emerald-700">
              &#10003; No overdue loan installments reported.
            </div>
          </div>
        </div>

        {/* Bottom row: Recent Ledger Transactions + Branch Network */}
        <div className="mt-2 hidden grid-cols-12 gap-2 lg:grid">
          <div className="col-span-7 flex items-center justify-between rounded border border-slate-200/90 bg-white px-2.5 py-1.5">
            <div>
              <p className="text-[9.5px] font-semibold text-slate-900">
                Recent Ledger Transactions
              </p>
              <p className="text-[7.5px] text-slate-400">
                Latest posted and pending entries across branches
              </p>
            </div>
            <span className="text-[8px] font-medium text-blue-700">
              View All &rarr;
            </span>
          </div>
          <div className="col-span-5 flex items-center justify-between rounded border border-slate-200/90 bg-white px-2.5 py-1.5">
            <div>
              <p className="text-[9.5px] font-semibold text-slate-900">
                Branch Network
              </p>
              <p className="text-[7.5px] text-slate-400">
                1 active branches &middot; 5 active staff
              </p>
            </div>
            <span className="text-[8px] font-medium text-blue-700">
              Manage &rarr;
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function HrmsMockup() {
  return (
    <div className="flex h-full w-full select-none bg-[#f5f7fa] font-sans text-slate-900">
      {/* Left sidebar with crisp icons */}
      <div className="hidden w-11 shrink-0 flex-col items-center justify-between border-r border-slate-200 bg-[#0d243b] py-3 sm:flex">
        <div className="flex flex-col items-center gap-3">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-sky-500 text-[9px] font-bold text-white">
            D
          </span>
          {[
            "M3 10l9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
            "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
            "M8 2v4 M16 2v4 M3 10h18 M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2z",
            "M12 2v20 M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
            "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z",
            "M18 20V10 M12 20V4 M6 20v-6",
          ].map((d, idx) => (
            <span
              key={idx}
              className={`flex h-6 w-6 items-center justify-center rounded ${
                idx === 0 ? "bg-white/15 text-white" : "text-slate-400"
              }`}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className="h-3.5 w-3.5">
                <path d={d} strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          ))}
        </div>
        <span className="h-3.5 w-3.5 rounded-full border border-white/25" />
      </div>

      {/* Main area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden px-3 py-2.5 sm:px-5 sm:py-3">
        <div className="flex items-center justify-between pb-2 text-[9px] text-slate-500">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center rounded border border-slate-200 bg-white text-slate-600">
              &#9776;
            </span>
            <div>
              <span className="block text-[8px] text-slate-400">
                HR Management &rsaquo; <strong className="text-slate-600">Home</strong>
              </span>
              <span className="text-xs font-semibold text-slate-900">Home</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[8.5px] text-slate-600 sm:inline">
              Paradeep Port &middot; Odisha
            </span>
            <span className="rounded-md bg-[#0f2238] px-2.5 py-1 text-[8.5px] font-medium text-white">
              Admin
            </span>
          </div>
        </div>

        {/* Blue welcome banner with port crane illustration */}
        <div className="relative shrink-0 overflow-hidden rounded-lg bg-gradient-to-r from-[#0e3f6e] via-[#175b96] to-[#2371ab] px-4 py-3 text-white shadow-xs">
          <p className="text-sm font-semibold sm:text-base">
            Good afternoon, Admin
          </p>
          <p className="mt-0.5 text-[9px] text-sky-100">
            Friday, 18 December 2026 &middot; 02:54 pm
          </p>
          <svg
            aria-hidden="true"
            viewBox="0 0 180 60"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.2"
            className="pointer-events-none absolute bottom-0 right-4 hidden h-12 w-36 text-sky-200/35 sm:block"
          >
            <path d="M10 52h160M20 52l8-10h34l6 10M90 52V14l26 10M116 24v28M104 20h34M138 20v20M130 40h16v12h-16z" />
          </svg>
        </div>

        {/* Middle grid: compact 2x2 KPI cards + Needs attention panel */}
        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-12">
          <div className="grid grid-cols-2 gap-2 sm:col-span-7">
            {[
              {
                label: "ACTIVE EMPLOYEES",
                val: "12",
                sub: "+0 joined · 0 left this month",
                iconBg: "bg-sky-50 text-sky-600",
                icon: "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 7a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
              },
              {
                label: "TODAY'S ATTENDANCE",
                val: "0",
                sub: "0 absent · 12 not marked",
                iconBg: "bg-indigo-50 text-indigo-600",
                icon: "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14H3V6a2 2 0 0 1 2-2z",
              },
              {
                label: "MONTHLY PAYROLL",
                val: "₹0",
                sub: "0 paid · 0 pending",
                iconBg: "bg-emerald-50 text-emerald-600",
                icon: "M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
              },
              {
                label: "AVG PERFORMANCE",
                val: "79%",
                sub: "11 reviews this year",
                iconBg: "bg-amber-50 text-amber-600",
                icon: "M3 17l6-6 4 4 8-8M17 7h4v4",
              },
            ].map((card) => (
              <div
                key={card.label}
                className="flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white p-3 shadow-2xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <p className="text-[8px] font-semibold uppercase tracking-wider text-slate-400">
                    {card.label}
                  </p>
                  <span className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${card.iconBg}`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-3.5 w-3.5">
                      <path d={card.icon} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </div>
                <p className="mt-2 text-lg font-bold text-slate-900 sm:text-xl">
                  {card.val}
                </p>
                <p className="mt-1 text-[8.5px] text-slate-500">{card.sub}</p>
              </div>
            ))}
          </div>

          <div className="hidden flex-col rounded-lg border border-slate-200/90 bg-white p-2.5 shadow-2xs sm:col-span-5 sm:flex">
            <div className="flex items-center justify-between pb-1.5">
              <div className="flex items-center gap-1.5">
                <p className="text-[10px] font-semibold text-slate-900">
                  Needs your attention
                </p>
                <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[8px] font-bold text-amber-800">
                  5
                </span>
              </div>
              <span className="text-[7.5px] text-slate-400">Updated 2:54 pm</span>
            </div>

            <div className="space-y-1 text-[8.5px]">
              {[
                { count: "3", title: "Leave requests to review", sub: "Oldest waiting about 2 months", tone: "bg-amber-100 text-amber-800" },
                { count: "2", title: "WFH requests to review", sub: "Oldest waiting about 2 months", tone: "bg-sky-100 text-sky-800" },
                { count: "12", title: "Attendance not marked today", sub: "0 of 12 active employees marked", tone: "bg-rose-100 text-rose-800" },
                { count: "13", title: "Missing December payslips", sub: "0 of 13 generated", tone: "bg-rose-100 text-rose-800" },
                { count: "3", title: "Overdue invoices", sub: "₹3,07,980 past due", tone: "bg-rose-100 text-rose-800" },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex items-center justify-between gap-2 rounded border border-slate-100 bg-slate-50/70 px-2 py-1"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className={`flex h-4 min-w-4 shrink-0 items-center justify-center rounded px-1 text-[8px] font-bold ${item.tone}`}
                    >
                      {item.count}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-800">
                        {item.title}
                      </p>
                      <p className="truncate text-[7px] text-slate-400">
                        {item.sub}
                      </p>
                    </div>
                  </div>
                  <span className="text-[9px] text-slate-300">&rsaquo;</span>
                </div>
              ))}
            </div>

            <p className="mt-1.5 text-[7.5px] text-slate-500">
              Next holiday: <strong className="text-slate-700">Christmas</strong> &middot; Fri, 25 Dec
            </p>
          </div>
        </div>

        {/* Bottom row filling remaining vertical space cleanly */}
        <div className="mt-2.5 hidden flex-1 grid-cols-12 gap-2.5 lg:grid">
          <div className="col-span-6 flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white p-3">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[10px] font-semibold text-slate-900">
                  Today&apos;s Attendance
                </p>
                <p className="text-[8px] text-slate-400">
                  Status breakdown for today
                </p>
              </div>
              <span className="text-[8.5px] font-medium text-sky-700">
                Mark Attendance &rarr;
              </span>
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
                <span className="block h-full w-0 bg-emerald-500" />
              </div>
              <div className="flex items-center justify-between text-[8px] text-slate-500">
                <span>0 Present &middot; 0 WFH &middot; 0 Absent</span>
                <span className="font-medium text-slate-700">12 unmarked</span>
              </div>
            </div>
          </div>
          <div className="col-span-6 flex flex-col justify-between rounded-lg border border-slate-200/90 bg-white p-3">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-semibold text-slate-900">
                On Leave Today
              </p>
              <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[8px] font-semibold text-slate-600">
                0
              </span>
            </div>
            <div className="mt-2 rounded border border-emerald-200/80 bg-emerald-50/70 px-2.5 py-2 text-[8.5px] text-emerald-700">
              Everyone is in today &mdash; no approved leaves.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ComplianceMockup() {
  return (
    <div className="flex h-full w-full select-none flex-col overflow-hidden bg-[#f8fafc] font-sans text-slate-900">
      {/* Dark top app bar */}
      <div className="flex items-center justify-between bg-[#0f172a] px-4 py-2 text-[9px] text-slate-300">
        <div>
          <span className="font-semibold text-white">Dashboard</span>
          <span className="ml-2 text-slate-400">Friday, 18 December 2026</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="hidden text-slate-400 sm:inline">Aarav Mehta &middot; Super Admin</span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-[8px] font-bold text-white">
            AM
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col overflow-hidden px-3 py-2.5 sm:px-4 sm:py-3">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-900 sm:text-sm">
              Operations Dashboard
            </p>
            <p className="text-[8.5px] text-slate-500">
              Units and licence status &middot; All India &middot; updated 14:50
            </p>
          </div>
          <div className="hidden gap-1.5 text-[8.5px] sm:flex">
            <span className="rounded border border-slate-200 bg-white px-2 py-1 text-slate-600">
              All India &#9662;
            </span>
            <span className="rounded border border-slate-200 bg-white px-2 py-1 text-slate-600">
              All companies &#9662;
            </span>
            <span className="rounded border border-slate-200 bg-white px-2 py-1 font-medium text-slate-700">
              &#8635; Refresh
            </span>
          </div>
        </div>

        {/* Row 1: 6 main status tiles */}
        <div className="mt-2 grid grid-cols-3 gap-1.5 lg:grid-cols-6">
          {[
            { label: "Total Units", val: "275", sub: "Across 10 states", color: "text-slate-900" },
            { label: "Open", val: "236", sub: "Operating now", color: "text-emerald-600" },
            { label: "Closed", val: "25", sub: "Not operating", color: "text-rose-600" },
            { label: "To Be Opened", val: "14", sub: "Planned units", color: "text-amber-600" },
            { label: "Under Process", val: "172", sub: "Licences pending", color: "text-blue-600" },
            { label: "Fully Approved", val: "63", sub: "All licences approved", color: "text-indigo-600" },
          ].map((tile) => (
            <div
              key={tile.label}
              className="rounded border border-slate-200 bg-white p-2"
            >
              <p className="truncate text-[7.5px] font-medium text-slate-400">
                {tile.label}
              </p>
              <p className={`mt-0.5 text-sm font-bold ${tile.color}`}>
                {tile.val}
              </p>
              <p className="truncate text-[7px] text-slate-400">{tile.sub}</p>
            </div>
          ))}
        </div>

        {/* Row 2: 7 mini task counters */}
        <div className="mt-1.5 hidden grid-cols-7 gap-1.5 lg:grid">
          {[
            { val: "1", label: "Ready to apply" },
            { val: "2", label: "Open tasks" },
            { val: "2", label: "Overdue tasks" },
            { val: "0", label: "Expiring in 30d" },
            { val: "2", label: "Expired licences" },
            { val: "1,696", label: "Not applicable" },
            { val: "14", label: "Licence types" },
          ].map((m) => (
            <div
              key={m.label}
              className="rounded border border-slate-200 bg-white px-2 py-1.5"
            >
              <p className="text-[10px] font-bold text-slate-800">{m.val}</p>
              <p className="truncate text-[7px] text-slate-400">{m.label}</p>
            </div>
          ))}
        </div>

        {/* Row 3: 3 analytics cards with properly sized charts (no empty white stretch) */}
        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
          <div className="flex flex-col justify-between rounded border border-slate-200 bg-white p-3">
            <div>
              <p className="text-[10px] font-semibold text-slate-800">
                Approval Meters
              </p>
              <p className="text-[7.5px] text-slate-400">
                Licences approved, and open units with every licence approved
              </p>
            </div>
            <div className="my-1.5 flex items-center justify-around sm:my-3">
              <div className="text-center">
                <svg viewBox="0 0 80 48" className="mx-auto h-12 w-20 sm:h-16 sm:w-24">
                  <path
                    d="M10 42 A30 30 0 0 1 70 42"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M10 42 A30 30 0 0 1 60 18"
                    fill="none"
                    stroke="#0f172a"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <text
                    x="40"
                    y="40"
                    textAnchor="middle"
                    className="fill-slate-900 text-[12px] font-bold"
                  >
                    74%
                  </text>
                </svg>
                <p className="text-[8px] font-medium text-slate-600">
                  Licences approved
                </p>
                <p className="text-[7px] text-slate-400">876 of 1,184</p>
              </div>
              <div className="text-center">
                <svg viewBox="0 0 80 48" className="mx-auto h-16 w-24">
                  <path
                    d="M10 42 A30 30 0 0 1 70 42"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <path
                    d="M10 42 A30 30 0 0 1 26 16"
                    fill="none"
                    stroke="#f59e0b"
                    strokeWidth="7"
                    strokeLinecap="round"
                  />
                  <text
                    x="40"
                    y="40"
                    textAnchor="middle"
                    className="fill-slate-900 text-[12px] font-bold"
                  >
                    27%
                  </text>
                </svg>
                <p className="text-[8px] font-medium text-slate-600">
                  Units fully approved
                </p>
                <p className="text-[7px] text-slate-400">63 of 236 open</p>
              </div>
            </div>
          </div>

          <div className="hidden flex-col justify-between rounded border border-slate-200 bg-white p-3 sm:flex">
            <div>
              <p className="text-[10px] font-semibold text-slate-800">
                Where Licences Stand
              </p>
              <p className="text-[7.5px] text-slate-400">
                Share of all applicable licences in this view
              </p>
            </div>
            <div className="mt-2 grid h-28 grid-cols-12 gap-1.5">
              <div className="col-span-7 flex flex-col justify-between rounded bg-emerald-600 p-2.5 text-white">
                <span className="text-base font-bold">74%</span>
                <div>
                  <span className="block text-[8.5px] font-medium">Approved</span>
                  <span className="block text-[7px] text-emerald-100">876 licences</span>
                </div>
              </div>
              <div className="col-span-5 flex flex-col gap-1.5">
                <div className="flex flex-1 flex-col justify-between rounded bg-indigo-500 p-2 text-white">
                  <span className="text-sm font-bold">19%</span>
                  <span className="text-[8px]">Applied</span>
                </div>
                <div className="rounded bg-amber-500 px-2 py-1 text-[8px] font-bold text-white">
                  8% Pending
                </div>
              </div>
            </div>
          </div>

          <div className="hidden flex-col justify-between rounded border border-slate-200 bg-white p-3 sm:flex">
            <div>
              <p className="text-[10px] font-semibold text-slate-800">
                Companies
              </p>
              <p className="text-[7.5px] text-slate-400">
                Share of licences approved per entity
              </p>
            </div>
            <div className="my-2 flex items-center justify-around">
              <div className="text-center">
                <svg viewBox="0 0 64 64" className="mx-auto h-16 w-16">
                  <circle cx="32" cy="32" r="24" fill="none" stroke="#e2e8f0" strokeWidth="6" />
                  <circle
                    cx="32"
                    cy="32"
                    r="24"
                    fill="none"
                    stroke="#0284c7"
                    strokeWidth="6"
                    strokeDasharray="110 151"
                    strokeLinecap="round"
                    transform="rotate(-90 32 32)"
                  />
                  <text x="32" y="36" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
                    73%
                  </text>
                </svg>
                <p className="mt-1 text-[8px] font-semibold text-slate-700">CCPL</p>
                <p className="text-[7px] text-slate-400">862 of 1,187</p>
              </div>
              <div className="text-center">
                <svg viewBox="0 0 64 64" className="mx-auto h-16 w-16">
                  <circle cx="32" cy="32" r="24" fill="none" stroke="#e2e8f0" strokeWidth="6" />
                  <circle
                    cx="32"
                    cy="32"
                    r="24"
                    fill="none"
                    stroke="#1d4ed8"
                    strokeWidth="6"
                    strokeDasharray="125 151"
                    strokeLinecap="round"
                    transform="rotate(-90 32 32)"
                  />
                  <text x="32" y="36" textAnchor="middle" className="fill-slate-900 text-[11px] font-bold">
                    83%
                  </text>
                </svg>
                <p className="mt-1 text-[8px] font-semibold text-slate-700">CPPL</p>
                <p className="text-[7px] text-slate-400">106 of 127</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom row: Regional summary & upcoming renewals */}
        <div className="mt-2 hidden grid-cols-12 gap-2 lg:grid">
          <div className="col-span-7 flex items-center justify-between rounded border border-slate-200 bg-white px-3 py-2">
            <div>
              <p className="text-[9.5px] font-semibold text-slate-800">
                State-wise Compliance Breakdown
              </p>
              <p className="text-[7.5px] text-slate-400">
                Maharashtra (92) &middot; Gujarat (64) &middot; Odisha (48) &middot; Karnataka (71)
              </p>
            </div>
            <span className="text-[8px] font-medium text-indigo-600">View States &rarr;</span>
          </div>
          <div className="col-span-5 flex items-center justify-between rounded border border-slate-200 bg-white px-3 py-2">
            <div>
              <p className="text-[9.5px] font-semibold text-slate-800">
                Upcoming Renewals
              </p>
              <p className="text-[7.5px] text-slate-400">
                2 overdue &middot; 0 expiring in next 30 days
              </p>
            </div>
            <span className="rounded bg-rose-50 px-2 py-0.5 text-[8px] font-semibold text-rose-700">
              2 Action Needed
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function EducationMockup() {
  return (
    <div className="flex h-full w-full select-none flex-col overflow-hidden bg-white font-sans text-slate-900">
      {/* Top dark utility bar */}
      <div className="hidden items-center justify-between bg-[#0b1320] px-4 py-1 text-[7.5px] text-slate-300 sm:flex sm:px-6">
        <div className="flex items-center gap-3">
          <span>+917205402554</span>
          <span>eduodisha121@gmail.com</span>
          <span className="hidden md:inline">Bhubaneswar, Odisha</span>
        </div>
        <div className="flex items-center gap-2 text-slate-400">
          <span className="hidden lg:inline">We&apos;re on your favourite socials!</span>
          <span className="flex gap-1.5 text-white/80">
            <span>f</span>
            <span>in</span>
            <span>yt</span>
          </span>
        </div>
      </div>

      {/* Website navbar */}
      <div className="flex items-center justify-between border-b border-slate-200 bg-white px-4 py-2 sm:px-6">
        <div className="flex items-center gap-1.5">
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#2b9e6b] text-[9px] font-bold text-white">
            E
          </span>
          <span className="text-xs font-bold text-slate-900 sm:text-sm">
            EduOdisha
          </span>
        </div>
        <div className="hidden gap-3 text-[9px] font-medium text-slate-600 lg:flex">
          <span>Colleges &#9662;</span>
          <span>Exams &#9662;</span>
          <span>Courses</span>
          <span>Scholarships</span>
          <span>Compare Colleges</span>
          <span>Blogs</span>
          <span>About Us</span>
        </div>
        <div className="flex items-center gap-2 text-[8.5px] font-semibold">
          <span className="hidden text-slate-500 md:inline">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" strokeLinecap="round" />
            </svg>
          </span>
          <span className="hidden text-slate-500 md:inline">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3.5 w-3.5">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="hidden items-center gap-1 rounded-full bg-[#f97316] px-2.5 py-1 text-white sm:inline-flex">
            <span>&#9742;</span>
            <span>Free Counselling</span>
          </span>
          <span className="hidden rounded px-1.5 py-1 text-slate-600 md:inline">
            A&#x6587; EN
          </span>
          <span className="hidden rounded border border-slate-200 px-2 py-1 text-slate-600 md:inline">
            Log In
          </span>
          <span className="rounded-full bg-[#2b9e6b] px-2.5 py-1 text-white">
            Join Free
          </span>
        </div>
      </div>

      {/* Portal hero with subtle dot grid & graduation silhouette */}
      <div
        className="relative flex flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#f4f7f9] via-[#eef3f6] to-[#e6edf2] px-4 py-4 text-center sm:px-8"
        style={{
          backgroundImage:
            "radial-gradient(rgba(15,23,42,0.08) 1px, transparent 1px), linear-gradient(to bottom, #f7f9fb, #e7eef3)",
          backgroundSize: "14px 14px, 100% 100%",
        }}
      >
        {/* Soft skyline & graduates tossing caps silhouette */}
        <svg
          aria-hidden="true"
          viewBox="0 0 900 220"
          fill="currentColor"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 w-full text-slate-500 opacity-[0.12]"
          preserveAspectRatio="xMidYMax slice"
        >
          {/* Distant skyline */}
          <path d="M0 220V145h30v-22h22v22h18v-38h28v38h20v-18h24v18h36v-48h26v48h16v75H0zm680 0v-65h24v-28h28v28h20v-42h30v42h24v-20h26v20h34v65H680z" />
          {/* Tossed graduation caps */}
          <path d="M290 58l14-5 14 5-14 5-14-5zm225-26l16-6 16 6-16 6-16-6zm135 34l14-5 14 5-14 5-14-5z" />
          {/* Graduates silhouettes */}
          <path d="M230 220v-58c0-10 8-18 18-18s18 8 18 18v58h-36zm18-82a11 11 0 1 1 0-22 11 11 0 0 1 0 22zm90 82v-64c0-11 9-20 20-20s20 9 20 20v64h-40zm20-90a12 12 0 1 1 0-24 12 12 0 0 1 0 24zm92 90v-60c0-10 8-19 19-19s19 9 19 19v60h-38zm19-85a11 11 0 1 1 0-22 11 11 0 0 1 0 22zm96 85v-56c0-10 8-18 18-18s18 8 18 18v56h-36zm18-80a11 11 0 1 1 0-22 11 11 0 0 1 0 22z" />
        </svg>

        <span className="relative rounded-full border border-emerald-200 bg-emerald-50/95 px-3 py-0.5 text-[9px] font-semibold text-[#2b9e6b]">
          &#10003; Trusted by 1 Lakh+ Odisha Students
        </span>

        <p className="relative mt-2.5 text-xl font-extrabold leading-[1.1] tracking-tight text-[#0f172a] sm:text-3xl">
          Odisha&apos;s Most Trusted
          <span className="block text-[#2b9e6b]">Education Platform</span>
        </p>

        <p className="relative mt-2 max-w-md text-[9.5px] leading-relaxed text-slate-600 sm:text-[11px]">
          Compare 500+ verified colleges, discover the right course, find
          scholarships, and get free personalized counselling &mdash; all built
          for Odisha students.
        </p>

        {/* Tabbed search card */}
        <div className="relative mt-3.5 w-full max-w-lg rounded-xl border border-slate-200/90 bg-white p-2 shadow-[0_10px_28px_-12px_rgba(15,23,42,0.16)]">
          <div className="flex items-center gap-1.5 border-b border-slate-100 pb-1.5 text-[8.5px] font-semibold">
            <span className="rounded-md bg-[#2b9e6b] px-2.5 py-1 text-white">
              Colleges
            </span>
            <span className="px-2 py-1 text-slate-500">Courses</span>
            <span className="px-2 py-1 text-slate-500">Exams</span>
            <span className="px-2 py-1 text-slate-500">Scholarships</span>
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-2 pl-2">
            <span className="flex items-center gap-1.5 truncate text-[10px] text-slate-400">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-3 w-3 shrink-0">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" strokeLinecap="round" />
              </svg>
              <span className="truncate">Search colleges in Odisha...</span>
            </span>
            <span className="shrink-0 rounded-lg bg-[#f97316] px-4 py-1.5 text-[10px] font-semibold text-white">
              Search
            </span>
          </div>
        </div>

        {/* Popular pills */}
        <div className="relative mt-2.5 hidden max-w-lg flex-wrap items-center justify-center gap-1.5 text-[8px] sm:flex">
          <span className="font-semibold uppercase tracking-wider text-slate-400">
            Popular:
          </span>
          {[
            "B.Tech in Bhubaneswar",
            "MBA Admission 2025",
            "NEET Odisha Cutoff",
            "OJEE 2025",
            "BCA Colleges",
            "Government Engineering",
          ].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-200 bg-white/95 px-2.5 py-0.5 font-medium text-slate-600 shadow-2xs"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Bottom trust checks */}
        <div className="relative mt-3 hidden items-center gap-5 text-[9px] font-medium text-slate-600 sm:flex">
          <span>&#10003; Free to use</span>
          <span>&#10003; No spam calls</span>
          <span>&#10003; Expert counsellors</span>
        </div>
      </div>
    </div>
  );
}

function CafeMockup() {
  return (
    <div className="flex h-full w-full select-none flex-col overflow-hidden bg-[#f4efe6] font-sans text-[#231f1b]">
      {/* Cafe navbar */}
      <div className="flex items-center justify-between border-b border-[#231f1b]/10 bg-[#f4efe6] px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[#b9573b]" />
          <span className="text-xs font-semibold tracking-tight text-[#231f1b] sm:text-sm">
            Monsoon Cup
          </span>
        </div>
        <div className="hidden gap-4 text-[9.5px] font-medium text-[#5a534c] md:flex">
          <span>Story</span>
          <span>Menu</span>
          <span>Snacks</span>
          <span>Atmosphere</span>
          <span>Visit</span>
        </div>
        <div className="flex items-center gap-2 text-[9px] font-semibold">
          <span className="hidden h-5 w-5 items-center justify-center rounded-full border border-[#231f1b]/15 text-[#5a534c] sm:inline-flex">
            &#9790;
          </span>
          <span className="rounded-full bg-[#b9573b] px-3 py-1 text-white">
            Reserve a Table
          </span>
        </div>
      </div>

      {/* Split hero */}
      <div className="relative grid flex-1 grid-cols-1 items-center gap-4 overflow-hidden bg-gradient-to-br from-[#f4efe6] via-[#eee8dc] to-[#dfe5dc] px-5 py-4 sm:grid-cols-12 sm:px-8">
        <div className="sm:col-span-6">
          <p className="text-[8px] font-semibold uppercase tracking-[0.16em] text-[#8d7462]">
            &mdash; Specialty Coffee &amp; Rainy-Day Bakehouse
          </p>
          <p className="mt-2 font-display text-2xl font-bold leading-[1.04] tracking-tight text-[#231f1b] sm:text-4xl">
            Stay till the
            <span className="block">rain stops.</span>
          </p>
          <p className="mt-2.5 max-w-xs text-[9.5px] leading-relaxed text-[#5a534c] sm:text-[10.5px]">
            South Indian filter coffee, cardamom bakes, and a window seat on
            Lake Road.
          </p>
          <div className="mt-3.5 flex items-center gap-3 text-[9.5px] font-semibold">
            <span className="rounded-full bg-[#b9573b] px-3.5 py-1.5 text-white">
              Explore Menu &darr;
            </span>
            <span className="text-[#231f1b]">Visit Us</span>
          </div>
          <div className="mt-4 hidden items-center gap-4 text-[8.5px] text-[#6d655c] sm:flex">
            <span>&#9719; Open 8am&ndash;10pm</span>
            <span>&#9749; Single-Origin Beans</span>
            <span>&#9679; Free Wi-Fi</span>
          </div>
        </div>

        {/* 3D coffee cup & wooden coaster visual */}
        <div className="relative flex flex-col items-center justify-center sm:col-span-6">
          <div className="relative flex h-36 w-36 items-center justify-center sm:h-48 sm:w-48">
            {/* Wooden coaster */}
            <div className="absolute bottom-2 h-14 w-36 rounded-[50%] bg-gradient-to-b from-[#b4764e] to-[#8b5535] shadow-[0_14px_24px_-8px_rgba(62,35,20,0.45)] sm:h-16 sm:w-44" />
            {/* White saucer */}
            <div className="absolute bottom-5 h-12 w-28 rounded-[50%] bg-gradient-to-b from-white to-[#e8e3da] shadow-md sm:h-14 sm:w-36" />
            {/* Terracotta cup */}
            <div className="relative -mt-4 h-20 w-24 rounded-b-[42%] rounded-t-[18%] bg-gradient-to-br from-[#e29f85] via-[#d28468] to-[#b56348] shadow-lg sm:h-24 sm:w-28">
              {/* Latte foam rim */}
              <div className="mx-auto mt-1 h-7 w-[90%] rounded-[50%] border-2 border-[#f6e8dc] bg-gradient-to-br from-[#d98a4c] via-[#b86730] to-[#8a451c]" />
              {/* Cup handle */}
              <div className="absolute -right-4 top-4 h-9 w-5 rounded-r-full border-[5px] border-[#d28468]" />
            </div>
          </div>
          <span className="mt-1 rounded-full bg-white/80 px-3 py-1 text-[8px] font-semibold uppercase tracking-[0.12em] text-[#5a534c] shadow-xs backdrop-blur-xs">
            Drag to Spin &amp; Tilt
          </span>
        </div>
      </div>
    </div>
  );
}

function BakeryMockup() {
  return (
    <div className="flex h-full w-full select-none flex-col overflow-hidden bg-[#fdf8f0] font-sans text-[#3a221d]">
      {/* Checkered gingham awning */}
      <div
        className="h-4 w-full shrink-0"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, #d7b2b8 0 18px, #f7ecee 18px 36px)",
        }}
      />

      {/* Bakery navbar */}
      <div className="flex items-center justify-between border-b border-[#3a221d]/10 px-4 py-2.5 sm:px-6">
        <div className="flex items-center gap-2">
          <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#8c2d46] text-[10px] font-bold text-white">
            L
          </span>
          <span className="text-xs font-bold tracking-tight text-[#3a221d] sm:text-sm">
            Little Tin Bakery
          </span>
        </div>

        <div className="hidden items-center rounded-full bg-[#f4e4b8] p-0.5 text-[8.5px] font-semibold sm:flex">
          <span className="rounded-full bg-[#8c2d46] px-2.5 py-0.5 text-white">
            &#9728; Cream
          </span>
          <span className="px-2.5 py-0.5 text-[#5a3b34]">&#9790; Cocoa</span>
        </div>

        <div className="flex items-center gap-2 text-[9px] font-semibold">
          <span className="hidden text-[#5a3b34] md:inline">Daily Menu</span>
          <span className="hidden text-[#5a3b34] md:inline">Custom Cakes</span>
          <span className="rounded-full border border-[#3a221d]/15 bg-white px-2.5 py-1 text-[#3a221d]">
            Order Box
          </span>
        </div>
      </div>

      {/* Bakery split hero */}
      <div className="grid flex-1 grid-cols-1 items-center gap-4 px-5 py-4 sm:grid-cols-12 sm:px-8">
        <div className="sm:col-span-6">
          <p className="font-display text-2xl font-bold leading-[1.06] tracking-tight text-[#3a221d] sm:text-3xl">
            Baked at home,
            <span className="block">the slow way.</span>
          </p>
          <p className="mt-2.5 max-w-xs text-[9.5px] leading-relaxed text-[#6b4f47] sm:text-[10.5px]">
            Small batches of cakes, cookies and bread from one busy kitchen.
            Tell us a day ahead and yours comes out of the oven that morning.
          </p>
          <div className="mt-3.5 flex flex-wrap items-center gap-3 text-[9.5px] font-semibold">
            <span className="rounded-full bg-[#8c2d46] px-4 py-1.5 text-white">
              Choose your bakes
            </span>
            <span className="border-b border-[#3a221d]/40 pb-0.5 text-[#3a221d]">
              Celebration cakes &rarr;
            </span>
          </div>
        </div>

        {/* Artisan bakery showcase card */}
        <div className="hidden sm:col-span-6 sm:block">
          <div className="rounded-xl border-2 border-[#f1da9a] bg-white p-3 shadow-[0_12px_28px_-14px_rgba(58,34,29,0.22)]">
            <div className="flex items-center justify-between border-b border-[#3a221d]/10 pb-2 text-[9px]">
              <span className="font-semibold text-[#8c2d46]">
                Fresh Morning Batch
              </span>
              <span className="rounded-full bg-[#fdf3d7] px-2 py-0.5 text-[8px] font-semibold text-[#6b4f47]">
                Pre-order Open
              </span>
            </div>
            <div className="mt-2.5 grid grid-cols-2 gap-2 text-[9px]">
              {[
                { name: "Dark Cocoa Layer Cake", price: "₹1,250", tag: "Bestseller" },
                { name: "Brown Butter Cookies", price: "₹380", tag: "Box of 6" },
                { name: "Country Sourdough", price: "₹290", tag: "Daily Loaf" },
                { name: "Custom Celebration", price: "On Request", tag: "Pick Date" },
              ].map((item) => (
                <div
                  key={item.name}
                  className="rounded-lg border border-[#3a221d]/10 bg-[#fdf8f0] p-2"
                >
                  <p className="text-[7.5px] font-semibold uppercase tracking-wider text-[#8c2d46]">
                    {item.tag}
                  </p>
                  <p className="mt-0.5 truncate font-semibold text-[#3a221d]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 font-bold text-[#6b4f47]">{item.price}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroMockup({ slug }: { slug: string }) {
  switch (slug) {
    case "interactive-3d-cafe-website":
      return <CafeMockup />;
    case "little-tin-bakery-website":
      return <BakeryMockup />;
    case "core-banking-management-system":
      return <BankingMockup />;
    case "hr-management-system":
      return <HrmsMockup />;
    case "compliance-management-system":
      return <ComplianceMockup />;
    case "eduodisha-education-platform":
      return <EducationMockup />;
    default:
      return <CafeMockup />;
  }
}
