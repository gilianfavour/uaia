"use client";

import Link from "next/link";
import { useState } from "react";
import { getAssetPath } from "@/lib/basePath";

type EventCategory = "Training" | "Campaign" | "Outreach" | "Meeting";

interface UpcomingEvent {
  title: string;
  schedule: string;
  hours: string;
  instructor: string;
  description: string;
  category: EventCategory;
}

interface PastEvent {
  title: string;
  date: string;
  summary: string;
  image: string;
  category: EventCategory;
}

const upcomingEvents: UpcomingEvent[] = [
  {
    title: "Advanced Environmental Impact Assessment — Field Methods & Reporting",
    schedule: "14 – 18 April 2025",
    hours: "40 Hours (5 Days)",
    instructor: "Prof. Henry Mugisha",
    description:
      "An intensive field-based training covering advanced EIA methodologies, stakeholder engagement frameworks, and report-writing standards aligned with NEMA guidelines.",
    category: "Training",
  },
  {
    title: "Cumulative Impact Assessment — Theory & Applied Case Studies",
    schedule: "12 – 14 May 2025",
    hours: "24 Hours (3 Days)",
    instructor: "Dr. Grace Adong",
    description:
      "Designed for certified practitioners, this training addresses cumulative impact modelling, cross-project boundary analysis, and integration of climate resilience indicators into CIA frameworks.",
    category: "Training",
  },
  {
    title: "Biodiversity Net Gain for Impact Assessors",
    schedule: "9 – 11 June 2025",
    hours: "24 Hours (3 Days)",
    instructor: "Eng. Paul Kawesi",
    description:
      "A specialist training on biodiversity metrics, habitat equivalency analysis, and the application of the mitigation hierarchy in Ugandan development contexts.",
    category: "Training",
  },
  {
    title: "Socio-Economic Impact Assessment — Community Engagement Best Practice",
    schedule: "7 – 9 July 2025",
    hours: "24 Hours (3 Days)",
    instructor: "Dr. Sarah Namutebi",
    description:
      "Focused on participatory methods, displacement and resettlement frameworks, and the production of robust socio-economic baselines for mixed-use development projects.",
    category: "Training",
  },
  {
    title: "Wetland Conservation Campaign — Lake Victoria Basin",
    schedule: "April – June 2025",
    hours: "Ongoing",
    instructor: "Secretariat",
    description:
      "A multi-stakeholder campaign raising awareness on wetland conservation, sustainable land use, and community-led restoration efforts across the Lake Victoria catchment area.",
    category: "Campaign",
  },
  {
    title: "Q2 2025 Regional Outreach — Northern Uganda",
    schedule: "19 – 23 May 2025",
    hours: "5 Days",
    instructor: "Outreach Team",
    description:
      "Field outreach to engage with practitioners, local authorities, and community leaders in Gulu, Lira, and Kitgum districts on EIA compliance and best practices.",
    category: "Outreach",
  },
  {
    title: "Annual General Meeting 2025",
    schedule: "15 August 2025",
    hours: "Full Day",
    instructor: "Board of Directors",
    description:
      "The association's annual general meeting to review the year's performance, elect board members, and set strategic priorities for the coming term.",
    category: "Meeting",
  },
];

const pastEvents: PastEvent[] = [
  {
    title: "Annual Practitioners Forum 2024",
    date: "November 2024",
    summary:
      "Over 200 certified practitioners gathered in Kampala for the annual forum, featuring keynote sessions on digital EIA tools and cross-border certification pathways.",
    image: "/event_training.png",
    category: "Meeting",
  },
  {
    title: "Wetland Assessment Training — Field Cohort IV",
    date: "September 2024",
    summary:
      "A two-week field training in the Albertine Rift focused on wetland delineation, hydrological assessment, and community-based monitoring protocols.",
    image: "/article_field.png",
    category: "Training",
  },
  {
    title: "EIA Report Writing Workshop Training",
    date: "July 2024",
    summary:
      "An intensive training workshop for associate experts covering technical writing standards, spatial data presentation, and reviewer expectation management.",
    image: "/event_training.png",
    category: "Training",
  },
  {
    title: "Regional Symposium — Transboundary Environmental Governance",
    date: "May 2024",
    summary:
      "A three-day symposium hosted jointly with Kenyan and Tanzanian assessment bodies, focusing on harmonised review standards for shared ecosystems.",
    image: "/article_field.png",
    category: "Meeting",
  },
];

