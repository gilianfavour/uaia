"use client";

import Link from "next/link";
import { useState } from "react";
import { getAssetPath } from "@/lib/basePath";

interface ApplicationRecord {
  refId: string;
  applicantName: string;
  tier: string;
  submissionDate: string;
  currentStep: number; // 0 to 3
  district: string;
  statusText: string;
}

const mockApplications: Record<string, ApplicationRecord> = {
  "UAIA-2025-9421": {
    refId: "UAIA-2025-9421",
    applicantName: "Dr. Jane Nakato",
    tier: "NEMA Lead Expert",
    submissionDate: "18 August 2025",
    currentStep: 2,
    district: "Kampala",
    statusText: "Under Committee Technical Review",
  },
  "UAIA-2025-8842": {
    refId: "UAIA-2025-8842",
    applicantName: "Eng. Robert Mukasa",
    tier: "Environmental Auditor",
    submissionDate: "20 August 2025",
    currentStep: 1,
    district: "Wakiso",
    statusText: "Document & Credentials Verification",
  },
};

const steps = [
  { label: "Application Submitted", desc: "Received by Secretariat" },
  { label: "Document Verification", desc: "CV & Transcripts Validated" },
  { label: "Committee Review", desc: "Technical Board Approval" },
  { label: "Credential Issuance", desc: "Practitioner ID & Registry" },
];

