import Link from "next/link";

interface Course {
  title: string;
  schedule: string;
  hours: string;
  instructor: string;
  description: string;
}

interface PastEvent {
  title: string;
  date: string;
  summary: string;
  imageLabel: string;
}

const upcomingCourses: Course[] = [
  {
    title: "Advanced Environmental Impact Assessment — Field Methods & Reporting",
    schedule: "14 &ndash; 18 April 2025",
    hours: "40 Hours (5 Days)",
    instructor: "Prof. Henry Mugisha",
    description:
      "A intensive field-based course covering advanced EIA methodologies, stakeholder engagement frameworks, and report-writing standards aligned with NEMA guidelines.",
  },
  {
    title: "Cumulative Impact Assessment — Theory & Applied Case Studies",
    schedule: "12 &ndash; 14 May 2025",
    hours: "24 Hours (3 Days)",
    instructor: "Dr. Grace Adong",
    description:
      "Designed for certified practitioners, this course addresses cumulative impact modelling, cross-project boundary analysis, and integration of climate resilience indicators into CIA frameworks.",
  },
  {
    title: "Biodiversity Net Gain for Impact Assessors",
    schedule: "9 &ndash; 11 June 2025",
    hours: "24 Hours (3 Days)",
    instructor: "Eng. Paul Kawesi",
    description:
      "A specialist course on biodiversity metrics, habitat equivalency analysis, and the application of the mitigation hierarchy in Ugandan development contexts.",
  },
  {
    title: "Socio-Economic Impact Assessment — Community Engagement Best Practice",
    schedule: "7 &ndash; 9 July 2025",
    hours: "24 Hours (3 Days)",
    instructor: "Dr. Sarah Namutebi",
    description:
      "Focused on participatory methods, displacement and resettlement frameworks, and the production of robust socio-economic baselines for mixed-use development projects.",
  },
];

const pastEvents: PastEvent[] = [
  {
    title: "Annual Practitioners Forum 2024",
    date: "November 2024",
    summary:
      "Over 200 certified practitioners gathered in Kampala for the annual forum, featuring keynote sessions on digital EIA tools and cross-border certification pathways.",
    imageLabel: "Forum",
  },
  {
    title: "Wetland Assessment Training — Field Cohort IV",
    date: "September 2024",
    summary:
      "A two-week field training in the Albertine Rift focused on wetland delineation, hydrological assessment, and community-based monitoring protocols.",
    imageLabel: "Training",
  },
  {
    title: "EIA Report Writing Workshop",
    date: "July 2024",
    summary:
      "An intensive workshop for associate experts covering technical writing standards, spatial data presentation, and reviewer expectation management.",
    imageLabel: "Workshop",
  },
  {
    title: "Regional Symposium — Transboundary Environmental Governance",
    date: "May 2024",
    summary:
      "A three-day symposium hosted jointly with Kenyan and Tanzanian assessment bodies, focusing on harmonised review standards for shared ecosystems.",
    imageLabel: "Symposium",
  },
  {
    title: "Baseline Data Collection — Advanced GIS Applications",
    date: "March 2024",
    summary:
      "Hands-on training in remote sensing, drone-based survey techniques, and GIS integration for baseline environmental data collection in data-sparse regions.",
    imageLabel: "Training",
  },
  {
    title: "Cumulative Effects Assessment — Pilot Cohort",
    date: "January 2024",
    summary:
      "The association&rsquo;s first pilot cohort on cumulative effects assessment, producing framework recommendations now adopted in the national guidelines revision.",
    imageLabel: "Pilot",
  },
];

export default function EventsPage() {
  return (
    <main className="min-h-screen bg-[#f8f9f6] text-slate-700">
      {/* ─── Header ─── */}
      <section className="bg-emerald-950 px-8 py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
            Uganda Association for Impact Assessment
          </p>
          <h1 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Events &amp; Trainings
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-emerald-100/80">
            Professional development courses, practitioner gatherings, and a
            record of past activities advancing impact assessment practice across Uganda.
          </p>
        </div>
      </section>

      {/* ─── Upcoming Courses ─── */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8 lg:pt-24">
        <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-800">
              Professional Development
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
              Upcoming Courses
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-slate-600">
            All courses are accredited by the association and eligible for continuing
            professional development (CPD) credits.
          </p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {upcomingCourses.map((course) => (
            <article
              key={course.title}
              className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md sm:p-8"
            >
              <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex-1">
                  <h3 className="text-xl font-bold leading-snug tracking-tight text-emerald-950 group-hover:text-emerald-800 transition-colors">
                    {course.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-lg bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-900">
                      {course.schedule}
                    </span>
                    <span className="rounded-lg bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-900">
                      {course.hours}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-slate-600">
                    {course.description}
                  </p>

                  <p className="mt-4 text-xs font-semibold text-slate-500">
                    Led by <span className="text-emerald-800">{course.instructor}</span>
                  </p>
                </div>

                <Link
                  href="#"
                  className="inline-flex shrink-0 items-center justify-center rounded-xl bg-amber-400 px-6 py-3 text-sm font-bold text-emerald-950 shadow-md shadow-amber-400/20 transition-all duration-200 hover:bg-amber-500 hover:shadow-lg active:scale-[0.97]"
                >
                  Book Seat
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── Past Activity Archive ─── */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-800">
            Activity Record
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
            Past Activity Archive
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600">
            Photo galleries and summaries from recent practitioner trainings,
            symposia, and professional gatherings.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pastEvents.map((event) => (
            <article
              key={event.title}
              className="group rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              {/* Photo Placeholder */}
              <div className="flex aspect-[16/9] items-center justify-center rounded-t-2xl bg-emerald-950">
                <div className="flex flex-col items-center gap-2 text-center">
                  <svg
                    className="h-8 w-8 text-emerald-400/60"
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
                  <span className="text-[0.65rem] font-semibold uppercase tracking-[0.3em] text-emerald-400/60">
                    {event.imageLabel}
                  </span>
                </div>
              </div>

              <div className="p-5">
                <span className="rounded-lg bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-900">
                  {event.date}
                </span>
                <h3 className="mt-3 text-base font-bold leading-snug tracking-tight text-emerald-950 group-hover:text-emerald-800 transition-colors">
                  {event.title}
                </h3>
                <p className="mt-2 text-sm leading-7 text-slate-600 line-clamp-3">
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