const categoryFilter = ["All", "Training", "Campaign", "Outreach", "Meeting"] as const;

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredUpcoming = upcomingEvents.filter(
    (e) => activeCategory === "All" || e.category === activeCategory
  );

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ─── Modern Hero Header ─── */}
      <section className="relative overflow-hidden bg-gradient-to-r from-brand-green via-brand-green to-brand-green/90 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:border-b dark:border-slate-800 px-6 py-14 text-white sm:px-8 lg:px-10 lg:py-16">
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 -translate-y-12 translate-x-12 rounded-full bg-brand-blue/20 blur-3xl" />
        <div className="mx-auto max-w-4xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-white/90 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-brand-blue animate-pulse" />
            Accredited CPD Trainings &bull; 2025 Calendar
          </div>
          <h1 className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
            Events &amp; Practitioner Trainings
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90">
            Continuing professional development (CPD) trainings, environmental campaigns, regional field outreaches, and annual symposia.
          </p>
        </div>
      </section>

      {/* ---- Upcoming Events ---- */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="rounded-full bg-brand-green/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green dark:bg-brand-green/30 dark:text-white">
              Accredited Programs
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Upcoming Events &amp; Trainings
            </h2>
          </div>
          <p className="max-w-md text-xs leading-6 text-slate-500">
            All trainings are eligible for continuing professional development (CPD) credits.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categoryFilter.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                activeCategory === cat
                  ? "bg-brand-green text-white shadow-md"
                  : "border border-border bg-surface text-foreground hover:border-brand-green"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Upcoming Events Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {filteredUpcoming.map((event) => (
            <article
              key={event.title}
              className="group rounded-xl border border-border bg-surface p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-brand-blue/30 px-3 py-1 text-[11px] font-extrabold text-slate-900">
                  {event.category}
                </span>
                <span className="text-xs font-bold text-brand-green">{event.schedule}</span>
              </div>

              <h3 className="mt-3 text-lg font-bold text-foreground transition-colors group-hover:text-brand-green">
                {event.title}
              </h3>

              <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                <span className="font-semibold">Duration: {event.hours}</span>
                <span>&middot;</span>
                <span>Led by <strong className="text-foreground">{event.instructor}</strong></span>
              </div>

              <p className="mt-3 text-xs leading-6 text-slate-600 dark:text-slate-400 line-clamp-3">
                {event.description}
              </p>

              <div className="mt-5 border-t border-border pt-4 text-right">
                <Link
                  href="/application"
                  className="inline-flex rounded-full bg-brand-green px-5 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-brand-green/90"
                >
                  {event.category === "Training" ? "Book Training Seat →" : "Register Event →"}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---- Past Activity Archive with Real Photos ---- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <span className="rounded-full bg-brand-blue/30 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-slate-900">
            Activity Record
          </span>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Past Activity Photo Archive
          </h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pastEvents.map((event) => (
            <article
              key={event.title}
              className="group overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition hover:shadow-md"
            >
              <div className="aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={getAssetPath(event.image)}
                  alt={event.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-4">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-bold text-brand-green">{event.date}</span>
                  <span className="rounded-full bg-brand-blue/30 px-2 py-0.5 font-bold text-slate-900">{event.category}</span>
                </div>
                <h3 className="mt-2 text-sm font-bold text-foreground line-clamp-2">{event.title}</h3>
                <p className="mt-1 text-xs text-slate-500 line-clamp-2">{event.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
