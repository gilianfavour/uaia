"use client";

import Link from "next/link";
import { useState } from "react";
import { getAssetPath } from "@/lib/basePath";

const metrics = [
  { label: "Registered Members Across Uganda", value: "500+" },
  { label: "NEMA Certified Lead Practitioners", value: "240" },
  { label: "Active Regional Assessment Leaders", value: "36" },
];

const updates = [
  {
    title: "Environmental review standards in focus",
    description: "Board directors are shaping clearer, faster frameworks for practical and accountable assessment work.",
    tag: "Field Review",
    href: "/updates",
  },
  {
    title: "Community-led monitoring continues to expand",
    description: "New guidance is strengthening local stewardship, transparency, and more trusted field partnerships.",
    tag: "Community",
    href: "/updates",
  },
  {
    title: "Regional collaboration deepens across Uganda",
    description: "Upcoming forums are widening professional exchange and reinforcing credible practice nationwide.",
    tag: "Regional",
    href: "/events",
  },
];

const quickLinks = [
  { label: "Membership Register", href: "/members" },
  { label: "Application Guide", href: "/application-guide" },
  { label: "Apply for Membership", href: "/application" },
  { label: "Leadership & Governance", href: "/leadership" },
  { label: "Events & Trainings", href: "/events" },
];

const ugandaDistricts = [
  'All Districts',
  'Kampala',
  'Wakiso',
  'Mukono',
  'Jinja',
  'Gulu',
  'Mbarara',
  'Arua',
  'Fort Portal',
  'Mbale',
];

