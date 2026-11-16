'use client';

import { useMemo, useState, useEffect, Suspense } from 'react';
import Link from 'next/link';

type Member = {
  id: number;
  regNo: string;
  name: string;
  title: string;
  district: string;
  position: 'Team Leader' | 'Team Member';
  nemaStatus: 'Active Certification' | 'Inactive Certification';
  specializations: ('EIA' | 'EA')[];
  email: string;
  phone: string;
};

const sampleMembers: Member[] = [
  { id: 1, regNo: 'NEMA/EIA/2024/001', name: 'Dr. Moses Kato', title: 'Senior EIA Lead Specialist', district: 'Kampala', position: 'Team Leader', nemaStatus: 'Active Certification', specializations: ['EIA'], email: 'm.kato@impact.or.ug', phone: '0772 100 201' },
  { id: 2, regNo: 'NEMA/EIA/2024/002', name: 'Sarah Nakato', title: 'Environmental Audit & Compliance Manager', district: 'Wakiso', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'], email: 's.nakato@environment.co.ug', phone: '0752 300 402' },
  { id: 3, regNo: 'NEMA/EA/2023/044', name: 'Daniel Ssebuggwawo', title: 'Climate Risk & EA Lead Practitioner', district: 'Mukono', position: 'Team Leader', nemaStatus: 'Active Certification', specializations: ['EA'], email: 'd.ssebuggwawo@climaterisk.ug', phone: '0782 500 103' },
  { id: 4, regNo: 'NEMA/EIA/2024/012', name: 'Anita Wasswa', title: 'Community Engagement Assessor', district: 'Jinja', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EIA'], email: 'a.wasswa@impact.or.ug', phone: '0701 440 204' },
  { id: 5, regNo: 'NEMA/EIA/2024/019', name: 'Eng. Joseph Oryema', title: 'Senior Environmental Auditor', district: 'Gulu', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'], email: 'j.oryema@engineering.ug', phone: '0774 210 505' },
  { id: 6, regNo: 'NEMA/EIA/2022/089', name: 'Grace Nanyonga', title: 'Water Resources & EIA Specialist', district: 'Mbarara', position: 'Team Leader', nemaStatus: 'Inactive Certification', specializations: ['EIA'], email: 'g.nanyonga@water.or.ug', phone: '0753 110 606' },
  { id: 7, regNo: 'NEMA/EIA/2024/007', name: 'Dr. Catherine Mbabazi', title: 'Principal EIA Practitioner', district: 'Kampala', position: 'Team Leader', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'], email: 'c.mbabazi@impact.or.ug', phone: '0772 900 707' },
  { id: 8, regNo: 'NEMA/EA/2024/033', name: 'Patrick Okello', title: 'Environmental Assessment Officer', district: 'Lira', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EA'], email: 'p.okello@ecoaudit.ug', phone: '0781 400 808' },
  { id: 9, regNo: 'NEMA/EIA/2024/025', name: 'Ruth Achieng', title: 'Biodiversity Impact Assessor', district: 'Arua', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EIA'], email: 'r.achieng@bio.or.ug', phone: '0702 330 909' },
  { id: 10, regNo: 'NEMA/EIA/2024/010', name: 'Eng. James Muhwezi', title: 'Lead Environmental Consultant', district: 'Mbarara', position: 'Team Leader', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'], email: 'j.muhwezi@consultants.ug', phone: '0772 555 110' },
  { id: 11, regNo: 'NEMA/EIA/2023/055', name: 'Dr. Florence Tumwebaze', title: 'Senior Assessment Advisor', district: 'Fort Portal', position: 'Team Leader', nemaStatus: 'Active Certification', specializations: ['EIA'], email: 'f.tumwebaze@impact.or.ug', phone: '0754 112 211' },
  { id: 12, regNo: 'NEMA/EA/2022/101', name: 'Samuel Wasswa', title: 'Field Assessment Coordinator', district: 'Masaka', position: 'Team Member', nemaStatus: 'Inactive Certification', specializations: ['EA'], email: 's.wasswa@field.ug', phone: '0783 990 312' },
  { id: 13, regNo: 'NEMA/EIA/2024/040', name: 'Joyce Nakaweesi', title: 'EIA Review Specialist', district: 'Kampala', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'], email: 'j.nakaweesi@review.or.ug', phone: '0776 880 413' },
  { id: 14, regNo: 'NEMA/EIA/2024/003', name: 'Dr. Paul Ssempala', title: 'Director of Assessment Services', district: 'Wakiso', position: 'Team Leader', nemaStatus: 'Active Certification', specializations: ['EIA', 'EA'], email: 'p.ssempala@impact.or.ug', phone: '0772 660 514' },
  { id: 15, regNo: 'NEMA/EA/2024/060', name: 'Agnes Kirabo', title: 'Environmental Planning Officer', district: 'Hoima', position: 'Team Member', nemaStatus: 'Active Certification', specializations: ['EA'], email: 'a.kirabo@planning.ug', phone: '0704 220 615' },
];

const positions = ['All', 'Team Leader', 'Team Member'] as const;
const nemaStatuses = ['All', 'Active Certification', 'Inactive Certification'] as const;
const specializations = ['All', 'EIA', 'EA'] as const;

type ViewMode = 'table' | 'cards';

function MembersContent() {
  const [search, setSearch] = useState('');
  const [position, setPosition] = useState<(typeof positions)[number]>('All');
  const [nemaStatus, setNemaStatus] = useState<(typeof nemaStatuses)[number]>('All');
  const [specialization, setSpecialization] = useState<(typeof specializations)[number]>('All');
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [page, setPage] = useState(1);
  const [selectedMember, setSelectedMember] = useState<Member | null>(null);

  // Sync state from URL parameters on initial load
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const specParam = params.get('specialization');
      const searchParam = params.get('q');
      if (specParam && ['EIA', 'EA'].includes(specParam)) {
        setSpecialization(specParam as 'EIA' | 'EA');
      }
      if (searchParam) {
        setSearch(searchParam);
      }
    }
  }, []);

  const filteredMembers = useMemo(() => {
    const query = search.toLowerCase();
    return sampleMembers.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(query) ||
        member.regNo.toLowerCase().includes(query) ||
        member.title.toLowerCase().includes(query) ||
        member.district.toLowerCase().includes(query) ||
        member.specializations.some((item) => item.toLowerCase().includes(query));

      const matchesPosition = position === 'All' || member.position === position;
      const matchesNema = nemaStatus === 'All' || member.nemaStatus === nemaStatus;
      const matchesSpecialization =
        specialization === 'All' || member.specializations.includes(specialization);

      return matchesSearch && matchesPosition && matchesNema && matchesSpecialization;
    });
  }, [search, position, nemaStatus, specialization]);

  const pageSize = 8;
  const totalPages = Math.max(1, Math.ceil(filteredMembers.length / pageSize));
  const visibleMembers = filteredMembers.slice((page - 1) * pageSize, page * pageSize);

  const resetFilters = () => {
    setSearch('');
    setPosition('All');
    setNemaStatus('All');
    setSpecialization('All');
    setPage(1);
  };

  const exportCSV = () => {
    const headers = ['NEMA Reg No', 'Name', 'Title', 'Specialization', 'District', 'Position', 'NEMA Status', 'Email', 'Phone'];
    const rows = filteredMembers.map((m) => [
      `"${m.regNo}"`,
      `"${m.name}"`,
      `"${m.title}"`,
      `"${m.specializations.join(' & ')}"`,
      `"${m.district}"`,
      `"${m.position}"`,
      `"${m.nemaStatus}"`,
      `"${m.email}"`,
      `"${m.phone}"`,
    ]);
    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `UAIA_Practitioners_Register_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ─── Modern Hero Header ─── */}
      <section className="relative overflow-hidden bg-brand-green px-6 py-14 text-white sm:px-8 lg:px-10 lg:py-16 shadow-inner">
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 -translate-y-12 translate-x-12 rounded-full bg-white/10 blur-3xl" />
        <div className="mx-auto flex max-w-7xl flex-col gap-6 relative z-10">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand-sky-light backdrop-blur">
              <span className="h-2 w-2 rounded-full bg-brand-sky animate-pulse" />
              Official NEMA Register &bull; 2025
            </div>
            <h1 className="text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
              Directory of Registered Members &amp; Certified Practitioners
            </h1>
            <p className="max-w-2xl text-base text-white/90 leading-relaxed">
              Browse over 500+ NEMA certified environmental impact assessment (EIA) and audit (EA) practitioners across Uganda.
            </p>
          </div>

          <div className="w-full max-w-2xl">
            <input
              id="member-search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder="Search by NEMA Reg No, Name, Title, District, or Specialization (EIA / EA)..."
              className="w-full rounded-full border border-white/30 bg-white/15 px-6 py-3.5 text-sm text-white placeholder-white/70 shadow-xl backdrop-blur transition-all focus:bg-white focus:text-slate-900 focus:outline-none"
            />
          </div>
        </div>
      </section>

      {/* ─── Prominent "Become a Member" Call To Action Banner ─── */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-xl border border-brand-green/20 bg-brand-green p-6 text-white shadow-md sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-sky-light backdrop-blur">
                Join the Professional Network
              </span>
              <h2 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Are you an Environmental Impact Practitioner?
              </h2>
              <p className="mt-2 text-sm leading-6 text-white/90">
                Become a registered member of UAIA to connect with over 500+ certified practitioners, access continuing education, and be listed on the public register.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/application-guide"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-bold text-white shadow-sm backdrop-blur transition-transform hover:scale-105 hover:bg-white/20"
              >
                Application Guide
              </Link>
              <Link
                href="/application"
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-extrabold text-brand-green shadow-md transition-transform hover:scale-105 hover:bg-brand-sky-light"
              >
                Apply for Membership →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Main Content: Filters + Table / Cards ─── */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Sidebar Filters */}
          <aside className="rounded-xl border border-border bg-surface p-6 shadow-sm h-fit">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <h2 className="text-base font-bold text-foreground">Filter Register</h2>
              <button
                type="button"
                onClick={resetFilters}
                className="text-xs font-bold text-brand-green hover:underline"
              >
                Reset All
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Specialization</p>
                <div className="mt-3 space-y-2">
                  {specializations.map((option) => (
                    <label key={option} className="flex items-center gap-2.5 text-sm text-foreground cursor-pointer">
                      <input
                        type="radio"
                        name="specialization"
                        checked={specialization === option}
                        onChange={() => { setSpecialization(option); setPage(1); }}
                        className="accent-brand-green"
                      />
                      <span>{option === 'All' ? 'All Specializations' : option === 'EIA' ? 'EIA (Impact Assessment)' : 'EA (Environmental Audit)'}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">NEMA Status</p>
                <div className="mt-3 space-y-2">
                  {nemaStatuses.map((option) => (
                    <label key={option} className="flex items-center gap-2.5 text-sm text-foreground cursor-pointer">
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
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Position Level</p>
                <div className="mt-3 space-y-2">
                  {positions.map((option) => (
                    <label key={option} className="flex items-center gap-2.5 text-sm text-foreground cursor-pointer">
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
            </div>
          </aside>

          {/* Directory Content Area */}
          <div>
            {/* Top Toolbar */}
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-xl font-bold text-foreground">
                  Registered Practitioners ({filteredMembers.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Showing {visibleMembers.length} of {filteredMembers.length} records matching current criteria
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Export CSV Button */}
                <button
                  type="button"
                  onClick={exportCSV}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-bold text-foreground transition hover:border-brand-green hover:text-brand-green shadow-sm"
                >
                  <svg className="h-3.5 w-3.5 text-brand-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  Export CSV
                </button>

                {/* View Switcher (ELMIS Table vs Cards) */}
                <div className="flex items-center gap-1 rounded-full border border-border bg-surface p-1 shadow-sm">
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      viewMode === 'table' ? 'bg-brand-green text-white shadow-sm' : 'text-foreground hover:text-brand-green'
                    }`}
                  >
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <line x1="3" y1="6" x2="21" y2="6" />
                      <line x1="3" y1="12" x2="21" y2="12" />
                      <line x1="3" y1="18" x2="21" y2="18" />
                    </svg>
                    ELMIS List View
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('cards')}
                    className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                      viewMode === 'cards' ? 'bg-brand-green text-white shadow-sm' : 'text-foreground hover:text-brand-green'
                    }`}
                  >
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" />
                    </svg>
                    Grid View
                  </button>
                </div>
              </div>
            </div>

            {/* ELMIS Style Dense Table View */}
            {viewMode === 'table' ? (
              <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-border bg-surface-secondary text-slate-700 dark:text-slate-300 uppercase tracking-wider font-bold">
                      <tr>
                        <th className="px-4 py-3.5">NEMA Reg No</th>
                        <th className="px-4 py-3.5">Practitioner Name</th>
                        <th className="px-4 py-3.5">Specialization</th>
                        <th className="px-4 py-3.5">District</th>
                        <th className="px-4 py-3.5">NEMA Certification</th>
                        <th className="px-4 py-3.5">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border font-medium">
                      {visibleMembers.map((member) => (
                        <tr key={member.id} className="transition-colors hover:bg-surface-secondary/70">
                          <td className="px-4 py-3.5 font-mono text-brand-green font-bold">{member.regNo}</td>
                          <td className="px-4 py-3.5">
                            <p className="font-bold text-foreground text-sm">{member.name}</p>
                            <p className="text-[11px] text-slate-500">{member.title}</p>
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex flex-wrap gap-1">
                              {member.specializations.map((spec) => (
                                <span
                                  key={spec}
                                  className="rounded-full bg-brand-green/15 px-2.5 py-0.5 text-[11px] font-bold text-brand-green dark:bg-brand-green/30 dark:text-emerald-300"
                                >
                                  {spec}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="px-4 py-3.5 text-foreground">{member.district}</td>
                          <td className="px-4 py-3.5">
                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                                member.nemaStatus === 'Active Certification'
                                  ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                                  : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                              }`}
                            >
                              <span className={`h-1.5 w-1.5 rounded-full ${member.nemaStatus === 'Active Certification' ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                              {member.nemaStatus}
                            </span>
                          </td>
                          <td className="px-4 py-3.5">
                            <button
                              type="button"
                              onClick={() => setSelectedMember(member)}
                              className="rounded-full bg-brand-green/10 border border-brand-green/30 px-3 py-1 text-xs font-bold text-brand-green hover:bg-brand-green hover:text-white transition"
                            >
                              View Profile
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              /* Grid Cards View */
              <div className="grid gap-4 sm:grid-cols-2">
                {visibleMembers.map((member) => (
                  <div key={member.id} className="rounded-xl border border-border bg-surface p-5 shadow-sm transition hover:shadow-md">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="font-mono text-xs font-bold text-brand-green">{member.regNo}</span>
                        <h3 className="mt-1 text-base font-bold text-foreground">{member.name}</h3>
                        <p className="text-xs text-slate-500">{member.title}</p>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                          member.nemaStatus === 'Active Certification'
                            ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                            : 'bg-slate-200 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                        }`}
                      >
                        {member.nemaStatus}
                      </span>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs">
                      <div className="flex gap-1">
                        {member.specializations.map((spec) => (
                          <span key={spec} className="rounded-full bg-brand-green/15 px-2 py-0.5 text-[11px] font-bold text-brand-green dark:bg-brand-green/30 dark:text-emerald-300">
                            {spec}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => setSelectedMember(null)}
                        className="rounded-full bg-brand-green px-3 py-1 font-bold text-white text-xs hover:bg-brand-green/90 transition"
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination Controls */}
            <div className="mt-6 flex items-center justify-between rounded-xl border border-border bg-surface p-4 shadow-sm">
              <p className="text-xs font-semibold text-slate-500">
                Page {page} of {totalPages}
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page === 1}
                  className="rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-bold text-foreground hover:bg-surface-secondary disabled:opacity-50"
                >
                  Previous
                </button>
                <button
                  type="button"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page === totalPages}
                  className="rounded-full bg-brand-green px-4 py-1.5 text-xs font-bold text-white hover:bg-brand-green/90 disabled:opacity-50"
                >
                  Next
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── Member Detail Modal ─── */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-surface shadow-2xl">
            <div className="bg-brand-green p-6 text-white">
              <div className="flex items-start justify-between">
                <div>
                  <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-sky-light">
                    {selectedMember.regNo}
                  </span>
                  <h3 className="mt-1 text-2xl font-bold">{selectedMember.name}</h3>
                  <p className="text-xs text-white/80">{selectedMember.title}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedMember(null)}
                  className="rounded-full bg-white/20 p-1.5 text-white hover:bg-white/30"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4 text-xs leading-6 text-foreground">
              <div className="grid grid-cols-2 gap-3 rounded-xl bg-surface-secondary p-4">
                <div>
                  <p className="text-slate-700 dark:text-slate-300 font-bold">Specialization</p>
                  <p className="font-extrabold text-brand-green text-sm">{selectedMember.specializations.join(', ')}</p>
                </div>
                <div>
                  <p className="text-slate-700 dark:text-slate-300 font-bold">Certification Status</p>
                  <p className="font-extrabold text-emerald-600 dark:text-emerald-400">{selectedMember.nemaStatus}</p>
                </div>
                <div>
                  <p className="text-slate-700 dark:text-slate-300 font-bold">Primary District</p>
                  <p className="font-bold">{selectedMember.district}</p>
                </div>
                <div>
                  <p className="text-slate-700 dark:text-slate-300 font-bold">Position Level</p>
                  <p className="font-bold">{selectedMember.position}</p>
                </div>
              </div>

              <div>
                <p className="text-slate-700 dark:text-slate-300 font-bold">Contact Email</p>
                <p className="font-mono text-brand-green font-bold">{selectedMember.email}</p>
              </div>

              <div>
                <p className="text-slate-700 dark:text-slate-300 font-bold">Phone Contact</p>
                <p className="font-mono font-bold">{selectedMember.phone}</p>
              </div>
            </div>

            <div className="border-t border-border p-4 text-right">
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                className="rounded-full bg-brand-green px-5 py-2 text-xs font-bold text-white hover:bg-brand-green/90"
              >
                Close Practitioner Record
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default function MembersPage() {
  return (
    <Suspense fallback={<div className="p-10 text-center text-sm font-bold">Loading Practitioner Register...</div>}>
      <MembersContent />
    </Suspense>
  );
}
