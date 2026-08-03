'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';

type Member = {
  id: number;
  name: string;
  title: string;
  position: 'Team Leader' | 'Team Member';
  nemaStatus: 'Active Certification' | 'Inactive Certification';
  specializations: ('EIA' | 'EA')[];
};

const members: Member[] = [
  { id: 1, name: 'Moses Kato', title: 'Senior EIA Specialist', position: 'Team Leader', nemaStatus: 'Active Certification', specializations: ['EIA'] },
  { id: 2, name: 'Sarah Nakato', title: 'Environmental Compliance Manager', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'] },
  { id: 3, name: 'Daniel Ssebuggwawo', title: 'Climate Risk Analyst', position: 'Team Leader', nemaStatus: 'Inactive Certification', specializations: ['EA'] },
  { id: 4, name: 'Anita Wasswa', title: 'Community Engagement Lead', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EIA'] },
  { id: 5, name: 'Joseph Oryema', title: 'Environmental Auditor', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'] },
  { id: 6, name: 'Grace Nanyonga', title: 'Water Resources Consultant', position: 'Team Leader', nemaStatus: 'Inactive Certification', specializations: ['EIA'] },
  { id: 7, name: 'Dr. Catherine Mbabazi', title: 'EIA Lead Practitioner', position: 'Team Leader', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'] },
  { id: 8, name: 'Patrick Okello', title: 'Environmental Assessment Officer', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EA'] },
  { id: 9, name: 'Ruth Achieng', title: 'Biodiversity & EIA Specialist', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EIA'] },
  { id: 10, name: 'Eng. James Muhwezi', title: 'Lead EIA Consultant', position: 'Team Leader', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'] },
  { id: 11, name: 'Dr. Florence Tumwebaze', title: 'Senior Assessment Advisor', position: 'Team Leader', nemaStatus: 'Active Certification', specializations: ['EIA'] },
  { id: 12, name: 'Samuel Wasswa', title: 'Field Assessment Coordinator', position: 'Team Member', nemaStatus: 'Inactive Certification', specializations: ['EA'] },
  { id: 13, name: 'Joyce Nakaweesi', title: 'EIA Review Specialist', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'] },
  { id: 14, name: 'Dr. Paul Ssempala', title: 'Director of Assessment Services', position: 'Team Leader', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'] },
  { id: 15, name: 'Agnes Kirabo', title: 'Environmental Planning Officer', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EA'] },
  { id: 16, name: 'Robert Mugisha', title: 'EIA Field Team Lead', position: 'Team Leader', nemaStatus: 'Inactive Certification', specializations: ['EIA'] },
  { id: 17, name: 'Martha Nantongo', title: 'Compliance Assessment Analyst', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'] },
  { id: 18, name: 'Hassan Ssematimba', title: 'Environmental Impact Assessor', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EIA'] },
  { id: 19, name: 'Dr. Grace Alupo', title: 'Principal EIA Practitioner', position: 'Team Leader', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'] },
  { id: 20, name: 'Peter Kiggundu', title: 'Junior Environmental Assessor', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EA'] },
];

const positions = ['All', 'Team Leader', 'Team Member'] as const;
const nemaStatuses = ['All', 'Active Certification', 'Inactive Certification'] as const;
const specializations = ['All', 'EIA', 'EA'] as const;

export default function MembersPage() {
  const [search, setSearch] = useState('');
  const [position, setPosition] = useState<(typeof positions)[number]>('All');
  const [nemaStatus, setNemaStatus] = useState<(typeof nemaStatuses)[number]>('All');
  const [specialization, setSpecialization] = useState<(typeof specializations)[number]>('All');
  const [page, setPage] = useState(1);

  const filteredMembers = useMemo(() => {
    const query = search.toLowerCase();
    return members.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(query) ||
        member.title.toLowerCase().includes(query) ||
        member.specializations.some((item) => item.toLowerCase().includes(query));

      const matchesPosition = position === 'All' || member.position === position;
      const matchesNema = nemaStatus === 'All' || member.nemaStatus === nemaStatus;
      const matchesSpecialization =
        specialization === 'All' || member.specializations.includes(specialization);

      return matchesSearch && matchesPosition && matchesNema && matchesSpecialization;
    });
  }, [search, position, nemaStatus, specialization]);

  const pageSize = 10;
  const totalPages = Math.max(1, Math.ceil(filteredMembers.length / pageSize));
  const visibleMembers = filteredMembers.slice((page - 1) * pageSize, page * pageSize);

  const resetFilters = () => {
    setSearch('');
    setPosition('All');
    setNemaStatus('All');
    setSpecialization('All');
    setPage(1);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ─── Header ─── */}
      <section className="bg-brand-green px-6 py-16 text-white sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/80">
              Public Directory
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Directory of Registered Members and NEMA Certified Practitioners
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-white/80">
              Browse professionals, verify certification status, and explore specializations across the association&rsquo;s environmental practice network.
            </p>
          </div>

          <div className="w-full max-w-2xl">
            <label className="sr-only" htmlFor="member-search">
              Search members
            </label>
            <input
              id="member-search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search by name, title, or specialization"
              className="w-full rounded-xl border border-white/20 bg-white/10 px-6 py-4 text-lg text-white placeholder-white/60 shadow-xl transition-all focus:bg-white focus:text-brand-green focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* ─── Become a Member CTA ─── */}
      <section className="mx-auto max-w-7xl px-6 pt-10 sm:px-8 lg:px-10">
        <div className="rounded-xl border border-brand-blue/50 bg-brand-blue/20 p-6 sm:flex sm:items-center sm:justify-between sm:p-8 dark:border-brand-blue/40 dark:bg-brand-green/30">
          <div className="max-w-xl">
            <h2 className="text-lg font-bold text-brand-green dark:text-white/90">Not a member yet?</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">
              Join the Uganda Association for Impact Assessment and connect with over 800 registered professionals.
            </p>
          </div>
          <div className="mt-4 flex flex-wrap gap-3 sm:mt-0 sm:shrink-0">
            <Link
              href="/application-guide"
              className="inline-block rounded-xl bg-brand-green px-6 py-3 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:bg-brand-green/90"
            >
              Application Guide
            </Link>
            <Link
              href="/application"
              className="inline-block rounded-xl bg-white px-6 py-3 text-sm font-bold text-brand-green shadow-sm transition-all duration-200 hover:bg-white/90"
            >
              Apply Now
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Filters + Table ─── */}
      <section className="mx-auto max-w-7xl px-6 py-10 sm:px-8 lg:px-10 lg:py-14">
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          {/* Sidebar Filters */}
          <aside className="rounded-xl border border-border bg-surface p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">Filters</h2>
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-medium text-brand-green transition-colors hover:text-brand-green"
              >
                Reset
              </button>
            </div>

            <div className="mt-8 space-y-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-foreground">Position</p>
                <div className="mt-3 space-y-2">
                  {positions.map((option) => (
                    <label key={option} className="flex items-center gap-3 text-sm text-foreground">
                      <input
                        type="radio"
                        name="position"
                        checked={position === option}
                        onChange={() => { setPosition(option); setPage(1); }}
                        className="accent-brand-green"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-foreground">NEMA Status</p>
                <div className="mt-3 space-y-2">
                  {nemaStatuses.map((option) => (
                    <label key={option} className="flex items-center gap-3 text-sm text-foreground">
                      <input
                        type="radio"
                        name="nemaStatus"
                        checked={nemaStatus === option}
                        onChange={() => { setNemaStatus(option); setPage(1); }}
                        className="accent-brand-green"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-foreground">Specialization</p>
                <div className="mt-3 space-y-2">
                  {specializations.map((option) => (
                    <label key={option} className="flex items-center gap-3 text-sm text-foreground">
                      <input
                        type="radio"
                        name="specialization"
                        checked={specialization === option}
                        onChange={() => { setSpecialization(option); setPage(1); }}
                        className="accent-brand-green"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Table */}
          <div>
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-green">Member Records</p>
                <h2 className="text-2xl font-semibold text-foreground">
                  {filteredMembers.length} profiles matched
                </h2>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Showing {Math.min(pageSize, visibleMembers.length)} of {filteredMembers.length} records
              </p>
            </div>

            {/* Table */}
            <div className="overflow-hidden rounded-xl border border-border shadow-sm">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-surface-secondary">
                    <tr>
                      <th className="px-4 py-4 font-semibold text-foreground sm:px-5">Name</th>
                      <th className="px-4 py-4 font-semibold text-foreground sm:px-5">Title</th>
                      <th className="hidden px-4 py-4 font-semibold text-foreground sm:table-cell sm:px-5">Position</th>
                      <th className="hidden px-4 py-4 font-semibold text-foreground md:table-cell md:px-5">NEMA Status</th>
                      <th className="hidden px-4 py-4 font-semibold text-foreground lg:table-cell lg:px-5">Specialization</th>
                      <th className="px-4 py-4 font-semibold text-foreground sm:px-5">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-surface">
                    {visibleMembers.map((member) => (
                      <tr key={member.id} className="transition-colors hover:bg-surface-secondary">
                        <td className="px-4 py-4 font-medium text-foreground sm:px-5">{member.name}</td>
                        <td className="px-4 py-4 text-slate-600 dark:text-slate-400">{member.title}</td>
                        <td className="hidden px-4 py-4 sm:table-cell sm:px-5">
                          <span className="rounded-full border border-brand-blue/50 bg-brand-blue/30 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-900 dark:border-brand-blue/40">
                            {member.position}
                          </span>
                        </td>
                        <td className="hidden px-4 py-4 md:table-cell md:px-5">
                          <span
                            className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] ${
                              member.nemaStatus === 'Active Certification'
                                ? 'bg-brand-blue text-slate-900'
                                : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                            }`}
                          >
                            {member.nemaStatus}
                          </span>
                        </td>
                        <td className="hidden px-4 py-4 lg:table-cell lg:px-5">
                          <div className="flex flex-wrap gap-1.5">
                            {member.specializations.map((spec) => (
                              <span
                                key={spec}
                                className="rounded-full border border-brand-blue/50 bg-brand-blue/30 px-2.5 py-0.5 text-xs text-slate-900 dark:border-brand-blue/40"
                              >
                                {spec}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-4 py-4 sm:px-5">
                          <button
                            type="button"
                            className="rounded-full border border-brand-green/30 bg-brand-blue/30 px-4 py-2 text-xs font-semibold text-slate-900 transition-colors hover:bg-brand-blue/50 dark:border-brand-blue/40 dark:hover:bg-brand-blue/50"
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-4 shadow-sm">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Page {page} of {totalPages}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.max(1, value - 1))}
                  disabled={page === 1}
                  className="rounded-xl border border-border bg-surface px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-surface-secondary disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
                  disabled={page === totalPages}
                  className="rounded-xl bg-brand-green px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-green/90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
