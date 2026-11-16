'use client';

import { useState } from "react";
import Link from "next/link";
import { getAssetPath } from "@/lib/basePath";

interface BoardMember {
  name: string;
  position: string;
  tier: string;
  image: string;
  bio: string;
  email?: string;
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
    bio: "Over 20 years of environmental impact research leadership, academic stewardship, and policy direction across East Africa. Prof. Mugisha has led landmark transboundary environmental assessments and serves as senior policy advisor to national regulatory authorities.",
    email: "h.mugisha@uaia.or.ug",
  },
  {
    name: "Dr. Grace Adong",
    position: "Vice Chairperson",
    tier: "NEMA Lead Expert",
    image: "/leader_2.png",
    bio: "Specialist in wetland ecology, biodiversity net-gain metrics, and transboundary environmental governance. Dr. Adong holds a PhD in Conservation Biology and has spearheaded community-led environmental monitoring programs in the Lake Victoria basin.",
    email: "g.adong@uaia.or.ug",
  },
  {
    name: "Eng. Paul Kawesi",
    position: "Honorary Secretary",
    tier: "NEMA Lead Expert",
    image: "/leader_3.png",
    bio: "Lead environmental audit consultant and advocate for digital field assessment tools. Eng. Kawesi oversees secretariat operations, practitioner registries, and standardisation of digital EIA review submissions nationwide.",
    email: "p.kawesi@uaia.or.ug",
  },
  {
    name: "Ms. Sarah Nantongo",
    position: "Honorary Treasurer",
    tier: "NEMA Expert",
    image: "/leader_4.png",
    bio: "Financial strategist and compliance officer dedicated to sustainable professional association growth. Ms. Nantongo manages institutional budget allocation, audit oversight, and resource mobilisation.",
    email: "s.nantongo@uaia.or.ug",
  },
  {
    name: "Dr. Florence Nabatanzi",
    position: "Member — Standards & Ethics",
    tier: "NEMA Lead Expert",
    image: "/leader_2.png",
    bio: "Academic research director with oversight of practitioner ethics, review guidelines, and accreditation frameworks. Dr. Nabatanzi ensures rigorous quality control across all certified assessment reports.",
    email: "f.nabatanzi@uaia.or.ug",
  },
  {
    name: "Mr. Robert Ssempijja",
    position: "Member — Field Practice",
    tier: "NEMA Lead Expert",
    image: "/leader_1.png",
    bio: "Field assessment veteran specializing in energy sector environmental compliance, public consultation, and cumulative impact analysis for major infrastructure developments.",
    email: "r.ssempijja@uaia.or.ug",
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
  const [selectedLeader, setSelectedLeader] = useState<BoardMember | null>(null);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ─── Modern Hero Header ─── */}
      <section className="relative overflow-hidden bg-brand-green px-6 py-14 text-white sm:px-8 lg:px-10 lg:py-16 shadow-inner">
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 -translate-y-12 translate-x-12 rounded-full bg-white/10 blur-3xl" />
        <div className="mx-auto max-w-4xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-sky-light backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-brand-sky animate-pulse" />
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
            Click on any leader to view their complete executive biography and certification details.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {currentBoard.map((director) => (
            <article
              key={director.name}
              onClick={() => setSelectedLeader(director)}
              className="group cursor-pointer overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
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
                <p className="mt-1 text-sm font-semibold text-brand-green dark:text-emerald-400">
                  {director.position}
                </p>
                <p className="mt-3 text-xs leading-6 text-slate-600 dark:text-slate-400 line-clamp-3">
                  {director.bio}
                </p>

                <div className="mt-5 border-t border-border pt-4 flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-green group-hover:underline">
                    View Full Executive Profile →
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ─── Leader Detail Modal ─── */}
      {selectedLeader && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xl overflow-hidden rounded-xl border border-border bg-surface shadow-2xl animate-in fade-in zoom-in-95">
            <div className="relative bg-brand-green p-6 text-white">
              <button
                type="button"
                onClick={() => setSelectedLeader(null)}
                className="absolute right-4 top-4 rounded-full bg-white/20 p-2 text-white hover:bg-white/30 transition"
              >
                ✕
              </button>
              <div className="flex items-center gap-4">
                <img
                  src={getAssetPath(selectedLeader.image)}
                  alt={selectedLeader.name}
                  className="h-20 w-20 rounded-full border-2 border-brand-sky-light object-cover shadow-md"
                />
                <div>
                  <span className="rounded-full bg-white/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-brand-sky-light">
                    {selectedLeader.tier}
                  </span>
                  <h3 className="mt-1 text-2xl font-black text-white">{selectedLeader.name}</h3>
                  <p className="text-sm font-semibold text-white/90">{selectedLeader.position}</p>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4 text-xs leading-7 text-foreground">
              <div className="rounded-xl bg-surface-secondary p-4">
                <p className="font-bold text-slate-500 uppercase tracking-wider text-[10px]">Executive Biography</p>
                <p className="mt-1 text-sm leading-relaxed text-foreground font-medium">{selectedLeader.bio}</p>
              </div>

              {selectedLeader.email && (
                <div>
                  <p className="font-bold text-slate-500 text-[11px]">Official Email Contact</p>
                  <p className="font-mono text-sm font-bold text-brand-green">{selectedLeader.email}</p>
                </div>
              )}
            </div>

            <div className="border-t border-border p-4 flex items-center justify-between">
              <Link
                href="/members"
                className="rounded-full bg-brand-green/10 border border-brand-green/30 px-5 py-2 text-xs font-bold text-brand-green hover:bg-brand-green hover:text-white transition"
              >
                View Practitioner Register Record
              </Link>
              <button
                type="button"
                onClick={() => setSelectedLeader(null)}
                className="rounded-full bg-brand-green px-5 py-2 text-xs font-bold text-white hover:bg-brand-green/90"
              >
                Close Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── Historical Leadership Timeline ─── */}
      <section className="border-t border-border bg-surface-secondary py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="rounded-full bg-brand-green/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-green dark:bg-brand-green/30 dark:text-white">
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
                    <div key={m.name} className="flex items-center justify-between text-xs p-2.5 rounded-lg bg-surface-secondary">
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