export default function HomePage() {
  const [selectedSpec, setSelectedSpec] = useState('All');
  const [selectedDistrict, setSelectedDistrict] = useState('All Districts');

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">
      {/* ─── Dribbble-Inspired Full-Bleed Hero Section ─── */}
      <section className="relative min-h-[90vh] flex items-end pb-12 sm:pb-16 lg:pb-20 overflow-hidden">
        {/* Full-Bleed Nature Photography Background */}
        <img
          src={getAssetPath('/hero.png')}
          alt="Ugandan natural landscape background"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Dual Vignette Overlay for Crisp Typography Readability (Light Mode Green Blend, Dark Mode Sleek Obsidian Neutral) */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#3eae58]/95 via-[#3eae58]/75 to-[#3eae58]/35 dark:from-neutral-950/95 dark:via-neutral-950/80 dark:to-neutral-950/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-[#3eae58]/60 to-[#3eae58]/30 dark:via-neutral-950/60 dark:to-neutral-950/30" />

        {/* Hero Main Grid Container */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-end gap-10 lg:grid-cols-12">
            
            {/* Left-Side Massive Typography & Description (7 cols) */}
            <div className="space-y-6 lg:col-span-7">
              {/* Pill Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold text-white backdrop-blur">
                <span className="h-2 w-2 rounded-full bg-brand-green animate-pulse" />
                Uganda Association for Impact Assessment
              </div>

              {/* Massive Dribbble-Style Headline */}
              <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Advancing
                <br />
                <span className="text-white">Uganda&rsquo;s Impact</span>
                <br />
                Assessment
              </h1>

              {/* Description Paragraph */}
              <p className="max-w-xl text-base leading-7 text-white/90">
                The national professional body guiding, advancing, and regulating environmental impact assessment and audit practice across Uganda.
              </p>

              {/* Rating / Stat Badge */}
              <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-white pt-2">
                <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 backdrop-blur">
                  <span className="text-amber-400 text-sm">★ 4.9</span>
                  <span>500+ Registered Members</span>
                </div>
                <span className="text-white/80">from 240+ NEMA Lead Experts</span>
              </div>
            </div>

            {/* Right-Side Floating Glassmorphic Search / Application Card (5 cols) */}
            <div className="lg:col-span-5 flex justify-end">
              <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/20 bg-neutral-950/85 p-6 shadow-2xl backdrop-blur-xl text-white">
                <div className="flex items-center justify-between border-b border-white/15 pb-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">Interactive Portal</span>
                    <h2 className="text-lg font-bold text-white">Find Certified Practitioner</h2>
                  </div>
                  <span className="rounded-full bg-brand-green px-3 py-1 text-[10px] font-bold text-white">
                    NEMA Live
                  </span>
                </div>

                <div className="mt-5 space-y-4 text-xs">
                  {/* Specialization Filter */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Specialization Type
                    </label>
                    <select
                      value={selectedSpec}
                      onChange={(e) => setSelectedSpec(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-white/10 p-3 text-xs text-white outline-none focus:border-brand-blue backdrop-blur"
                    >
                      <option value="All" className="bg-slate-900 text-white">All Specializations (EIA &amp; EA)</option>
                      <option value="EIA" className="bg-slate-900 text-white">EIA (Environmental Impact Assessment)</option>
                      <option value="EA" className="bg-slate-900 text-white">EA (Environmental Audit)</option>
                    </select>
                  </div>

                  {/* District Filter */}
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-300 mb-1.5">
                      Primary District / Location
                    </label>
                    <select
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                      className="w-full rounded-xl border border-white/20 bg-white/10 p-3 text-xs text-white outline-none focus:border-brand-blue backdrop-blur"
                    >
                      {ugandaDistricts.map((d) => (
                        <option key={d} value={d} className="bg-slate-900 text-white">{d}</option>
                      ))}
                    </select>
                  </div>

                  {/* Actions */}
                  <div className="pt-3 space-y-2.5">
                    <Link
                      href="/members"
                      className="flex w-full items-center justify-center rounded-full bg-brand-green py-3.5 text-xs font-extrabold text-white shadow-md transition hover:scale-[1.02] hover:bg-brand-green/90"
                    >
                      Search Practitioner Register →
                    </Link>

                    <Link
                      href="/application"
                      className="flex w-full items-center justify-center rounded-full border border-white/20 bg-white/10 py-3 text-xs font-bold text-white transition hover:bg-white/20 backdrop-blur"
                    >
                      Apply for Membership
                    </Link>
                  </div>
                </div>

                <div className="mt-5 border-t border-white/15 pt-3 text-[11px] text-white/70 flex items-center justify-between">
                  <span>Verified 2025 Database</span>
                  <Link href="/application-guide" className="font-bold text-emerald-400 hover:underline">
                    Guide &amp; Rules →
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ─── Metrics Banner Section ─── */}
      <section
        className="bg-brand-green dark:bg-slate-900 py-14 text-white shadow-inner"
        style={{ backgroundColor: '#3eae58', color: '#ffffff' }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-extrabold uppercase tracking-[0.35em]" style={{ color: '#d1fae5' }}>
                National Reach &amp; Impact
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl" style={{ color: '#ffffff' }}>
                Advancing standards, ethical practice, and environmental governance.
              </h2>
            </div>
            <p className="max-w-xl text-sm font-medium leading-6" style={{ color: '#ffffff' }}>
              Connecting lead experts, associate assessors, and regulators across all regions of Uganda.
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-white/30 p-6 shadow-md backdrop-blur transition-all"
                style={{ backgroundColor: 'rgba(0, 0, 0, 0.15)', color: '#ffffff' }}
              >
                <p className="text-[11px] font-extrabold uppercase tracking-wider" style={{ color: '#d1fae5' }}>
                  Registration Metric
                </p>
                <p className="mt-2 text-4xl font-black" style={{ color: '#ffffff' }}>
                  {metric.value}
                </p>
                <p className="mt-2 text-xs font-bold" style={{ color: '#ffffff' }}>
                  {metric.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Trending Issues & Quick Links ─── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div>
            <span className="rounded-full bg-brand-green/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green dark:bg-brand-green/30 dark:text-white">
              Directorate Insights
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground">
              Trending Environmental &amp; Policy Issues
            </h2>

            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {updates.map((item) => (
                <article key={item.title} className="rounded-xl border border-border bg-surface p-6 shadow-sm transition hover:shadow-md">
                  <span className="rounded-full bg-brand-blue/20 px-3 py-1 text-[11px] font-bold text-brand-blue">
                    {item.tag}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-foreground hover:text-brand-green transition">
                    <Link href={item.href}>{item.title}</Link>
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-400">{item.description}</p>
                </article>
              ))}
            </div>
          </div>

          <aside className="rounded-xl border border-border bg-surface-secondary p-6 shadow-sm h-fit">
            <h3 className="text-base font-bold text-foreground">Quick Access Portal</h3>
            <ul className="mt-4 space-y-2 text-xs">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="block rounded-lg bg-surface p-3 font-semibold text-foreground transition hover:bg-brand-green hover:text-white"
                  >
                    {link.label} →
                  </Link>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      {/* ─── Office Contact ─── */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-xl border border-border bg-surface p-8 shadow-sm">
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-green">Secretariat Office</p>
              <h2 className="mt-2 text-2xl font-bold text-foreground">Visit or Contact the Office</h2>
              <div className="mt-4 rounded-xl bg-surface-secondary p-5 text-xs leading-6 text-foreground space-y-2">
                <p className="font-bold">Uganda Association for Impact Assessment</p>
                <p>Uganda House, 5th Floor - Room 5.4, Plot 8-10 Kampala</p>
                <p>Telephone: 031 2106678</p>
              </div>
            </div>

            <div
              className="rounded-xl p-6 text-white shadow-md flex flex-col justify-between"
              style={{ backgroundColor: '#3eae58', color: '#ffffff' }}
            >
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.3em]" style={{ color: '#d1fae5' }}>
                  Membership Assistance
                </p>
                <h3 className="mt-2 text-xl font-extrabold" style={{ color: '#ffffff' }}>
                  Need help with your application?
                </h3>
                <p className="mt-2 text-xs leading-6 font-semibold" style={{ color: '#ffffff' }}>
                  Our team is available Monday through Friday during business hours to assist prospective and current members.
                </p>
              </div>
              <div className="mt-6">
                <a
                  href="tel:0312106678"
                  className="inline-flex rounded-full bg-white px-6 py-2.5 text-xs font-extrabold shadow-md transition hover:scale-105"
                  style={{ backgroundColor: '#ffffff', color: '#3eae58' }}
                >
                  Call Support: 031 2106678
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
