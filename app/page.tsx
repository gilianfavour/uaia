"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const metrics = [
  { label: "Registered Members", value: "800+" },
  { label: "Certified Practitioners", value: "240" },
  { label: "Active Leaders", value: "36" },
];

const updates = [
  {
    title: "Environmental review standards in focus",
    description: "Directors are shaping clearer, faster frameworks for practical and accountable assessment work.",
    tag: "Field Review",
  },
  {
    title: "Community-led monitoring continues to expand",
    description: "New guidance is strengthening local stewardship, transparency, and more trusted field partnerships.",
    tag: "Community",
  },
  {
    title: "Regional collaboration deepens across Uganda",
    description: "Upcoming forums are widening professional exchange and reinforcing credible practice nationwide.",
    tag: "Regional",
  },
];

const quickLinks = [
  { label: "Membership Application", href: "/application" },
  { label: "Renew Portal", href: "/member" },
  { label: "Leadership", href: "/leadership" },
  { label: "Events", href: "/events" },
];

const heroSlides = [
  {
    label: "Field Assessment",
    gradient: "from-emerald-950 via-emerald-900 to-slate-900",
    pattern:
      "radial-gradient(circle at 25% 30%, rgba(5,150,105,0.3) 0%, transparent 50%), radial-gradient(circle at 70% 60%, rgba(247,201,72,0.15) 0%, transparent 40%), radial-gradient(circle at 45% 80%, rgba(6,95,70,0.4) 0%, transparent 45%)",
  },
  {
    label: "Community Engagement",
    gradient: "from-slate-900 via-emerald-950 to-emerald-900",
    pattern:
      "radial-gradient(circle at 75% 25%, rgba(247,201,72,0.2) 0%, transparent 45%), radial-gradient(circle at 30% 70%, rgba(5,150,105,0.35) 0%, transparent 50%), radial-gradient(circle at 60% 45%, rgba(6,95,70,0.3) 0%, transparent 40%)",
  },
  {
    label: "Policy Review",
    gradient: "from-emerald-950 via-slate-900 to-emerald-900",
    pattern:
      "radial-gradient(circle at 40% 20%, rgba(6,95,70,0.4) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(247,201,72,0.15) 0%, transparent 40%), radial-gradient(circle at 15% 65%, rgba(5,150,105,0.25) 0%, transparent 45%)",
  },
];

