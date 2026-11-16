"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { getAssetPath } from "@/lib/basePath";
import { useTheme } from "@/components/ThemeProvider";

const navItems = [
  { label: "Home",             href: "/" },
  { label: "Members",          href: "/members" },
  { label: "Application Guide",href: "/application-guide" },
  { label: "Updates",          href: "/updates" },
  { label: "Events",           href: "/events" },
  { label: "Leadership",       href: "/leadership" },
];

const DROPDOWN_EASE = [0.22, 1, 0.36, 1] as const;

export default function Navbar() {
  const [open, setOpen]                       = useState(false);
  const [portalDropdownOpen, setPortalDropdownOpen] = useState(false);
  const [scrolled, setScrolled]               = useState(false);
  const { theme, toggle }                     = useTheme();
  const pathname                              = usePathname();
  const isActive = (href: string) => pathname === href;

  /* ── Glassmorphism trigger at 50 px ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-border"
      animate={{
        backgroundColor: scrolled ? "rgba(255,255,255,0.92)" : "rgba(247,249,251,0.80)",
        backdropFilter: scrolled ? "blur(16px)" : "blur(8px)",
        boxShadow: scrolled ? "0 1px 24px rgba(0,0,0,0.07)" : "none",
      }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      style={{ WebkitBackdropFilter: scrolled ? "blur(16px)" : "blur(8px)" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-10">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <img
            src={getAssetPath("/logo.png")}
            alt="UAIA logo"
            className="h-10 w-10 rounded-full object-cover"
          />
          <div>
            <p className="text-sm font-extrabold uppercase tracking-[0.25em] text-slate-900 dark:text-slate-100">
              UAIA
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Impact Assessment</p>
          </div>
        </Link>

        {/* Desktop nav — smooth sliding active indicator */}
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
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute -bottom-0.5 left-0 right-0 h-0.5 rounded-full bg-brand-green"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {/* Theme toggle */}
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

          {/* Portals & Access dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setPortalDropdownOpen((prev) => !prev)}
              onBlur={() => setTimeout(() => setPortalDropdownOpen(false), 200)}
              className="inline-flex items-center gap-2 rounded-full border-2 border-brand-green bg-transparent px-5 py-2 text-sm font-extrabold text-brand-green shadow-sm transition-all hover:bg-brand-green hover:text-white dark:text-brand-green dark:hover:text-white"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
              <span>Portals &amp; Access</span>
              <motion.svg
                animate={{ rotate: portalDropdownOpen ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
              </motion.svg>
            </button>

            <AnimatePresence>
              {portalDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0,  scale: 1    }}
                  exit={{    opacity: 0, y: -6, scale: 0.97 }}
                  transition={{ duration: 0.2, ease: DROPDOWN_EASE }}
                  className="absolute right-0 mt-2 w-72 overflow-hidden rounded-2xl border border-border bg-white dark:bg-slate-900 p-2 shadow-2xl z-50"
                >
                  <p className="px-3 py-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                    Select User Portal
                  </p>

                  {[
                    {
                      href: "/dashboard?role=Member",
                      label: "Member Hub",
                      sub: "Certs, CPD hours & renewals",
                      color: "brand-green",
                      icon: (
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      ),
                    },
                    {
                      href: "/dashboard?role=Admin",
                      label: "Admin Control Panel",
                      sub: "23 Applications pending review",
                      color: "brand-green",
                      icon: (
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                      ),
                    },
                    {
                      href: "/dashboard?role=Board",
                      label: "Board Governance",
                      sub: "EIA documents & policy reviews",
                      color: "brand-green",
                      icon: (
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                      ),
                    },
                  ].map((portal) => (
                    <Link
                      key={portal.href}
                      href={portal.href}
                      onClick={() => setPortalDropdownOpen(false)}
                      className="flex items-start gap-3 rounded-xl p-3 text-xs transition hover:bg-brand-green/10 dark:hover:bg-slate-800 group"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-green/15 text-brand-green group-hover:bg-brand-green group-hover:text-white transition">
                        {portal.icon}
                      </div>
                      <div>
                        <p className="font-bold text-foreground group-hover:text-brand-green">{portal.label}</p>
                        <p className="text-[11px] text-slate-500">{portal.sub}</p>
                      </div>
                    </Link>
                  ))}

                  <div className="mt-1 border-t border-border pt-1">
                    <Link
                      href="/application-status"
                      onClick={() => setPortalDropdownOpen(false)}
                      className="flex items-start gap-3 rounded-xl p-3 text-xs transition hover:bg-brand-green/10 dark:hover:bg-slate-800 group"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-brand-sky/15 text-brand-sky group-hover:bg-brand-sky group-hover:text-white transition">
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
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="rounded-full border border-border p-2 text-slate-700 dark:text-slate-300 md:hidden"
          onClick={() => setOpen((c) => !c)}
          aria-label="Toggle navigation"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{    opacity: 0, height: 0    }}
            transition={{ duration: 0.25, ease: DROPDOWN_EASE }}
            className="overflow-hidden border-t border-border bg-background/95 md:hidden"
          >
            <div className="flex flex-col gap-3 px-6 py-4 text-sm font-medium text-foreground">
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
                <Link href="/dashboard?role=Member"    className="flex items-center gap-2 py-1 text-xs font-bold text-foreground" onClick={() => setOpen(false)}>Member Hub</Link>
                <Link href="/dashboard?role=Admin"     className="flex items-center gap-2 py-1 text-xs font-bold text-foreground" onClick={() => setOpen(false)}>Admin Review Queue (23 Pending)</Link>
                <Link href="/dashboard?role=Board"     className="flex items-center gap-2 py-1 text-xs font-bold text-foreground" onClick={() => setOpen(false)}>Board Panel</Link>
                <Link href="/application-status"       className="flex items-center gap-2 py-1 text-xs font-bold text-brand-green" onClick={() => setOpen(false)}>Track Application Status</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
