"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { getAssetPath } from "@/lib/basePath";

type Role = "Admin" | "Member" | "Board";

const roleIcons: Record<Role, string> = {
  Admin: "AS",
  Member: "MP",
  Board: "BD",
};

const roleSubtitle: Record<Role, string> = {
  Admin: "System configuration & member oversight",
  Member: "Profile, renewals & practice records",
  Board: "Governance, review & strategic tools",
};

export default function AuthPage() {
  const router = useRouter();
  const [activeRole, setActiveRole] = useState<Role>("Member");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/dashboard?role=${activeRole}`);
  };

  return (
    <main className="min-h-screen bg-background px-4 py-12 text-slate-700 dark:text-slate-300 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto grid min-h-[80vh] max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-border bg-white dark:bg-surface shadow-xl md:grid-cols-2">
        {/* ─── Left Column — Visual Sub-panel ─── */}
        <div className="relative flex flex-col justify-between overflow-hidden bg-brand-green p-10 text-white sm:p-12 lg:p-14">
          {/* Geometric background shapes */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-green/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-8 h-56 w-56 rounded-full bg-brand-blue/10 blur-3xl" />
          <div className="pointer-events-none absolute right-8 top-1/3 h-32 w-32 rounded-full border border-brand-blue/20" />
          <div className="pointer-events-none absolute bottom-1/4 left-1/3 h-24 w-24 rounded-full border border-brand-blue/20" />

          {/* Top branding */}
          <div className="relative">
            <div className="flex items-center gap-3">
              <img src={getAssetPath('/logo.png')} alt="UIA logo" className="h-10 w-10 rounded-full object-cover" />
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.25em] text-white">
                  UAIA
                </p>
                <p className="text-xs text-white/80">Impact Assessment</p>
              </div>
            </div>
          </div>

          {/* Center welcome */}
          <div className="relative space-y-4">
            <h1 className="text-3xl font-black leading-[1.05] tracking-tight sm:text-4xl">
              Welcome back,
              <br />
              <span className="text-white/90">practitioner.</span>
            </h1>
            <p className="max-w-sm text-sm leading-7 text-white/80">
              Access your secure portal to manage membership, review submissions,
              and stay connected with the association.
            </p>

            <div className="mt-6 space-y-3 border-t border-white/20 pt-6">
              <div className="flex items-start gap-3">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-white/90"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="text-xs leading-6 text-white/80">
                  Encrypted 256-bit session security
                </span>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-white/90"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="text-xs leading-6 text-white/80">
                  Role-based access control active
                </span>
              </div>
              <div className="flex items-start gap-3">
                <svg
                  className="mt-0.5 h-4 w-4 shrink-0 text-white/90"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                <span className="text-xs leading-6 text-white/80">
                  Session expires after 30 minutes of inactivity
                </span>
              </div>
            </div>
          </div>

          {/* Bottom footer note */}
          <p className="relative text-xs leading-6 text-white/60">
            Uganda Association for Impact Assessment
          </p>
        </div>

        {/* ─── Right Column — Interactive Entry Form ─── */}
        <div className="flex flex-col justify-center p-10 sm:p-12 lg:p-14">
          {/* Role Selection Toggle */}
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
              Access Tier
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {(["Admin", "Member", "Board"] as Role[]).map((role) => {
                const isActive = activeRole === role;
                return (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setActiveRole(role)}
                    className={`rounded-xl border px-3 py-3 text-center text-sm font-semibold transition-all duration-200 ${
                      isActive
                        ? "border-brand-green bg-brand-green text-white shadow-sm"
                        : "border-border bg-white dark:bg-transparent text-slate-600 hover:border-brand-blue hover:text-brand-green"
                    }`}
                  >
                    <span className="block text-xs">{roleIcons[role]}</span>
                    <span className="mt-0.5 block">{role}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-3 text-xs leading-5 text-slate-400">
              {roleSubtitle[activeRole]}
            </p>
          </div>

          {/* Credential Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="auth-email"
                className="text-sm font-semibold text-slate-700 dark:text-slate-300"
              >
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="practitioner@email.org"
                className="mt-1 w-full rounded-xl border border-border p-3.5 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-brand-green"
              />
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="auth-password"
                className="text-sm font-semibold text-slate-700 dark:text-slate-300"
              >
                Security Password
              </label>
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;"
                className="mt-1 w-full rounded-xl border border-border p-3.5 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-brand-green"
              />
            </div>

            {/* Forgot password */}
            <div className="flex justify-end">
              <button
                type="button"
                className="text-xs font-semibold text-brand-green underline-offset-2 transition hover:underline"
              >
                Forgot password?
              </button>
            </div>

            {/* Access Portal button */}
            <button
              type="submit"
              className="w-full rounded-xl bg-brand-green py-3.5 font-bold text-white shadow-lg shadow-brand-green/20 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
            >
              Access Portal
            </button>

            {/* Muted registration guardrail */}
            <div className="border-t border-border pt-5 text-center">
              <p className="text-xs leading-6 text-slate-400">
                New member credentials are issued via email post-application approval.
              </p>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}
