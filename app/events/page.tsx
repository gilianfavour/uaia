"use client";

import Link from "next/link";
import { useState } from "react";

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
  imageLabel: string;
  category: EventCategory;
}

const upcomingEvents: UpcomingEvent[] = [
  {
    title: "Advanced Environmental Impact Assessment \u2014 Field Methods & Reporting",
    schedule: "14 \u2013 18 April 2025",
    hours: "40 Hours (5 Days)",
    instructor: "Prof. Henry Mugisha",
    description:
      "A intensive field-based training covering advanced EIA methodologies, stakeholder engagement frameworks, and report-writing standards aligned with NEMA guidelines.",
    category: "Training",
  },
  {
    title: "Cumulative Impact Assessment \u2014 Theory & Applied Case Studies",
    schedule: "12 \u2013 14 May 2025",
    hours: "24 Hours (3 Days)",
    instructor: "Dr. Grace Adong",
    description:
      "Designed for certified practitioners, this course addresses cumulative impact modelling, cross-project boundary analysis, and integration of climate resilience indicators into CIA frameworks.",
    category: "Training",
  },
  {
    title: "Biodiversity Net Gain for Impact Assessors",
    schedule: "9 \u2013 11 June 2025",
    hours: "24 Hours (3 Days)",
    instructor: "Eng. Paul Kawesi",
    description:
      "A specialist course on biodiversity metrics, habitat equivalency analysis, and the application of the mitigation hierarchy in Ugandan development contexts.",
    category: "Training",
  },
  {
    title: "Socio-Economic Impact Assessment \u2014 Community Engagement Best Practice",
    schedule: "7 \u2013 9 July 2025",
    hours: "24 Hours (3 Days)",
    instructor: "Dr. Sarah Namutebi",
    description:
      "Focused on participatory methods, displacement and resettlement frameworks, and the production of robust socio-economic baselines for mixed-use development projects.",
    category: "Training",
  },
  {
    title: "Wetland Conservation Campaign \u2014 Lake Victoria Basin",
    schedule: "April \u2013 June 2025",
    hours: "Ongoing",
    instructor: "Secretariat",
    description:
      "A multi-stakeholder campaign raising awareness on wetland conservation, sustainable land use, and community-led restoration efforts across the Lake Victoria catchment area.",
    category: "Campaign",
  },
  {
    title: "Q2 2025 Regional Outreach \u2014 Northern Uganda",
    schedule: "19 \u2013 23 May 2025",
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
      "The association&rsquo;s annual general meeting to review the year&rsquo;s performance, elect board members, and set strategic priorities for the coming term.",
    category: "Meeting",
  },
];

const pastEvents: PastEvent[] = [
  {
    title: "Annual Practitioners Forum 2024",
    date: "November 2024",
    summary:
      "Over 200 certified practitioners gathered in Kampala for the annual forum, featuring keynote sessions on digital EIA tools and cross-border certification pathways.",
    imageLabel: "Forum",
    category: "Meeting",
  },
  {
    title: "Wetland Assessment Training \u2014 Field Cohort IV",
    date: "September 2024",
    summary:
      "A two-week field training in the Albertine Rift focused on wetland delineation, hydrological assessment, and community-based monitoring protocols.",
    imageLabel: "Training",
    category: "Training",
  },
  {
    title: "EIA Report Writing Workshop",
    date: "July 2024",
    summary:
      "An intensive workshop for associate experts covering technical writing standards, spatial data presentation, and reviewer expectation management.",
    imageLabel: "Workshop",
    category: "Training",
  },
  {
    title: "Regional Symposium \u2014 Transboundary Environmental Governance",
    date: "May 2024",
    summary:
      "A three-day symposium hosted jointly with Kenyan and Tanzanian assessment bodies, focusing on harmonised review standards for shared ecosystems.",
    imageLabel: "Symposium",
    category: "Meeting",
  },
  {
    title: "Baseline Data Collection \u2014 Advanced GIS Applications",
    date: "March 2024",
    summary:
      "Hands-on training in remote sensing, drone-based survey techniques, and GIS integration for baseline environmental data collection in data-sparse regions.",
    imageLabel: "Training",
    category: "Training",
  },
  {
    title: "Cumulative Effects Assessment \u2014 Pilot Cohort",
    date: "January 2024",
    summary:
      "The association&rsquo;s first pilot cohort on cumulative effects assessment, producing framework recommendations now adopted in the national guidelines revision.",
    imageLabel: "Pilot",
    category: "Training",
  },
  {
    title: "Community Outreach \u2014 Albertine Region",
    date: "October 2024",
    summary:
      "An outreach programme engaging local communities on environmental assessment awareness, conservation practices, and livelihood adaptation strategies.",
    imageLabel: "Outreach",
    category: "Outreach",
  },
];

