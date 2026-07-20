"use client";

import Link from "next/link";
import { useState } from "react";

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

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 sm:px-8 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green text-sm font-semibold text-white">
            U
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-900">
              UIA
            </p>
            <p className="text-xs text-slate-500">Impact Assessment</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-7 text-sm font-medium text-slate-700 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition-colors hover:text-brand-green">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/member"
            className="rounded-full bg-brand-green px-5 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-300 hover:-translate-y-0.5"
          >
            Member Portal
          </Link>
        </div>

        <button
          type="button"
          className="rounded-full border border-slate-200 p-2 text-slate-700 md:hidden"
          onClick={() => setOpen((current) => !current)}
          aria-label="Toggle navigation"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-100 bg-white/95 px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium text-slate-700">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="py-1 transition-colors hover:text-brand-green" onClick={() => setOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link href="/member" className="mt-2 inline-flex rounded-full bg-brand-green px-4 py-2 text-white" onClick={() => setOpen(false)}>
              Member Portal
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