export default function HomePage() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="min-h-screen bg-[#f8f9f6] text-slate-700">
      {/* ─── Hero Carousel ─── */}
      <section className="relative flex min-h-[90vh] items-center overflow-hidden">
        {/* Background slides */}
        {heroSlides.map((slide, index) => (
          <div
            key={slide.label}
            className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} transition-opacity duration-1000 ease-in-out ${
              index === activeSlide ? "opacity-100" : "opacity-0"
            }`}
            style={{ backgroundImage: slide.pattern }}
          />
        ))}

        {/* Geometric overlays */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full border border-emerald-700/20 blur-sm" />
          <div className="absolute -bottom-16 -right-16 h-96 w-96 rounded-full border border-amber-400/10 blur-sm" />
          <div className="absolute left-1/3 top-1/4 h-0.5 w-32 rotate-45 bg-emerald-600/20" />
          <div className="absolute bottom-1/3 right-1/4 h-0.5 w-24 -rotate-12 bg-amber-400/20" />
        </div>

        {/* Gradient fade at bottom */}
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-emerald-950 to-transparent" />

        {/* Carousel content card — sits on top of images */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-3xl motion-reveal rounded-[2rem] border border-emerald-800/30 bg-emerald-950/90 p-8 shadow-[0_30px_100px_rgba(4,34,24,0.3)] backdrop-blur-lg sm:p-10 lg:p-12">
            <div className="inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-emerald-200">
              <span className="flex h-2 w-2 rounded-full bg-amber-400" />
              {heroSlides[activeSlide].label}
            </div>

            <h1 className="mt-8 text-5xl font-black leading-[0.95] tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
              Uganda Association
              <br />
              <span className="text-amber-400">for Impact Assessment</span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-emerald-100/90">
              A bold environmental platform built to lead, guide, and inspire
              professional impact assessment practice across Uganda.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/application-guide"
                className="rounded-xl bg-amber-400 px-8 py-4 font-extrabold text-emerald-950 shadow-lg shadow-amber-400/30 transition-all duration-200 hover:scale-105 hover:bg-amber-500"
              >
                Apply for Membership
              </Link>
              <Link
                href="/member"
                className="rounded-xl border border-white/30 px-8 py-4 font-semibold text-white transition-colors duration-200 hover:bg-white/10"
              >
                Renew Portal
              </Link>
            </div>

            {/* Carousel dots */}
            <div className="mt-10 flex items-center gap-3">
              {heroSlides.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setActiveSlide(index)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === activeSlide ? "w-8 bg-amber-400" : "w-2 bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full py-16 sm:py-20 lg:py-24">
        <div className="w-full bg-emerald-950 py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
                  Live Environmental Status
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  A deep green canvas for the association’s momentum and reach.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-8 text-emerald-100/80">
                The network continues to grow through stronger standards, stronger leadership, and stronger public confidence.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="motion-reveal-delay-2 motion-hover rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-8 transition-all duration-300 hover:border-amber-400/30 hover:bg-white/[0.06]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">Status</p>
                  <p className="mt-4 text-4xl font-black tracking-tight text-amber-400">{metric.value}</p>
                  <p className="mt-3 text-sm leading-6 text-emerald-50/80">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl py-16 sm:py-20 lg:py-24">
        <div className="rounded-[2rem] border border-emerald-900/10 bg-white p-8 shadow-[0_20px_80px_rgba(15,23,42,0.04)] sm:p-10 lg:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-800">
                Trending Environmental Issues
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl">
                Director-led insight, shaped for clarity and public confidence.
              </h2>
            </div>

            <div className="w-full max-w-sm rounded-[1.25rem] border border-emerald-100 bg-emerald-50/70 p-6">
              <h3 className="text-lg font-semibold text-emerald-950">Quick Links</h3>
              <ul className="mt-4 space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-white hover:text-emerald-900">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr_0.85fr]">
            <article className="motion-reveal motion-hover rounded-[1.4rem] border-l-4 border-emerald-800 bg-slate-50 p-8 shadow-sm">
              <span className="inline-flex rounded-full bg-amber-400 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-emerald-950">
                {updates[0].tag}
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-emerald-950">
                {updates[0].title}
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-8 text-slate-600">
                {updates[0].description}
              </p>
            </article>

            {updates.slice(1).map((item) => (
              <article key={item.title} className="motion-reveal-delay-2 motion-hover rounded-[1.25rem] border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <span className="inline-flex rounded-full bg-amber-400 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-emerald-950">
                  {item.tag}
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-emerald-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl py-16 sm:py-20 lg:py-24">
        <div className="rounded-[2rem] border border-emerald-900/10 bg-slate-50 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.04)] sm:p-10 lg:p-12">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="motion-reveal motion-hover rounded-[1.4rem] border border-emerald-900/10 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-800">
                Office Contact
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl">
                Visit our official office for guidance, support, and member services.
              </h2>
              <div className="mt-6 rounded-[1.2rem] border border-slate-200 bg-emerald-50/70 p-6">
                <p className="text-base leading-8 text-slate-700">
                  Uganda House, 5th Floor - Room 5.4, Plot 8-10 Kampala
                </p>
                <p className="mt-3 text-base leading-8 text-slate-700">
                  3rd Floor, Office No: 34, Kampala
                </p>
              </div>
            </div>

            <div className="motion-reveal-delay-1 motion-hover rounded-[1.4rem] border border-amber-400/30 bg-emerald-950 p-8 text-white shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
                Direct Call
              </p>
              <a
                href="tel:0312106678"
                className="mt-5 inline-flex rounded-full border border-amber-400/30 bg-amber-400 px-5 py-3 text-lg font-extrabold text-emerald-950"
              >
                Phone: 031 2106678
              </a>
              <p className="mt-6 text-base leading-8 text-emerald-50/80">
                Reach out for formal guidance, office support, or member coordination across the professional network.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
