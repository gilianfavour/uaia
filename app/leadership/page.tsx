import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";

interface BoardMember {
  name: string;
  position: string;
  tier: string;
  image: string;
  bio: string;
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
    image: "/leader_1.png",
    bio: "Over 20 years of environmental impact research leadership and policy direction across East Africa.",
  },
  {
    name: "Dr. Grace Adong",
    position: "Vice Chairperson",
    tier: "NEMA Lead Expert",
    image: "/leader_2.png",
    bio: "Specialist in wetland ecology, biodiversity net-gain metrics, and transboundary environmental governance.",
  },
  {
    name: "Eng. Paul Kawesi",
    position: "Honorary Secretary",
    tier: "NEMA Lead Expert",
    image: "/leader_3.png",
    bio: "Lead environmental audit consultant and advocate for digital field assessment tools.",
  },
  {
    name: "Ms. Sarah Nantongo",
    position: "Honorary Treasurer",
    tier: "NEMA Expert",
    image: "/leader_4.png",
    bio: "Financial strategist and compliance officer dedicated to sustainable professional association growth.",
  },
  {
    name: "Dr. Florence Nabatanzi",
    position: "Member — Standards & Ethics",
    tier: "NEMA Lead Expert",
    image: "/leader_2.png",
    bio: "Academic research director oversight of practitioner ethics, review guidelines, and accreditation.",
  },
  {
    name: "Mr. Robert Ssempijja",
    position: "Member — Field Practice",
    tier: "NEMA Lead Expert",
    image: "/leader_1.png",
    bio: "Field assessment veteran specializing in energy sector environmental compliance and public consultation.",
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
];

export default function LeadershipPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ─── Modern Hero Header ─── */}
      <section className="relative overflow-hidden bg-gradient-to-r from-brand-green via-brand-green to-brand-green/90 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:border-b dark:border-slate-800 px-6 py-14 text-white sm:px-8 lg:px-10 lg:py-16">
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 -translate-y-12 translate-x-12 rounded-full bg-brand-blue/20 blur-3xl" />
        <div className="mx-auto max-w-4xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-white/90 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-brand-blue animate-pulse" />
            Executive Governance &bull; 2024 &ndash; 2026 Term
          </div>
          <h1 className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
            Leadership &amp; Governance
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90">
            Governed by an elected Executive Board of distinguished impact assessment leaders setting strategic vision, enforcing ethics, and advancing practice across Uganda.
          </p>
        </div>
      </section>

      {/* ─── Current Board of Directors Grid (Large Portraits) ─── */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10 text-center">
          <span className="rounded-full bg-brand-green/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green dark:bg-brand-green/30 dark:text-white">
            Serving 2024 &ndash; 2026 Term
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Board of Directors
          </h2>
          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-slate-600 dark:text-slate-400">
            Click on any leader to view their executive profile and NEMA certification tier.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {currentBoard.map((director) => (
            <article
              key={director.name}
              className="group overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              {/* Prominent Large Leader Photo Frame */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={getAssetPath(director.image)}
                  alt={director.name}
                  className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
                <span className="absolute bottom-3 left-3 rounded-full bg-brand-green px-3 py-1 text-[11px] font-extrabold text-white shadow-sm">
                  {director.tier}
                </span>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-brand-green">
                  {director.name}
                </h3>
                <p className="mt-1 text-sm font-semibold text-brand-green dark:text-brand-blue">
                  {director.position}
                </p>
                <p className="mt-3 text-xs leading-6 text-slate-600 dark:text-slate-400 line-clamp-3">
                  {director.bio}
                </p>

                <div className="mt-5 border-t border-border pt-4">
                  <Link
                    href="/members"
                    className="inline-flex w-full items-center justify-center rounded-full border border-brand-green/30 bg-brand-green/10 px-4 py-2 text-xs font-bold text-brand-green transition hover:bg-brand-green hover:text-white"
                  >
                    View Official Practitioner Record →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── Historical Leadership Timeline ─── */}
      <section className="border-t border-border bg-surface-secondary py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="rounded-full bg-brand-blue/30 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-slate-900">
              Institutional Heritage
            </span>
            <h2 className="mt-3 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Past Board Leadership Records
            </h2>
          </div>

          <div className="space-y-6">
            {historicalBoards.map((board) => (
              <div key={board.term} className="rounded-xl border border-border bg-surface p-6 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-border pb-3">
                  <span className="rounded-full bg-brand-green px-3.5 py-1 text-xs font-bold text-white">
                    Term: {board.term}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-foreground sm:mt-0">{board.title}</h3>
                </div>

                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {board.members.map((m) => (
                    <div key={m.name} className="flex items-center justify-between text-xs p-2 rounded-lg bg-surface-secondary">
                      <span className="font-bold text-foreground">{m.name}</span>
                      <span className="text-slate-500 font-medium">{m.role}</span>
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
