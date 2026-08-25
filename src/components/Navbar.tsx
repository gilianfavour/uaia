"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { getAssetPath } from "@/lib/basePath";
import { useTheme } from "@/components/ThemeProvider";

const navItems = [
  { label: "Home", href: "/" },
  { label: "Members", href: "/members" },
  { label: "Application Guide", href: "/application-guide" },
  { label: "Updates", href: "/updates" },
  { label: "Events", href: "/events" },
  { label: "Leadership", href: "/leadership" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [portalDropdownOpen, setPortalDropdownOpen] = useState(false);
  const { theme, toggle } = useTheme();
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href;

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <img src={getAssetPath('/logo.png')} alt="UIA logo" className="h-10 w-10 rounded-full object-cover" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-900 dark:text-slate-100">
              UIA
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Impact Assessment</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative py-1 transition-colors hover:text-brand-green ${
                isActive(item.href) ? "font-semibold text-brand-green" : "text-foreground"
              }`}
            >
              {item.label}
              {isActive(item.href) && (
                <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-brand-green" />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggle}
            className="rounded-full border border-border p-2.5 text-slate-600 transition-colors hover:bg-surface-secondary dark:text-slate-300"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="5" />
                <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path strokeLinecap="round" d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          {/* Portals & Access Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setPortalDropdownOpen((prev) => !prev)}
              onBlur={() => setTimeout(() => setPortalDropdownOpen(false), 200)}
              className="inline-flex items-center gap-2 rounded-full bg-brand-green px-5 py-2.5 text-sm font-extrabold text-white shadow-sm transition-all hover:scale-105"
            >
              <svg className="h-4 w-4 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <span>Portals &amp; Access</span>
              <svg className={`h-4 w-4 transition-transform duration-200 ${portalDropdownOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {portalDropdownOpen && (
              <div className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-border bg-white dark:bg-slate-900 p-2 shadow-2xl z-50 animate-in fade-in slide-in-from-top-2">
                <p className="px-3 py-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                  Select User Portal
                </p>

                <Link
                  href="/dashboard?role=Member"
                  className="flex items-start gap-3 rounded-xl p-3 text-xs transition hover:bg-brand-green/10 dark:hover:bg-slate-800 group"
                  onClick={() => setPortalDropdownOpen(false)}
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-green/15 text-brand-green group-hover:bg-brand-green group-hover:text-white transition">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-foreground group-hover:text-brand-green">Member Hub</p>
                    <p className="text-[11px] text-slate-500">Certs, CPD hours &amp; renewals</p>
                  </div>
                </Link>

                <Link
                  href="/dashboard?role=Admin"
                  className="flex items-start gap-3 rounded-xl p-3 text-xs transition hover:bg-brand-green/10 dark:hover:bg-slate-800 group"
                  onClick={() => setPortalDropdownOpen(false)}
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-green/15 text-brand-green group-hover:bg-brand-green group-hover:text-white transition">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-foreground group-hover:text-brand-green">Admin Control Panel</p>
                    <p className="text-[11px] text-slate-500">23 Applications pending review</p>
                  </div>
                </Link>

                <Link
                  href="/dashboard?role=Board"
                  className="flex items-start gap-3 rounded-xl p-3 text-xs transition hover:bg-brand-green/10 dark:hover:bg-slate-800 group"
                  onClick={() => setPortalDropdownOpen(false)}
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-green/15 text-brand-green group-hover:bg-brand-green group-hover:text-white transition">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-bold text-foreground group-hover:text-brand-green">Board Governance</p>
                    <p className="text-[11px] text-slate-500">EIA documents &amp; policy reviews</p>
                  </div>
                </Link>

                <div className="mt-1 border-t border-border pt-1">
                  <Link
                    href="/application-status"
                    className="flex items-start gap-3 rounded-xl p-3 text-xs transition hover:bg-brand-green/10 dark:hover:bg-slate-800 group"
                    onClick={() => setPortalDropdownOpen(false)}
                  >
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-blue/15 text-brand-blue group-hover:bg-brand-blue group-hover:text-white transition">
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" />
                        <line x1="21" y1="21" x2="16.65" y2="16.65" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-bold text-foreground group-hover:text-brand-green">Track Application</p>
                      <p className="text-[11px] text-slate-500">Check status by Reference ID</p>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        <button
          type="button"
          className="rounded-full border border-border p-2 text-slate-700 dark:text-slate-300 md:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle navigation"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {open ? (
        <div className="border-t border-border bg-background/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-foreground">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`py-1 transition-colors hover:text-brand-green ${
                  isActive(item.href) ? "font-semibold text-brand-green" : "text-foreground"
                }`}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            
            <div className="border-t border-border pt-3 space-y-2">
              <p className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">Portals &amp; Access</p>
              <Link href="/dashboard?role=Member" className="flex items-center gap-2 py-1 text-xs font-bold text-foreground" onClick={() => setOpen(false)}>
                <span>Member Hub</span>
              </Link>
              <Link href="/dashboard?role=Admin" className="flex items-center gap-2 py-1 text-xs font-bold text-foreground" onClick={() => setOpen(false)}>
                <span>Admin Review Queue (23 Pending)</span>
              </Link>
              <Link href="/dashboard?role=Board" className="flex items-center gap-2 py-1 text-xs font-bold text-foreground" onClick={() => setOpen(false)}>
                <span>Board Panel</span>
              </Link>
              <Link href="/application-status" className="flex items-center gap-2 py-1 text-xs font-bold text-brand-green" onClick={() => setOpen(false)}>
                <span>Track Application Status</span>
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
