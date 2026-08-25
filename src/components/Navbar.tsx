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
          <Link
            href="/member"
            className="rounded-full bg-brand-green px-5 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
          >
            Member Portal
          </Link>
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
            <button
              type="button"
              onClick={toggle}
              className="flex items-center gap-2 py-1 text-foreground transition-colors hover:text-brand-green"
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
              <span>{theme === "dark" ? "Light Mode" : "Dark Mode"}</span>
            </button>
            <Link href="/member" className="mt-2 inline-flex rounded-full bg-brand-green px-4 py-2 text-white" onClick={() => setOpen(false)}>
              Member Portal
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