export default function ApplicationStatusPage() {
  const [searchRef, setSearchRef] = useState("UAIA-2025-9421");
  const [activeApp, setActiveApp] = useState<ApplicationRecord | null>(mockApplications["UAIA-2025-9421"]);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanQuery = searchRef.trim().toUpperCase();
    if (mockApplications[cleanQuery]) {
      setActiveApp(mockApplications[cleanQuery]);
      setErrorMsg("");
    } else if (cleanQuery) {
      // Fallback demo result for any entered reference ID
      setActiveApp({
        refId: cleanQuery,
        applicantName: "Applicant Practitioner",
        tier: "NEMA Lead Expert",
        submissionDate: "Recent Submission",
        currentStep: 1,
        district: "Kampala",
        statusText: "In Queue for Document Verification",
      });
      setErrorMsg("");
    }
  };

  return (
    <main className="min-h-screen bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl space-y-8">
        
        {/* Top Header Card */}
        <div className="rounded-2xl border border-brand-green/20 bg-surface p-8 shadow-sm text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand-green/10 text-brand-green dark:bg-brand-green/20 dark:text-emerald-400">
            <svg className="h-7 w-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="mt-4 text-xs font-bold uppercase tracking-[0.3em] text-brand-green">
            Portal Navigation &amp; Tracking
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Track Membership Application
          </h1>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Enter your application reference code (e.g. <span className="font-mono text-brand-green font-bold">UAIA-2025-9421</span>) to view real-time committee review updates.
          </p>

          {/* Reference Lookup Form */}
          <form onSubmit={handleSearch} className="mt-6 flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <div className="relative flex-1">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-slate-400">
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </div>
              <input
                type="text"
                value={searchRef}
                onChange={(e) => setSearchRef(e.target.value)}
                placeholder="Enter Reference ID (e.g. UAIA-2025-9421)"
                className="w-full rounded-full border border-border bg-surface-secondary pl-11 pr-4 py-3 text-xs font-mono font-bold text-foreground outline-none focus:border-brand-green focus:ring-2 focus:ring-brand-green/30"
              />
            </div>
            <button
              type="submit"
              className="rounded-full bg-brand-green px-6 py-3 text-xs font-extrabold text-white shadow-md transition hover:scale-105"
            >
              Check Status
            </button>
          </form>
        </div>

        {/* Live Application Details Card */}
        {activeApp && (
          <div className="rounded-2xl border border-border bg-surface p-8 shadow-sm space-y-8">
            <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-green/10 px-3 py-1 text-xs font-extrabold text-brand-green dark:bg-brand-green/20 dark:text-emerald-400">
                  <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Reference: {activeApp.refId}
                </span>
                <h2 className="mt-2 text-2xl font-bold text-foreground">
                  {activeApp.applicantName}
                </h2>
                <p className="mt-1 text-xs font-semibold text-slate-500">
                  Tier: <span className="text-foreground">{activeApp.tier}</span> &bull; Location: <span className="text-foreground">{activeApp.district}</span>
                </p>
              </div>

              <div className="rounded-xl bg-surface-secondary p-4 text-right border border-border">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">Submission Date</p>
                <p className="text-sm font-extrabold text-foreground">{activeApp.submissionDate}</p>
              </div>
            </div>

            {/* Stepper Progress Timeline */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-6">
                Review Progress Timeline
              </p>
              <div className="grid gap-4 sm:grid-cols-4">
                {steps.map((step, idx) => {
                  const isDone = idx < activeApp.currentStep;
                  const isCurrent = idx === activeApp.currentStep;
                  return (
                    <div
                      key={step.label}
                      className={`relative rounded-xl border p-4 transition ${
                        isCurrent
                          ? "border-brand-green bg-brand-green/10 shadow-sm"
                          : isDone
                          ? "border-brand-green/40 bg-surface-secondary"
                          : "border-border bg-surface-secondary/40 opacity-60"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black ${
                            isDone || isCurrent
                              ? "bg-brand-green text-white"
                              : "bg-slate-300 dark:bg-slate-700 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          {isDone ? (
                            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                              <polyline points="20 6 9 17 4 12" />
                            </svg>
                          ) : (
                            idx + 1
                          )}
                        </div>
                        <p className="text-xs font-bold text-foreground line-clamp-1">{step.label}</p>
                      </div>
                      <p className="mt-2 text-[11px] leading-5 text-slate-500 dark:text-slate-400">
                        {step.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Status Callout Box */}
            <div className="rounded-xl border border-brand-green/30 bg-brand-green/10 p-5 text-foreground flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-brand-green animate-pulse" />
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-brand-green">Current Status</p>
                  <p className="text-sm font-extrabold text-foreground">{activeApp.statusText}</p>
                </div>
              </div>
              <Link
                href="/dashboard?role=Admin"
                className="inline-flex items-center gap-1.5 rounded-full bg-surface border border-border px-4 py-2 text-xs font-bold text-foreground transition hover:border-brand-green"
              >
                <span>Admin View</span>
                <svg className="h-3.5 w-3.5 text-brand-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        )}

        {/* Navigation Quick Access Links */}
        <div className="grid gap-4 sm:grid-cols-3">
          <Link
            href="/application"
            className="rounded-xl border border-border bg-surface p-5 transition hover:border-brand-green hover:shadow-md group"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green group-hover:bg-brand-green group-hover:text-white transition">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">New Application</p>
                <p className="text-[11px] text-slate-500">Apply for NEMA Certification</p>
              </div>
            </div>
          </Link>

          <Link
            href="/dashboard?role=Member"
            className="rounded-xl border border-border bg-surface p-5 transition hover:border-brand-green hover:shadow-md group"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green group-hover:bg-brand-green group-hover:text-white transition">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Member Portal</p>
                <p className="text-[11px] text-slate-500">Certificates &amp; Renewals</p>
              </div>
            </div>
          </Link>

          <Link
            href="/dashboard?role=Admin"
            className="rounded-xl border border-border bg-surface p-5 transition hover:border-brand-green hover:shadow-md group"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-green/10 text-brand-green group-hover:bg-brand-green group-hover:text-white transition">
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold text-foreground">Admin Review Queue</p>
                <p className="text-[11px] text-slate-500">Approve &amp; Verify Records</p>
              </div>
            </div>
          </Link>
        </div>

      </div>
    </main>
  );
}
