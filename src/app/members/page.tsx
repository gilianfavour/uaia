'use client';

import { useMemo, useState } from 'react';

type Member = {
  id: number;
  name: string;
  title: string;
  position: 'Team Leader' | 'Team Member';
  nemaStatus: 'Active Certification' | 'Inactive Certification';
  specializations: string[];
};

const members: Member[] = [
  {
    id: 1,
    name: 'Moses Kato',
    title: 'Senior EIA Specialist',
    position: 'Team Leader',
    nemaStatus: 'Active Certification',
    specializations: ['EIA Practitioner', 'Social Impact', 'Audit Specialization'],
  },
  {
    id: 2,
    name: 'Sarah Nakato',
    title: 'Environmental Compliance Manager',
    position: 'Team Member',
    nemaStatus: 'Active Certification',
    specializations: ['EIA Practitioner', 'Biodiversity Assessment'],
  },
  {
    id: 3,
    name: 'Daniel Ssebuggwawo',
    title: 'Climate Risk Analyst',
    position: 'Team Leader',
    nemaStatus: 'Inactive Certification',
    specializations: ['Climate Risk', 'Social Impact'],
  },
  {
    id: 4,
    name: 'Anita Wasswa',
    title: 'Community Engagement Lead',
    position: 'Team Member',
    nemaStatus: 'Active Certification',
    specializations: ['Social Impact', 'Stakeholder Engagement'],
  },
  {
    id: 5,
    name: 'Joseph Oryema',
    title: 'Environmental Auditor',
    position: 'Team Member',
    nemaStatus: 'Active Certification',
    specializations: ['Audit Specialization', 'Compliance Review'],
  },
  {
    id: 6,
    name: 'Grace Nanyonga',
    title: 'Water Resources Consultant',
    position: 'Team Leader',
    nemaStatus: 'Inactive Certification',
    specializations: ['Water Resource Study', 'EIA Practitioner'],
  },
];

const positions = ['All', 'Team Leader', 'Team Member'] as const;
const nemaStatuses = ['All', 'Active Certification', 'Inactive Certification'] as const;
const specializations = ['All', 'EIA Practitioner', 'Social Impact', 'Audit Specialization'] as const;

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

  const pageSize = 4;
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
    <main className="min-h-screen bg-[#f8f9f6] text-slate-700">
      <section className="bg-emerald-950 px-6 py-16 text-white sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col gap-8">
          <div className="max-w-3xl space-y-4">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
              Public Directory
            </p>
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
              Directory of Registered Members and NEMA Certified Practitioners
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-emerald-100/80">
              Browse professionals, verify certification status, and explore specializations across the association’s environmental practice network.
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
              className="w-full rounded-2xl border border-white/20 bg-white/10 px-6 py-4 text-lg text-white placeholder-emerald-200/60 shadow-xl transition-all focus:bg-white focus:text-emerald-950 focus:outline-none"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-10 lg:py-16">
        <div className="grid gap-8 md:grid-cols-4">
          <aside className="rounded-2xl border border-emerald-100 bg-emerald-50/60 p-6 shadow-sm md:col-span-1">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-emerald-950">Filter Directory</h2>
              <button
                type="button"
                onClick={resetFilters}
                className="text-sm font-medium text-emerald-700 transition-colors hover:text-emerald-900"
              >
                Reset
              </button>
            </div>

            <div className="mt-8 space-y-8">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-800">Position</p>
                <div className="mt-3 space-y-2">
                  {positions.map((option) => (
                    <label key={option} className="flex items-center gap-3 text-sm text-slate-700">
                      <input
                        type="radio"
                        name="position"
                        checked={position === option}
                        onChange={() => {
                          setPosition(option);
                          setPage(1);
                        }}
                        className="accent-emerald-700"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-800">NEMA Status</p>
                <div className="mt-3 space-y-2">
                  {nemaStatuses.map((option) => (
                    <label key={option} className="flex items-center gap-3 text-sm text-slate-700">
                      <input
                        type="radio"
                        name="nemaStatus"
                        checked={nemaStatus === option}
                        onChange={() => {
                          setNemaStatus(option);
                          setPage(1);
                        }}
                        className="accent-emerald-700"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-800">Specialization</p>
                <div className="mt-3 space-y-2">
                  {specializations.map((option) => (
                    <label key={option} className="flex items-center gap-3 text-sm text-slate-700">
                      <input
                        type="radio"
                        name="specialization"
                        checked={specialization === option}
                        onChange={() => {
                          setSpecialization(option);
                          setPage(1);
                        }}
                        className="accent-emerald-700"
                      />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <div className="md:col-span-3">
            <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-800">Member Records</p>
                <h2 className="text-2xl font-semibold text-emerald-950">
                  {filteredMembers.length} profiles matched
                </h2>
              </div>
              <p className="text-sm text-slate-600">
                Showing {Math.min(pageSize, visibleMembers.length)} of {filteredMembers.length} records
              </p>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
              {visibleMembers.map((member) => (
                <article
                  key={member.id}
                  className="rounded-2xl border border-slate-100 border-t-4 border-t-emerald-800 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-semibold text-emerald-950">{member.name}</h3>
                      <p className="mt-1 text-sm font-medium text-slate-600">{member.title}</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-800">
                      {member.position}
                    </span>
                  </div>

                  <div className="mt-5 flex items-center gap-2">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] ${
                        member.nemaStatus === 'Active Certification'
                          ? 'bg-amber-400 text-emerald-950'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {member.nemaStatus}
                    </span>
                  </div>

                  <div className="mt-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-800">Specializations</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {member.specializations.map((specializationItem) => (
                        <li
                          key={specializationItem}
                          className="rounded-full border border-emerald-100 bg-emerald-50/70 px-3 py-1 text-sm text-emerald-900"
                        >
                          {specializationItem}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <p className="text-sm text-slate-500">Registered member profile</p>
                    <button
                      type="button"
                      className="rounded-full border border-emerald-800/20 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-100"
                    >
                      View Application Details
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-emerald-100 bg-white p-4 shadow-sm">
              <p className="text-sm text-slate-600">
                Page {page} of {totalPages}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.max(1, value - 1))}
                  disabled={page === 1}
                  className="rounded-full border border-emerald-800/20 bg-white px-4 py-2 text-sm font-semibold text-emerald-900 transition-colors hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
                  disabled={page === totalPages}
                  className="rounded-full bg-emerald-950 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-900 disabled:cursor-not-allowed disabled:opacity-50"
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
