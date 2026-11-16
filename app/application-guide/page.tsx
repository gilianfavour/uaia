import Link from "next/link";

const generalRequirements = [
  "Must be a practicing professional in environmental impact assessment or a related field",
  "Minimum of a Bachelor's degree in Environmental Science, Natural Resources Management, or equivalent",
  "Demonstrated commitment to ethical assessment practice and professional integrity",
  "At least two (2) professional referees who can attest to competence and character",
  "Payment of the annual membership subscription fee",
  "Compliance with the association's code of conduct and continuing professional development requirements",
];

const teamLeaderRequirements = [
  "A minimum of a Master's degree in a relevant environmental field",
  "At least five (5) years of practical experience in environmental impact assessment in Uganda",
  "Registered with NEMA as a Lead Expert",
  "Proven track record of leading at least three (3) major EIA studies",
];

const teamMemberRequirements = [
  "A Bachelor's degree in a relevant discipline",
  "At least two (2) years of experience in environmental assessment",
  "Registration with NEMA as an Associate Expert or Expert",
  "Specialization in at least one core area (ecology, hydrology, socio-economics, etc.)",
];

export default function ApplicationGuidePage() {
  return (
    <main className="min-h-screen bg-background text-slate-700 dark:text-slate-300">
      {/* ─── Section A: Branded Header ─── */}
      <section className="bg-brand-green px-8 py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white">
            Uganda Association for Impact Assessment
          </p>
          <h1 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Membership Criteria &amp; Guidelines
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/80">
            Before beginning your digital application, review the qualifications and
            documentation required for membership. Ensure you meet the criteria for
            your desired practitioner level.
          </p>
        </div>
      </section>

      {/* ─── Section B: Dual-Column Criteria ─── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Column 1 — General Member Requirements */}
          <div className="rounded-2xl border border-border bg-surface-secondary p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green">
                <svg
                  className="h-5 w-5 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-brand-green">
                General Member Requirements
              </h2>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              All applicants must satisfy the following baseline criteria to be considered
              for membership with the Uganda Association for Impact Assessment.
            </p>
            <ul className="mt-6 space-y-4">
              {generalRequirements.map((requirement) => (
                <li key={requirement} className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand-green"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span className="text-sm leading-6 text-slate-700 dark:text-slate-300">{requirement}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2 — NEMA Certified Practitioner Requirements */}
          <div className="rounded-2xl border border-border bg-surface-secondary p-8 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green">
                <svg
                  className="h-5 w-5 text-white"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold tracking-tight text-brand-green">
                NEMA Certified Practitioner
              </h2>
            </div>
            <p className="mt-4 text-sm leading-7 text-slate-600">
              Practitioners seeking NEMA certification must meet additional role-specific
              requirements depending on their intended classification.
            </p>

            {/* Team Leader */}
            <div className="mt-6 rounded-xl border border-brand-green/15 bg-white dark:bg-surface p-5">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-green">
                Team Leader
              </h3>
              <ul className="mt-4 space-y-3">
                {teamLeaderRequirements.map((req) => (
                  <li key={req} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-green"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="text-sm leading-6 text-slate-700 dark:text-slate-300">{req}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Team Member */}
            <div className="mt-4 rounded-xl border border-brand-green/15 bg-white dark:bg-surface p-5">
              <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-green">
                Team Member
              </h3>
              <ul className="mt-4 space-y-3">
                {teamMemberRequirements.map((req) => (
                  <li key={req} className="flex items-start gap-3">
                    <svg
                      className="mt-0.5 h-5 w-5 shrink-0 text-brand-green"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                    <span className="text-sm leading-6 text-slate-700 dark:text-slate-300">{req}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Section C: Downloadable Template Widget ─── */}
      <section className="mx-auto max-w-7xl px-4 pb-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-brand-green/15 bg-brand-sky-light/40 p-6 sm:flex-row sm:items-center">
          <div className="max-w-xl">
            <h3 className="text-lg font-bold text-brand-green">
              Download Reference Template
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Get a printable checklist of all required documents and criteria to track
              your readiness before submitting your digital application.
            </p>
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-green px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-brand-green/90 hover:shadow-lg active:scale-[0.97]"
          >
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download Template
          </button>
        </div>
      </section>

      {/* ─── Section D: Ready to Apply? CTA ─── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="overflow-hidden rounded-xl border border-brand-green/10 bg-brand-green p-8 shadow-[0_30px_100px_rgba(15,23,42,0.12)] sm:p-12 lg:p-16">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white">
              Ready to Apply?
            </p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Begin your professional membership journey
            </h2>
            <p className="mt-4 text-base leading-8 text-white/80">
              If you meet the criteria outlined above, proceed to the digital application
              form. The process takes approximately 10 minutes and requires your academic
              documents, referee details, and payment information.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                href="/application"
                className="inline-block rounded-xl bg-brand-green px-8 py-4 font-extrabold text-white shadow-lg shadow-brand-green/40 transition-all duration-200 hover:scale-105 hover:bg-brand-green/90"
              >
                Start Your Application
              </Link>
              <Link
                href="/"
                className="inline-block rounded-xl border border-white/20 px-8 py-4 font-semibold text-white transition-all duration-200 hover:bg-surface-secondary/10"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
