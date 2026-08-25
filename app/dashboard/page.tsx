"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";

type Role = "Member" | "Admin" | "Board";

interface PendingApplicant {
  id: string;
  name: string;
  email: string;
  tier: string;
  district: string;
  submissionDate: string;
  documents: string[];
  status: "Pending Committee Review" | "Approved" | "Info Requested" | "Rejected";
}

const mockPendingApplications: PendingApplicant[] = [
  {
    id: "UAIA-2025-9421",
    name: "Dr. Jane Nakato",
    email: "jane.nakato@example.org",
    tier: "NEMA Lead Expert",
    district: "Kampala",
    submissionDate: "18 Aug 2025",
    documents: ["Curriculum_Vitae_2025.pdf", "NEMA_Cert_Lead_Expert.pdf", "Makerere_PhD_Transcripts.pdf"],
    status: "Pending Committee Review",
  },
  {
    id: "UAIA-2025-8842",
    name: "Eng. Robert Mukasa",
    email: "r.mukasa@engineering.co.ug",
    tier: "Environmental Auditor",
    district: "Wakiso",
    submissionDate: "20 Aug 2025",
    documents: ["CV_Robert_Mukasa.pdf", "Auditor_License_NEMA.pdf"],
    status: "Pending Committee Review",
  },
  {
    id: "UAIA-2025-7731",
    name: "Ms. Fiona Nabatanzi",
    email: "fiona.nabatanzi@eco-consult.ug",
    tier: "Associate Assessor",
    district: "Jinja",
    submissionDate: "22 Aug 2025",
    documents: ["CV_Fiona.pdf", "BSc_Environmental_Sci.pdf"],
    status: "Pending Committee Review",
  },
];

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

function DashboardInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const queryRole = searchParams.get("role") as Role;
  const [activeRole, setActiveRole] = useState<Role>(queryRole || "Member");
  const [applicantsList, setApplicantsList] = useState<PendingApplicant[]>(mockPendingApplications);
  const [selectedApplicant, setSelectedApplicant] = useState<PendingApplicant | null>(null);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const handleSignOut = () => {
    router.push("/auth");
  };

  const updateApplicantStatus = (id: string, newStatus: PendingApplicant["status"], msg: string) => {
    setApplicantsList((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
    );
    if (selectedApplicant && selectedApplicant.id === id) {
      setSelectedApplicant({ ...selectedApplicant, status: newStatus });
    }
    setActionNotice(msg);
    setTimeout(() => setActionNotice(null), 4000);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ─── Top Header & Role Switcher ─── */}
      <div className="border-b border-border bg-surface px-6 py-6 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-7xl flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-brand-green animate-pulse" />
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-green">
                UAIA Unified Portal System
              </p>
            </div>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-foreground sm:text-3xl">
              Certified Practitioner Portal
            </h1>
          </div>

          {/* Interactive Role Switcher Tab Bar */}
          <div className="inline-flex rounded-full border border-border bg-surface-secondary p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setActiveRole("Member")}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                activeRole === "Member"
                  ? "bg-brand-green text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-foreground"
              }`}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>Member Hub</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveRole("Admin")}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                activeRole === "Admin"
                  ? "bg-brand-green text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-foreground"
              }`}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              <span>Admin Queue ({applicantsList.filter(a => a.status === "Pending Committee Review").length})</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveRole("Board")}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition ${
                activeRole === "Board"
                  ? "bg-brand-green text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-foreground"
              }`}
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <span>Board Panel</span>
            </button>
          </div>
        </div>
      </div>

      {/* Action Toast Notice */}
      {actionNotice && (
        <div className="bg-brand-green text-white px-6 py-3 text-center text-xs font-bold shadow-md flex items-center justify-center gap-2 animate-in fade-in">
          <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <polyline points="20 6 9 17 4 12" />
          </svg>
          <span>{actionNotice}</span>
        </div>
      )}

      {/* Main Container */}
      <div className="mx-auto max-w-7xl px-6 py-8 sm:px-8 lg:px-12 space-y-8">

        {/* ─── Member View ─── */}
        {activeRole === "Member" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <h2 className="text-lg font-bold text-foreground">Member Certificate &amp; Renewal Hub</h2>
                <p className="text-xs text-slate-500">Manage NEMA practicing tier, CPD accredited hours, and fee payments.</p>
              </div>
              <Link
                href="/application-status"
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-2 text-xs font-bold text-brand-green hover:border-brand-green"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                <span>Track Application Status</span>
              </Link>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {memberWidgets.map((widget) => (
                <div
                  key={widget.title}
                  className="rounded-2xl border border-border bg-surface p-6 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-green">
                      {widget.title}
                    </h3>
                    <div className="mt-4 space-y-3">
                      {"items" in widget &&
                        widget.items.map((item: Record<string, string>) => {
                          const label = item.label || item.title || "";
                          return (
                            <div
                              key={label}
                              className="rounded-xl border border-border bg-surface-secondary p-3.5"
                            >
                              <p className="text-xs font-bold text-foreground">
                                {label}
                              </p>
                              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500">
                                {Object.entries(item)
                                  .filter(([k]) => k !== "label" && k !== "title")
                                  .map(([k, v]) => (
                                    <span key={k}>
                                      <span className="capitalize">{k.replace(/([A-Z])/g, " $1")}:</span>{" "}
                                      <span
                                        className={
                                          v === "Due" || v === "Pending Renewal"
                                            ? "font-extrabold text-amber-600 dark:text-amber-400"
                                            : v === "Paid" || v === "Active"
                                            ? "font-extrabold text-brand-green dark:text-emerald-400"
                                            : "font-semibold text-foreground"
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
                  </div>
                  {"cta" in widget && widget.cta && (
                    <button
                      type="button"
                      onClick={() => {
                        setActionNotice("Renewal payment of UGX 150,000 processed successfully.");
                        setTimeout(() => setActionNotice(null), 4000);
                      }}
                      className="mt-6 w-full rounded-full bg-brand-green px-4 py-3 text-xs font-extrabold text-white shadow-md transition hover:scale-105"
                    >
                      Pay Outstanding Dues
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ─── Admin Review Queue View ─── */}
        {activeRole === "Admin" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <h2 className="text-lg font-bold text-foreground">Admin Application Review Queue</h2>
                <p className="text-xs text-slate-500">Inspect incoming practitioner registrations, verify uploaded PDF documents, and grant certification.</p>
              </div>
              <span className="rounded-full bg-brand-green/10 px-3.5 py-1.5 text-xs font-extrabold text-brand-green dark:bg-brand-green/20 dark:text-emerald-400">
                {applicantsList.filter(a => a.status === "Pending Committee Review").length} Pending Review
              </span>
            </div>

            {/* Pending Applicants Master List */}
            <div className="rounded-2xl border border-border bg-surface overflow-hidden shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-border bg-surface-secondary uppercase tracking-wider font-extrabold text-slate-700 dark:text-slate-300">
                    <tr>
                      <th className="px-6 py-4">Ref ID &amp; Applicant</th>
                      <th className="px-6 py-4">NEMA Tier</th>
                      <th className="px-6 py-4">District</th>
                      <th className="px-6 py-4">Submission Date</th>
                      <th className="px-6 py-4">Status</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {applicantsList.map((app) => (
                      <tr key={app.id} className="transition hover:bg-surface-secondary/50">
                        <td className="px-6 py-4 font-bold text-foreground">
                          <p className="text-brand-green font-mono text-[11px]">{app.id}</p>
                          <p className="text-sm font-extrabold">{app.name}</p>
                          <p className="text-[11px] font-medium text-slate-500">{app.email}</p>
                        </td>
                        <td className="px-6 py-4 font-semibold text-foreground">{app.tier}</td>
                        <td className="px-6 py-4 font-medium text-foreground">{app.district}</td>
                        <td className="px-6 py-4 text-slate-500">{app.submissionDate}</td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-extrabold ${
                              app.status === "Approved"
                                ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200"
                                : app.status === "Rejected"
                                ? "bg-rose-100 text-rose-800 dark:bg-rose-900/60 dark:text-rose-200"
                                : "bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200"
                            }`}
                          >
                            {app.status}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => setSelectedApplicant(app)}
                            className="inline-flex items-center gap-1 rounded-full bg-brand-green px-3.5 py-1.5 text-[11px] font-extrabold text-white shadow-sm hover:scale-105 transition"
                          >
                            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                            <span>Inspect Dossier</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ─── Board Review View ─── */}
        {activeRole === "Board" && (
          <div className="space-y-6">
            <div className="border-b border-border pb-4">
              <h2 className="text-lg font-bold text-foreground">Board Governance &amp; EIA Study Reviews</h2>
              <p className="text-xs text-slate-500">Evaluate regional environmental review documents and editorial insights before publication.</p>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {boardWidgets.map((widget) => (
                <div
                  key={widget.title}
                  className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
                >
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-brand-green">
                    {widget.title}
                  </h3>
                  <div className="mt-4 space-y-3">
                    {widget.items.map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-border bg-surface-secondary p-3.5"
                      >
                        <p className="text-xs font-bold text-foreground">
                          {item.label}
                        </p>
                        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-500">
                          {"submitted" in item && <span>Submitted by: <strong className="text-foreground">{item.submitted}</strong></span>}
                          {"days" in item && <span>{item.days}</span>}
                          {"author" in item && <span>By: <strong className="text-foreground">{item.author}</strong></span>}
                          {"status" in item && (
                            <span className="font-extrabold text-brand-green">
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
          </div>
        )}

      </div>

      {/* ─── Admin Applicant Dossier Modal Drawer ─── */}
      {selectedApplicant && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-surface shadow-2xl space-y-6 p-6 sm:p-8">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-brand-green">
                  Applicant Dossier &amp; Review
                </span>
                <h3 className="text-xl font-extrabold text-foreground">{selectedApplicant.name}</h3>
                <p className="text-xs text-slate-500">{selectedApplicant.email} &bull; {selectedApplicant.id}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApplicant(null)}
                className="rounded-full p-2 text-slate-400 hover:bg-surface-secondary hover:text-foreground"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-4 rounded-xl bg-surface-secondary p-4 border border-border">
                <div>
                  <p className="text-[10px] font-bold uppercase text-slate-400">NEMA Tier</p>
                  <p className="font-bold text-foreground">{selectedApplicant.tier}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase text-slate-400">District Location</p>
                  <p className="font-bold text-foreground">{selectedApplicant.district}</p>
                </div>
              </div>

              <div>
                <p className="font-bold text-foreground mb-2">Uploaded Verification Documents</p>
                <div className="space-y-2">
                  {selectedApplicant.documents.map((doc) => (
                    <div key={doc} className="flex items-center justify-between rounded-lg border border-border bg-surface-secondary px-3.5 py-2.5">
                      <div className="flex items-center gap-2">
                        <svg className="h-4 w-4 text-brand-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                        <span className="font-mono text-xs font-semibold text-foreground">{doc}</span>
                      </div>
                      <span className="text-[10px] font-bold uppercase text-brand-green">Verified PDF</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end border-t border-border pt-4">
              <button
                type="button"
                onClick={() => {
                  updateApplicantStatus(selectedApplicant.id, "Rejected", `Application ${selectedApplicant.id} declined.`);
                  setSelectedApplicant(null);
                }}
                className="rounded-full border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 px-5 py-2.5 text-xs font-extrabold text-rose-700 dark:text-rose-300 hover:bg-rose-100"
              >
                Reject Application
              </button>

              <button
                type="button"
                onClick={() => {
                  updateApplicantStatus(selectedApplicant.id, "Approved", `Practitioner ${selectedApplicant.name} approved and certified!`);
                  setSelectedApplicant(null);
                }}
                className="rounded-full bg-brand-green px-6 py-2.5 text-xs font-extrabold text-white shadow-md hover:scale-105 transition"
              >
                ✓ Approve &amp; Issue NEMA Cert
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function DashboardPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-background">
          <div className="flex items-center gap-3 text-slate-500">
            <svg className="h-5 w-5 animate-spin text-brand-green" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeDasharray="31.4 31.4" strokeLinecap="round" />
            </svg>
            <span className="text-sm font-semibold">Loading portal system...</span>
          </div>
        </main>
      }
    >
      <DashboardInner />
    </Suspense>
  );
}
