interface BoardMember {
  name: string;
  position: string;
  tier: string;
  initials: string;
}

interface HistoricalBoard {
  term: string;
  title: string;
  members: { name: string; role: string }[];
}

const currentBoard: BoardMember[] = [
  {
    name: "Prof. Henry Mugisha",
    position: "Board Chairperson",
    tier: "NEMA Lead Expert",
    initials: "HM",
  },
  {
    name: "Dr. Grace Adong",
    position: "Vice Chairperson",
    tier: "NEMA Lead Expert",
    initials: "GA",
  },
  {
    name: "Eng. Paul Kawesi",
    position: "Honorary Secretary",
    tier: "NEMA Lead Expert",
    initials: "PK",
  },
  {
    name: "Ms. Sarah Nantongo",
    position: "Honorary Treasurer",
    tier: "NEMA Expert",
    initials: "SN",
  },
  {
    name: "Dr. Florence Nabatanzi",
    position: "Member — Standards & Ethics",
    tier: "NEMA Lead Expert",
    initials: "FN",
  },
  {
    name: "Mr. Robert Ssempijja",
    position: "Member — Field Practice",
    tier: "NEMA Lead Expert",
    initials: "RS",
  },
];

const historicalBoards: HistoricalBoard[] = [
  {
    term: "2022 — 2024",
    title: "Executive Board",
    members: [
      { name: "Prof. Henry Mugisha", role: "Chairperson" },
      { name: "Dr. Grace Adong", role: "Vice Chairperson" },
      { name: "Eng. Paul Kawesi", role: "Honorary Secretary" },
      { name: "Ms. Sarah Nantongo", role: "Honorary Treasurer" },
      { name: "Dr. Florence Nabatanzi", role: "Member — Standards & Ethics" },
    ],
  },
  {
    term: "2020 — 2022",
    title: "Executive Board",
    members: [
      { name: "Prof. Henry Mugisha", role: "Chairperson" },
      { name: "Eng. James Okwir", role: "Vice Chairperson" },
      { name: "Dr. Grace Adong", role: "Honorary Secretary" },
      { name: "Mr. Peter Ssenoga", role: "Honorary Treasurer" },
      { name: "Mr. Robert Ssempijja", role: "Member — Field Practice" },
    ],
  },
  {
    term: "2018 — 2020",
    title: "Executive Board",
    members: [
      { name: "Dr. Sarah Namutebi", role: "Chairperson" },
      { name: "Prof. Henry Mugisha", role: "Vice Chairperson" },
      { name: "Eng. Paul Kawesi", role: "Honorary Secretary" },
      { name: "Ms. Grace Achieng", role: "Honorary Treasurer" },
      { name: "Mr. Michael Okello", role: "Member — Policy & Advocacy" },
    ],
  },
  {
    term: "2016 — 2018",
    title: "Executive Board",
    members: [
      { name: "Dr. Sarah Namutebi", role: "Chairperson" },
      { name: "Eng. James Okwir", role: "Vice Chairperson" },
      { name: "Mr. Peter Ssenoga", role: "Honorary Secretary" },
      { name: "Ms. Grace Achieng", role: "Honorary Treasurer" },
      { name: "Eng. Paul Kawesi", role: "Member — Professional Development" },
    ],
  },
  {
    term: "2014 — 2016",
    title: "Inaugural Executive Board",
    members: [
      { name: "Dr. Sarah Namutebi", role: "Founding Chairperson" },
      { name: "Prof. Henry Mugisha", role: "Vice Chairperson" },
      { name: "Mr. Michael Okello", role: "Honorary Secretary" },
      { name: "Ms. Grace Achieng", role: "Honorary Treasurer" },
      { name: "Eng. James Okwir", role: "Member — Membership & Outreach" },
    ],
  },
];

export default function LeadershipPage() {
  return (
    <main className="min-h-screen bg-background text-slate-700 dark:text-slate-300">
      {/* ─── Authoritative Header Canvas ─── */}
      <section className="bg-brand-green px-8 py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/80">
            Uganda Association for Impact Assessment
          </p>
          <h1 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Leadership &amp; Governance
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/80">
            The association is governed by an elected Executive Board of distinguished
            professionals who set strategic direction, uphold ethical standards, and
            advance the practice of impact assessment across Uganda.
          </p>
        </div>
      </section>

      {/* ─── Current Board of Directors Grid ─── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="mb-12 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-green">
            Current Term
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-green sm:text-4xl">
            Board of Directors
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-600">
            Serving the 2024&ndash;2026 term, elected by the general membership to guide the
            association&rsquo;s strategic vision and professional standards.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {currentBoard.map((director) => (
            <article
              key={director.name}
              className="group rounded-2xl border border-border bg-white dark:bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md border-t-4 border-t-brand-green"
            >
              {/* Profile photo placeholder */}
              <div className="mx-auto flex h-28 w-28 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-green to-brand-green/80 text-xl font-bold tracking-wider text-white shadow-md">
                {director.initials}
              </div>

              <div className="mt-5 text-center">
                <h3 className="text-lg font-bold tracking-tight text-brand-green group-hover:text-brand-green transition-colors">
                  {director.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-slate-500">
                  {director.position}
                </p>
              </div>

              <div className="mt-4 flex justify-center">
                <span className="inline-block rounded-full bg-brand-blue/30 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-slate-900">
                  {director.tier}
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── Premium Historical Timeline Architecture ─── */}
      <section className="border-y border-border bg-surface-secondary py-20 lg:py-28">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-14 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-green">
              Institutional History
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-brand-green sm:text-4xl">
              Past Leadership &amp; Governance Records
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-600">
              The association&rsquo;s leadership lineage reflects a deepening commitment to
              professional governance since its founding in 2014.
            </p>
          </div>

          {/* Vertical Timeline */}
          <div className="relative ml-4 space-y-12 border-l-2 border-brand-green/40 md:ml-8">
            {historicalBoards.map((board) => (
              <div key={board.term} className="relative pl-6 md:pl-8">
                {/* Glowing node anchor dot */}
                <div className="absolute -left-[9px] top-1.5 h-4 w-4 rounded-full border-4 border-brand-green bg-brand-blue shadow-[0_0_0_4px_rgba(170,224,250,0.3)]" />

                {/* Term heading */}
                <span className="inline-flex rounded-full bg-brand-green px-4 py-1 text-[0.65rem] font-bold uppercase tracking-[0.3em] text-white">
                  {board.term}
                </span>
                <h3 className="mt-3 text-xl font-bold tracking-tight text-brand-green">
                  {board.title}
                </h3>

                {/* Member listing */}
                <div className="mt-4 grid gap-x-6 gap-y-2 sm:grid-cols-2">
                  {board.members.map((member) => (
                    <div key={member.name} className="flex items-baseline gap-2">
                      <span className="text-sm font-semibold text-brand-green whitespace-nowrap">
                        {member.name}
                      </span>
                      <span className="hidden text-xs text-slate-400 sm:inline">&mdash;</span>
                      <span className="text-xs text-slate-500 sm:whitespace-nowrap">
                        {member.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