const categoryFilter = ["All", "Training", "Campaign", "Outreach", "Meeting"] as const;

const categoryBadge: Record<EventCategory, string> = {
  Training: "bg-brand-blue text-slate-900",
  Campaign: "bg-brand-blue text-slate-900",
  Outreach: "bg-brand-blue text-slate-900",
  Meeting: "bg-brand-blue text-slate-900",
};

export default function EventsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const filteredUpcoming = upcomingEvents.filter(
    (e) => activeCategory === "All" || e.category === activeCategory
  );

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ---- Header ---- */}
      <section className="bg-brand-green px-6 py-16 text-white sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/80">
            Uganda Association for Impact Assessment
          </p>
          <h1 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Events &amp; Activities
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/80">
            Professional development trainings, campaigns, outreaches, and meetings
            advancing impact assessment practice across Uganda.
          </p>
        </div>
      </section>

      {/* ---- Upcoming Events ---- */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-20">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-green">
              Professional Development
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Upcoming Events
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-600 dark:text-slate-400">
            All activities are accredited by the association and eligible for continuing
            professional development (CPD) credits where applicable.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="mb-8 flex flex-wrap gap-2">
          {categoryFilter.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                activeCategory === cat
                  ? "border-brand-green bg-brand-green text-white shadow-sm"
                  : "border-border bg-surface text-foreground hover:border-brand-blue"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Events Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {filteredUpcoming.map((event) => (
            <article
              key={event.title}
              className="group rounded-xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-8"
            >
              <div className="flex items-start gap-3">
                <span className={`rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.2em] ${categoryBadge[event.category]}`}>
                  {event.category}
                </span>
              </div>
              <div className="mt-4 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-brand-green">
                    {event.title}
                  </h3>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <span className="rounded-lg bg-brand-blue/30 px-3 py-1 text-sm font-medium text-slate-900 ">
                      {event.schedule}
                    </span>
                    <span className="rounded-lg bg-brand-blue/30 px-3 py-1 text-sm font-medium text-slate-900 ">
                      {event.hours}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
                    {event.description}
                  </p>

                  <p className="mt-4 text-xs font-semibold text-slate-500">
                    Led by <span className="text-brand-green dark:text-brand-blue">{event.instructor}</span>
                  </p>
                </div>

                <Link
                  href="#"
                  className="inline-flex shrink-0 items-center justify-center rounded-xl bg-brand-green px-5 py-3 text-sm font-bold text-white shadow-md shadow-brand-green/20 transition-all duration-200 hover:bg-brand-green/90 hover:shadow-lg active:scale-[0.97]"
                >
                  {event.category === "Training" ? "Book Seat" : "Register"}
                </Link>
              </div>
            </article>
          ))}
          {filteredUpcoming.length === 0 && (
            <p className="col-span-2 py-8 text-center text-slate-500">No upcoming events in this category.</p>
          )}
        </div>
      </section>

      {/* ---- Past Activity Archive ---- */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-green">
            Activity Record
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Past Activity Archive
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600 dark:text-slate-400">
            Photo galleries and summaries from recent practitioner trainings,
            symposia, campaigns, and professional gatherings.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pastEvents.map((event) => (
            <article
              key={event.title}
              className="group rounded-xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              {/* Photo Placeholder */}
              <div className="flex aspect-[16/9] items-center justify-center rounded-t-xl bg-brand-green">
                <div className="flex flex-col items-center gap-2 text-center">
                  <svg
                    className="h-8 w-8 text-white/50"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-white/50">
                    {event.imageLabel}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2">
                  <span className="rounded-lg bg-brand-blue/30 px-3 py-1 text-xs font-medium text-slate-900 ">
                    {event.date}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-[0.6rem] font-semibold uppercase tracking-[0.2em] ${categoryBadge[event.category]}`}>
                    {event.category}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-brand-green">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400 line-clamp-3">
                  {event.summary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
