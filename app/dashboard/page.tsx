"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

type Role = "Admin" | "Member" | "Board";

/* ─── Data ─── */

const roleBadge: Record<Role, { label: string; color: string }> = {
  Member: { label: "Member Profile Hub", color: "bg-emerald-100 text-emerald-900" },
  Board: { label: "Board Control Panel", color: "bg-amber-100 text-amber-900" },
  Admin: { label: "Admin Control Panel", color: "bg-slate-200 text-slate-900" },
};

const memberWidgets = [
  {
    title: "My Active NEMA Certificates",
    items: [
      { label: "Lead Expert Certificate", status: "Active", expiry: "Expires Dec 2025" },
      { label: "Associate Expert — EIA", status: "Active", expiry: "Expires Jun 2026" },
      { label: "Biodimetry Endorsement", status: "Pending Renewal", expiry: "Expired Mar 2025" },
    ],
  },
  {
    title: "Upcoming Training Hours Tracked",
    items: [
      { label: "Cumulative Impact Assessment", hours: "24 hrs", date: "12 May 2025" },
      { label: "Biodiversity Net Gain", hours: "24 hrs", date: "9 Jun 2025" },
      { label: "Socio-Economic Best Practice", hours: "24 hrs", date: "7 Jul 2025" },
    ],
  },
  {
    title: "Annual Renewals Payment Tracker",
    items: [
      { label: "2025 Membership Subscription", amount: "UGX 150,000", status: "Due" },
      { label: "CPD Accreditation Fee", amount: "UGX 75,000", status: "Paid" },
      { label: "NEMA Practicing License", amount: "UGX 200,000", status: "Due" },
    ],
    cta: true,
  },
];

const boardWidgets = [
  {
    title: "Pending Review Documents",
    items: [
      { label: "Environmental Review — Jinja Bypass", submitted: "Dr. G. Adong", days: "3 days ago" },
      { label: "Cumulative Impact — Albertine Rift", submitted: "Eng. P. Kawesi", days: "5 days ago" },
      { label: "Wetland Assessment — Kyoga Basin", submitted: "Mr. R. Ssempijja", days: "1 week ago" },
      { label: "Socio-Economic Baseline — Karamoja", submitted: "Dr. F. Nabatanzi", days: "2 weeks ago" },
    ],
  },
  {
    title: "Draft Environmental Issue Articles",
    items: [
      { label: "EIA Trends 2025 — Community-Led Monitoring", author: "M. Okello", status: "Awaiting Edits" },
      { label: "Cumulative Assessment Framework Update", author: "Secretariat", status: "Editorial Review" },
      { label: "Field Report — Wetland Degradation", author: "Eng. R. Ssempijja", status: "Published" },
    ],
  },
];

const adminWidgets = [
  {
    title: "Total Registered Practitioners",
    value: "800+",
    sub: "Across all NEMA tiers",
  },
  {
    title: "Pending Application Submissions",
    value: "23",
    sub: "Awaiting committee review",
  },
  {
    title: "Payment Log Matrix",
    value: "UGX 4.2M",
    sub: "Q2 2025 reconciliation pending",
  },
];

/* ─── Dashboard Inner (needs Suspense for useSearchParams) ─── */

function DashboardInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = (searchParams.get("role") as Role) || "Member";

  const badge = roleBadge[role];

  const handleSignOut = () => {
    router.push("/auth");
  };

  return (
    <main className="min-h-screen bg-emerald-950 text-slate-700">
      <div className="mx-auto flex min-h-screen max-w-7xl flex-col lg:flex-row">
        {/* ─── Sidebar ─── */}
        <aside className="flex w-full flex-col justify-between border-b border-emerald-800/40 bg-emerald-950 p-6 lg:w-56 lg:border-b-0 lg:border-r lg:border-emerald-800/40">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-400 text-xs font-bold text-emerald-950">
                U
              </div>
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white">
                  UAIA
                </p>
                <p className="text-[0.65rem] text-emerald-300/50">Portal</p>
              </div>
            </div>

            <nav className="mt-8 space-y-1 text-sm">
              <span className="block rounded-lg bg-emerald-800/30 px-3 py-2 text-sm font-semibold text-white">
                Dashboard
              </span>
            </nav>
          </div>

          <button
            type="button"
            onClick={handleSignOut}
            className="mt-6 rounded-xl border border-emerald-700/40 px-4 py-2.5 text-center text-xs font-semibold text-emerald-300 transition-colors hover:border-emerald-500 hover:text-white"
          >
            Sign Out
          </button>
        </aside>

        {/* ─── Main Content ─── */}
        <div className="flex-1 bg-[#f8f9f6]">
          {/* Top Portal Bar */}
          <div className="flex flex-col gap-3 border-b border-slate-100 bg-white px-6 py-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
                Welcome Back
              </p>
              <h1 className="mt-1 text-xl font-bold tracking-tight text-emerald-950 sm:text-2xl">
                Certified Practitioner
              </h1>
            </div>
            <span
              className={`inline-flex rounded-full px-4 py-1.5 text-[0.65rem] font-bold uppercase tracking-[0.25em] shadow-sm ${badge.color}`}
            >
              {badge.label}
            </span>
          </div>

          {/* Dynamic Widget Content */}
          <div className="space-y-8 p-6 lg:p-8">
            {role === "Member" && (
              <>
                <div className="grid gap-6 lg:grid-cols-3">
                  {memberWidgets.map((widget) => (
                    <div
                      key={widget.title}
                      className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                    >
                      <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">
                        {widget.title}
                      </h2>
                      <div className="mt-4 space-y-3">
                        {"items" in widget &&
                          widget.items.map((item: Record<string, string>) => {
                            const label = item.label || item.title || "";
                            return (
                              <div
                                key={label}
                                className="rounded-xl border border-slate-50 bg-slate-50/60 p-3"
                              >
                                <p className="text-sm font-semibold text-emerald-950">
                                  {label}
                                </p>
                                <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
                                  {Object.entries(item)
                                    .filter(([k]) => k !== "label" && k !== "title")
                                    .map(([k, v]) => (
                                      <span key={k}>
                                        <span className="capitalize">{k.replace(/([A-Z])/g, " $1")}:</span>{" "}
                                        <span
                                          className={
                                            v === "Due" || v === "Pending Renewal"
                                              ? "font-semibold text-amber-600"
                                              : v === "Paid" || v === "Active"
                                                ? "font-semibold text-emerald-600"
                                                : "text-slate-600"
                                          }
                                        >
                                          {v}
                                        </span>
                                      </span>
                                    ))}
                                </div>
                              </div>
                            );
                          })}
                      </div>
                      {"cta" in widget && widget.cta && (
                        <button
                          type="button"
                          className="mt-4 w-full rounded-xl bg-amber-400 px-4 py-2.5 text-sm font-bold text-emerald-950 shadow-sm transition-all duration-200 hover:bg-amber-500 active:scale-[0.98]"
                        >
                          Pay Outstanding Dues
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </>
            )}

            {role === "Board" && (
              <>
                <div className="grid gap-6 lg:grid-cols-2">
                  {boardWidgets.map((widget) => (
                    <div
                      key={widget.title}
                      className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                    >
                      <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">
                        {widget.title}
                      </h2>
                      <div className="mt-4 space-y-3">
                        {widget.items.map((item) => (
                          <div
                            key={item.label}
                            className="rounded-xl border border-slate-50 bg-slate-50/60 p-3"
                          >
                            <p className="text-sm font-semibold text-emerald-950">
                              {item.label}
                            </p>
                            <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-500">
                              {"submitted" in item && (
                                <span>Submitted by: {item.submitted}</span>
                              )}
                              {"days" in item && <span>{item.days}</span>}
                              {"author" in item && <span>By: {item.author}</span>}
                              {"status" in item && (
                                <span
                                  className={
                                    item.status === "Published"
                                      ? "font-semibold text-emerald-600"
                                      : "font-semibold text-amber-600"
                                  }
                                >
                                  {item.status}
                                </span>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {role === "Admin" && (
              <>
                <div className="grid gap-6 lg:grid-cols-3">
                  {adminWidgets.map((widget) => (
                    <div
                      key={widget.title}
                      className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                    >
                      <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-800">
                        {widget.title}
                      </h2>
                      <p className="mt-4 text-3xl font-black tracking-tight text-emerald-950">
                        {widget.value}
                      </p>
                      <p className="mt-1 text-xs leading-6 text-slate-500">{widget.sub}</p>
                    </div>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}

/* ─── Exported page with Suspense boundary ─── */

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-emerald-950">
          <div className="flex items-center gap-3 text-emerald-300">
            <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4 31.4" strokeLinecap="round" />
            </svg>
            <span className="text-sm font-semibold">Loading dashboard...</span>
          </div>
        </main>
      }
    >
      <DashboardInner />
    </Suspense>
  );
}
