'use client';

import { useState } from 'react';
import Link from 'next/link';

type Role = 'Team Leader' | 'Team Member';
type PaymentMethod = 'Mobile Money' | 'Card Checkout';
type IdMethod = 'NID' | 'Passport';
type Degree =
  | ''
  | 'PhD'
  | 'Masters'
  | 'Bachelors'
  | 'Post-Graduate Diploma'
  | 'Diploma'
  | 'Certificate';

interface Qualification {
  id: number;
  awardName: string;
  degree: Degree;
  institution: string;
  graduationYear: string;
  evidenceName: string;
}

interface Referee {
  id: number;
  name: string;
  address: string;
  telephone: string;
  email: string;
  recommendationName: string;
}

interface Project {
  id: number;
  name: string;
  completionYear: string;
  certificateNumber: string;
  abstractName: string;
}

const steps = [
  { title: 'Details', subtitle: 'Applicant profile' },
  { title: 'Academic', subtitle: 'Qualifications' },
  { title: 'Referees', subtitle: 'Professional endorsements' },
  { title: 'Experience', subtitle: 'Previous projects' },
  { title: 'Documents', subtitle: 'Supporting files' },
  { title: 'Payment', subtitle: 'Fee review' },
];

const degreeOptions: Degree[] = ['PhD', 'Masters', 'Bachelors', 'Post-Graduate Diploma', 'Diploma', 'Certificate'];

export default function ApplicationRoutePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  // Step 0 — Applicant Details
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [nationality, setNationality] = useState('');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [physicalAddress, setPhysicalAddress] = useState('');
  const [idMethod, setIdMethod] = useState<IdMethod>('NID');
  const [idNumber, setIdNumber] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [role, setRole] = useState<Role>('Team Member');

  // Step 1 — Academic (expandable)
  const [qualifications, setQualifications] = useState<Qualification[]>([
    { id: 1, awardName: '', degree: '', institution: '', graduationYear: '', evidenceName: '' },
  ]);
  const [expandedQualId, setExpandedQualId] = useState<number>(1);
  const [savingText, setSavingText] = useState('');

  // Step 2 — Referees
  const [referees, setReferees] = useState<Referee[]>([
    { id: 1, name: '', address: '', telephone: '', email: '', recommendationName: '' },
    { id: 2, name: '', address: '', telephone: '', email: '', recommendationName: '' },
  ]);

  // Step 3 — Experience (expandable, min 5)
  const [projects, setProjects] = useState<Project[]>([
    { id: 1, name: '', completionYear: '', certificateNumber: '', abstractName: '' },
  ]);
  const [expandedProjectId, setExpandedProjectId] = useState<number>(1);

  // Step 4 — Documents
  const [idDocName, setIdDocName] = useState('');
  const [cvName, setCvName] = useState('');
  const [certificatesName, setCertificatesName] = useState('');
  const [otherDocsName, setOtherDocsName] = useState('');

  // Step 5 — Payment
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Mobile Money');
  const [mobileMoneyPhone, setMobileMoneyPhone] = useState('');

  const handleNext = () => {
    setSavingText('Saving\u2026');
    setTimeout(() => {
      setSavingText('');
      setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
    }, 400);
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addQualification = () => {
    const newId = Date.now();
    setExpandedQualId(newId);
    setQualifications((prev) => [
      ...prev.map((q) => ({ ...q })),
      { id: newId, awardName: '', degree: '', institution: '', graduationYear: '', evidenceName: '' },
    ]);
  };

  const updateQualification = (id: number, field: keyof Qualification, value: string) => {
    setQualifications((prev) => prev.map((q) => (q.id === id ? { ...q, [field]: value } : q)));
  };

  const addProject = () => {
    const newId = Date.now();
    setExpandedProjectId(newId);
    setProjects((prev) => [
      ...prev.map((p) => ({ ...p })),
      { id: newId, name: '', completionYear: '', certificateNumber: '', abstractName: '' },
    ]);
  };

  const updateProject = (id: number, field: keyof Project, value: string) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const updateReferee = (id: number, field: keyof Referee, value: string) => {
    setReferees((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  if (submitted) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="overflow-hidden rounded-xl border border-brand-green/10 bg-white shadow-[0_30px_100px_rgba(15,23,42,0.08)] dark:bg-surface dark:border-brand-green/30">
          <div className="bg-brand-green p-10 text-center text-white sm:p-12 lg:p-14">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white">
              <svg className="h-8 w-8 text-brand-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h1 className="mt-6 text-3xl font-black tracking-tight sm:text-4xl">Application Submitted</h1>
            <p className="mx-auto mt-4 max-w-lg text-base leading-8 text-white/80">
              Thank you, <span className="font-semibold text-white/90">{fullName || 'Applicant'}</span>. Your membership application has been received successfully.
            </p>
          </div>

          <div className="space-y-5 p-8 sm:p-10 lg:p-12">
            <div className="rounded-xl border border-brand-green/15 bg-brand-blue/20 p-6 dark:border-brand-green/40 dark:bg-brand-green/30">
              <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-green dark:text-white/80">What happens next?</h2>
              <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span><strong className="text-brand-green dark:text-white/90">Review period:</strong> The membership committee will review your application within 3&ndash;5 business days.</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                  <span><strong className="text-brand-green dark:text-white/90">Status update:</strong> You will receive an email notification once a decision has been made.</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-brand-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span><strong className="text-brand-green dark:text-white/90">Secure access:</strong> Your credentials and documents are handled with strict confidentiality.</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/"
                className="inline-block rounded-xl bg-brand-green px-8 py-4 text-center font-extrabold text-white shadow-lg transition-all duration-200 hover:bg-brand-green/90 hover:shadow-xl active:scale-[0.98]"
              >
                Return Home
              </Link>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const isCompleted = (index: number) => index < currentStep;
  const isActive = (index: number) => index === currentStep;

  const renderStepContent = () => {
    switch (currentStep) {
      /* ---- Step 0: Applicant Details ---- */
      case 0:
        return (
          <div className="space-y-6" style={{ animation: 'fadeIn 220ms ease-out' }}>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-foreground">
                <span>Full Name *</span>
                <input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Jane Nakato" className="w-full rounded-xl border border-border bg-surface p-3 text-sm text-foreground outline-none transition focus:border-transparent focus:ring-2 focus:ring-brand-green" />
              </label>
              <label className="space-y-2 text-sm font-semibold text-foreground">
                <span>Email Address *</span>
                <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@example.org" type="email" className="w-full rounded-xl border border-border bg-surface p-3 text-sm text-foreground outline-none transition focus:border-transparent focus:ring-2 focus:ring-brand-green" />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-foreground">
                <span>Phone Number *</span>
                <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0772 000 000" className="w-full rounded-xl border border-border bg-surface p-3 text-sm text-foreground outline-none transition focus:border-transparent focus:ring-2 focus:ring-brand-green" />
              </label>
              <label className="space-y-2 text-sm font-semibold text-foreground">
                <span>Nationality</span>
                <input value={nationality} onChange={(e) => setNationality(e.target.value)} placeholder="Ugandan" className="w-full rounded-xl border border-border bg-surface p-3 text-sm text-foreground outline-none transition focus:border-transparent focus:ring-2 focus:ring-brand-green" />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-foreground">
                <span>Date of Birth</span>
                <input value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} type="date" className="w-full rounded-xl border border-border bg-surface p-3 text-sm text-foreground outline-none transition focus:border-transparent focus:ring-2 focus:ring-brand-green" />
              </label>
              <label className="space-y-2 text-sm font-semibold text-foreground">
                <span>Physical Address</span>
                <input value={physicalAddress} onChange={(e) => setPhysicalAddress(e.target.value)} placeholder="Kampala, Uganda" className="w-full rounded-xl border border-border bg-surface p-3 text-sm text-foreground outline-none transition focus:border-transparent focus:ring-2 focus:ring-brand-green" />
              </label>
            </div>

            <div className="rounded-xl border border-border bg-surface-secondary p-5">
              <p className="text-sm font-semibold text-foreground">Identification Method</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {(['NID', 'Passport'] as IdMethod[]).map((method) => (
                  <button key={method} type="button" onClick={() => setIdMethod(method)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${idMethod === method
                      ? 'border-brand-green bg-brand-green text-white shadow-sm'
                      : 'border-border bg-surface text-foreground hover:border-brand-green'
                    }`}
                  >
                    {method === 'NID' ? 'National ID (NID)' : 'Passport'}
                  </button>
                ))}
              </div>
              <label className="mt-4 flex flex-col gap-2 text-sm font-semibold text-foreground">
                <span>{idMethod} Number</span>
                <input value={idNumber} onChange={(e) => setIdNumber(e.target.value)} placeholder={`Enter your ${idMethod} number`} className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none transition focus:border-transparent focus:ring-2 focus:ring-brand-green" />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-foreground">
                <span>Specialization</span>
                <select value={specialization} onChange={(e) => setSpecialization(e.target.value)} className="w-full rounded-xl border border-border bg-surface p-3 text-sm text-foreground outline-none transition focus:border-transparent focus:ring-2 focus:ring-brand-green">
                  <option value="">Select specialization</option>
                  <option value="EIA">EIA (Environmental Impact Assessment)</option>
                  <option value="EA">EA (Environmental Audit)</option>
                </select>
              </label>
            </div>

            <div className="rounded-xl border border-border bg-surface-secondary p-5">
              <p className="text-sm font-semibold text-foreground">Preferred Role *</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {(['Team Leader', 'Team Member'] as Role[]).map((roleOption) => (
                  <button key={roleOption} type="button" onClick={() => setRole(roleOption)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${role === roleOption
                      ? 'border-brand-green bg-brand-green text-white shadow-sm'
                      : 'border-border bg-surface text-foreground hover:border-brand-green'
                    }`}
                  >
                    {roleOption}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      /* ---- Step 1: Academic Qualifications ---- */
      case 1:
        return (
          <div className="space-y-4" style={{ animation: 'fadeIn 220ms ease-out' }}>
            <p className="text-sm text-slate-500 dark:text-slate-400">Add one or more qualifications. Each entry collapses when a new one is added.</p>
            {qualifications.map((qual) => (
              <div key={qual.id}>
                <button
                  type="button"
                  onClick={() => setExpandedQualId(expandedQualId === qual.id ? qual.id : qual.id)}
                  className="flex w-full items-center justify-between rounded-xl border border-border bg-surface p-4 text-left shadow-sm transition hover:border-brand-green"
                >
                  <span className="text-sm font-semibold text-foreground">
                    {qual.awardName || `Qualification #${qual.id}`}
                  </span>
                  <svg className={`h-4 w-4 text-slate-500 transition-transform ${expandedQualId === qual.id ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                {expandedQualId === qual.id && (
                  <div className="mt-3 grid gap-4 rounded-xl border border-border bg-surface-secondary p-5 md:grid-cols-2">
                    <label className="space-y-1 text-sm font-semibold text-foreground md:col-span-2">
                      <span>Name of Award</span>
                      <input value={qual.awardName} onChange={(e) => updateQualification(qual.id, 'awardName', e.target.value)} placeholder="Bachelor of Science in Environmental Science" className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none focus:border-transparent focus:ring-2 focus:ring-brand-green" />
                    </label>
                    <label className="space-y-1 text-sm font-semibold text-foreground">
                      <span>Degree Obtained</span>
                      <select value={qual.degree} onChange={(e) => updateQualification(qual.id, 'degree', e.target.value as Degree)} className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none focus:border-transparent focus:ring-2 focus:ring-brand-green">
                        <option value="">Select degree</option>
                        {degreeOptions.map((d) => (
                          <option key={d} value={d}>{d}</option>
                        ))}
                      </select>
                    </label>
                    <label className="space-y-1 text-sm font-semibold text-foreground">
                      <span>Institution</span>
                      <input value={qual.institution} onChange={(e) => updateQualification(qual.id, 'institution', e.target.value)} placeholder="Makerere University" className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none focus:border-transparent focus:ring-2 focus:ring-brand-green" />
                    </label>
                    <label className="space-y-1 text-sm font-semibold text-foreground">
                      <span>Graduation Year</span>
                      <input value={qual.graduationYear} onChange={(e) => updateQualification(qual.id, 'graduationYear', e.target.value)} placeholder="2023" className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none focus:border-transparent focus:ring-2 focus:ring-brand-green" />
                    </label>
                    <label className="space-y-1 text-sm font-semibold text-foreground">
                      <span>Evidence Attachment</span>
                      <input type="file" onChange={(e) => updateQualification(qual.id, 'evidenceName', e.target.files?.[0]?.name || '')} className="w-full text-sm file:mr-3 file:rounded-xl file:border-0 file:bg-brand-green file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white" />
                      {qual.evidenceName && <p className="mt-1 text-xs text-brand-green">{qual.evidenceName}</p>}
                    </label>
                  </div>
                )}
              </div>
            ))}
            <button type="button" onClick={addQualification}
              className="flex items-center gap-2 rounded-xl border-2 border-dashed border-border bg-surface px-5 py-3 text-sm font-semibold text-brand-green transition hover:border-brand-green hover:bg-surface-secondary"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Qualification
            </button>
          </div>
        );

      /* ---- Step 2: Referees ---- */
      case 2:
        return (
          <div className="space-y-5" style={{ animation: 'fadeIn 220ms ease-out' }}>
            {referees.map((referee, index) => (
              <div key={referee.id} className="rounded-xl border border-border bg-surface-secondary p-5">
                <p className="text-sm font-semibold text-foreground">Referee {index + 1}</p>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm font-semibold text-foreground">
                    <span>Name *</span>
                    <input value={referee.name} onChange={(e) => updateReferee(referee.id, 'name', e.target.value)} placeholder={`Referee ${index + 1} Name`} className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none focus:border-transparent focus:ring-2 focus:ring-brand-green" />
                  </label>
                  <label className="space-y-2 text-sm font-semibold text-foreground">
                    <span>Address</span>
                    <input value={referee.address} onChange={(e) => updateReferee(referee.id, 'address', e.target.value)} placeholder="Physical or postal address" className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none focus:border-transparent focus:ring-2 focus:ring-brand-green" />
                  </label>
                  <label className="space-y-2 text-sm font-semibold text-foreground">
                    <span>Telephone *</span>
                    <input value={referee.telephone} onChange={(e) => updateReferee(referee.id, 'telephone', e.target.value)} placeholder="0752 000 000" className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none focus:border-transparent focus:ring-2 focus:ring-brand-green" />
                  </label>
                  <label className="space-y-2 text-sm font-semibold text-foreground">
                    <span>Email *</span>
                    <input value={referee.email} onChange={(e) => updateReferee(referee.id, 'email', e.target.value)} placeholder="referee@example.org" type="email" className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none focus:border-transparent focus:ring-2 focus:ring-brand-green" />
                  </label>
                  <label className="space-y-2 text-sm font-semibold text-foreground md:col-span-2">
                    <span>Recommendation Letter</span>
                    <input type="file" onChange={(e) => updateReferee(referee.id, 'recommendationName', e.target.files?.[0]?.name || '')} className="w-full text-sm file:mr-3 file:rounded-xl file:border-0 file:bg-brand-green file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white" />
                    {referee.recommendationName && <p className="mt-1 text-xs text-brand-green">{referee.recommendationName}</p>}
                  </label>
                </div>
              </div>
            ))}
          </div>
        );

      /* ---- Step 3: Experience (NEW) ---- */
      case 3:
        return (
          <div className="space-y-4" style={{ animation: 'fadeIn 220ms ease-out' }}>
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500 dark:text-slate-400">Attach previous projects. Minimum 5 required.</p>
              <span className="rounded-full border border-brand-blue bg-brand-blue/30 px-3 py-1 text-xs font-semibold text-slate-900 dark:border-brand-blue/40 dark:bg-brand-blue/20 dark:text-slate-900">
                {projects.length} / 5 minimum
              </span>
            </div>
            {projects.map((proj) => (
              <div key={proj.id}>
                <button
                  type="button"
                  onClick={() => setExpandedProjectId(expandedProjectId === proj.id ? proj.id : proj.id)}
                  className="flex w-full items-center justify-between rounded-xl border border-border bg-surface p-4 text-left shadow-sm transition hover:border-brand-green"
                >
                  <span className="text-sm font-semibold text-foreground">
                    {proj.name || `Project #${proj.id}`}
                  </span>
                  <svg className={`h-4 w-4 text-slate-500 transition-transform ${expandedProjectId === proj.id ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="6 9 12 15 18 9" />
                  </svg>
                </button>
                {expandedProjectId === proj.id && (
                  <div className="mt-3 grid gap-4 rounded-xl border border-border bg-surface-secondary p-5 md:grid-cols-2">
                    <label className="space-y-1 text-sm font-semibold text-foreground md:col-span-2">
                      <span>Name of Project</span>
                      <input value={proj.name} onChange={(e) => updateProject(proj.id, 'name', e.target.value)} placeholder="EIA for Kampala Industrial Park" className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none focus:border-transparent focus:ring-2 focus:ring-brand-green" />
                    </label>
                    <label className="space-y-1 text-sm font-semibold text-foreground">
                      <span>Year of Completion</span>
                      <input value={proj.completionYear} onChange={(e) => updateProject(proj.id, 'completionYear', e.target.value)} placeholder="2024" className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none focus:border-transparent focus:ring-2 focus:ring-brand-green" />
                    </label>
                    <label className="space-y-1 text-sm font-semibold text-foreground">
                      <span>Certificate Number</span>
                      <input value={proj.certificateNumber} onChange={(e) => updateProject(proj.id, 'certificateNumber', e.target.value)} placeholder="NEMA/XX/2024" className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none focus:border-transparent focus:ring-2 focus:ring-brand-green" />
                    </label>
                    <label className="space-y-1 text-sm font-semibold text-foreground md:col-span-2">
                      <span>Abstract (PDF)</span>
                      <input type="file" accept=".pdf" onChange={(e) => updateProject(proj.id, 'abstractName', e.target.files?.[0]?.name || '')} className="w-full text-sm file:mr-3 file:rounded-xl file:border-0 file:bg-brand-green file:px-3 file:py-2 file:text-xs file:font-semibold file:text-white" />
                      {proj.abstractName && <p className="mt-1 text-xs text-brand-green">{proj.abstractName}</p>}
                    </label>
                  </div>
                )}
              </div>
            ))}
            <button type="button" onClick={addProject}
              className="flex items-center gap-2 rounded-xl border-2 border-dashed border-border bg-surface px-5 py-3 text-sm font-semibold text-brand-green transition hover:border-brand-green hover:bg-surface-secondary"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Project
            </button>
          </div>
        );

      /* ---- Step 4: Supporting Documents ---- */
      case 4:
        return (
          <div className="grid gap-4 md:grid-cols-3" style={{ animation: 'fadeIn 220ms ease-out' }}>
            <label className="cursor-pointer rounded-xl border-2 border-dashed border-brand-green/25 bg-brand-blue/10 p-5 transition hover:border-brand-green hover:bg-brand-blue/30 dark:border-brand-green/40 dark:bg-brand-green/20 dark:hover:border-brand-green dark:hover:bg-brand-green/40">
              <div className="flex min-h-32 flex-col justify-between">
                <div>
                  <p className="text-sm font-semibold text-brand-green dark:text-white/90">{idMethod === 'NID' ? 'National ID' : 'Passport'}</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">Clear photo of your {idMethod === 'NID' ? 'national ID' : 'passport'} document</p>
                </div>
                <div className="mt-5 rounded-xl border border-white bg-white/80 px-3 py-2 text-sm font-medium text-brand-green dark:border-slate-700 dark:bg-slate-800/80 dark:text-white/80">
                  {idDocName || 'Drop file here'}
                </div>
              </div>
              <input type="file" className="sr-only" onChange={(e) => setIdDocName(e.target.files?.[0]?.name || '')} />
            </label>
            <label className="cursor-pointer rounded-xl border-2 border-dashed border-brand-green/25 bg-brand-blue/10 p-5 transition hover:border-brand-green hover:bg-brand-blue/30 dark:border-brand-green/40 dark:bg-brand-green/20 dark:hover:border-brand-green dark:hover:bg-brand-green/40">
              <div className="flex min-h-32 flex-col justify-between">
                <div>
                  <p className="text-sm font-semibold text-brand-green dark:text-white/90">CV / Resume</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">Upload a recent professional profile</p>
                </div>
                <div className="mt-5 rounded-xl border border-white bg-white/80 px-3 py-2 text-sm font-medium text-brand-green dark:border-slate-700 dark:bg-slate-800/80 dark:text-white/80">
                  {cvName || 'Drop file here'}
                </div>
              </div>
              <input type="file" className="sr-only" onChange={(e) => setCvName(e.target.files?.[0]?.name || '')} />
            </label>
            <label className="cursor-pointer rounded-xl border-2 border-dashed border-brand-green/25 bg-brand-blue/10 p-5 transition hover:border-brand-green hover:bg-brand-blue/30 dark:border-brand-green/40 dark:bg-brand-green/20 dark:hover:border-brand-green dark:hover:bg-brand-green/40">
              <div className="flex min-h-32 flex-col justify-between">
                <div>
                  <p className="text-sm font-semibold text-brand-green dark:text-white/90">Certified Certificates</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">Certified copies of your academic and professional certificates</p>
                </div>
                <div className="mt-5 rounded-xl border border-white bg-white/80 px-3 py-2 text-sm font-medium text-brand-green dark:border-slate-700 dark:bg-slate-800/80 dark:text-white/80">
                  {certificatesName || 'Drop file here'}
                </div>
              </div>
              <input type="file" className="sr-only" onChange={(e) => setCertificatesName(e.target.files?.[0]?.name || '')} />
            </label>
            <label className="cursor-pointer rounded-xl border-2 border-dashed border-brand-green/25 bg-brand-blue/10 p-5 transition hover:border-brand-green hover:bg-brand-blue/30 dark:border-brand-green/40 dark:bg-brand-green/20 dark:hover:border-brand-green dark:hover:bg-brand-green/40">
              <div className="flex min-h-32 flex-col justify-between">
                <div>
                  <p className="text-sm font-semibold text-brand-green dark:text-white/90">Other Documents</p>
                  <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-400">Any additional supporting documentation</p>
                </div>
                <div className="mt-5 rounded-xl border border-white bg-white/80 px-3 py-2 text-sm font-medium text-brand-green dark:border-slate-700 dark:bg-slate-800/80 dark:text-white/80">
                  {otherDocsName || 'Drop file here'}
                </div>
              </div>
              <input type="file" className="sr-only" onChange={(e) => setOtherDocsName(e.target.files?.[0]?.name || '')} />
            </label>
          </div>
        );

      /* ---- Step 5: Payment ---- */
      case 5:
        return (
          <div className="space-y-5" style={{ animation: 'fadeIn 220ms ease-out' }}>
            <div className="rounded-xl bg-linear-to-br from-brand-green to-brand-green/90 p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-white/80">Checkout Preview</p>
              <h3 className="mt-3 text-2xl font-semibold">Application fee payment</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/90">
                Securely confirm your annual registration contribution and select your preferred payment channel.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {/* Mobile Money */}
              <button
                type="button"
                onClick={() => setPaymentMethod('Mobile Money')}
                className={`rounded-xl border p-5 text-left transition ${paymentMethod === 'Mobile Money'
                  ? 'border-brand-green bg-brand-green text-white shadow-sm'
                  : 'border-border bg-surface text-foreground hover:border-brand-green'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <svg viewBox="0 0 40 24" className="h-7 w-auto">
                        <rect width="40" height="24" rx="4" fill="#FFCC00" />
                        <text x="20" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#000">MTN</text>
                      </svg>
                      <svg viewBox="0 0 40 24" className="h-7 w-auto">
                        <rect width="40" height="24" rx="4" fill="#E30613" />
                        <text x="20" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">AIRTEL</text>
                      </svg>
                    </div>
                    <span className="text-sm font-semibold">Mobile Money (MTN / Airtel)</span>
                  </div>
                  <span className="rounded-full bg-brand-blue px-3 py-1 text-xs font-semibold text-slate-900">
                    {paymentMethod === 'Mobile Money' ? 'Selected' : 'Popular'}
                  </span>
                </div>
                <p className={`mt-3 text-sm leading-6 ${paymentMethod === 'Mobile Money' ? 'text-white/90' : 'text-slate-600 dark:text-slate-400'}`}>
                  Fast mobile wallet confirmation for Uganda and Kenya-based applicants.
                </p>
              </button>

              {/* Card Payment */}
              <button
                type="button"
                onClick={() => setPaymentMethod('Card Checkout')}
                className={`rounded-xl border p-5 text-left transition ${paymentMethod === 'Card Checkout'
                  ? 'border-brand-green bg-brand-green text-white shadow-sm'
                  : 'border-border bg-surface text-foreground hover:border-brand-green'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5">
                      <svg viewBox="0 0 40 24" className="h-7 w-auto">
                        <rect width="40" height="24" rx="4" fill="#1A1F71" />
                        <text x="20" y="16" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#fff">VISA</text>
                      </svg>
                      <svg viewBox="0 0 40 24" className="h-7 w-auto">
                        <rect width="40" height="24" rx="4" fill="#000" />
                        <circle cx="18" cy="12" r="8" fill="#EB001B" />
                        <circle cx="28" cy="12" r="8" fill="#F79E1B" />
                      </svg>
                    </div>
                    <span className="text-sm font-semibold">Card Payment (Visa / Mastercard)</span>
                  </div>
                  <span className="rounded-full bg-brand-blue px-3 py-1 text-xs font-semibold text-slate-900">
                    {paymentMethod === 'Card Checkout' ? 'Selected' : 'Secure'}
                  </span>
                </div>
                <p className={`mt-3 text-sm leading-6 ${paymentMethod === 'Card Checkout' ? 'text-white/90' : 'text-slate-600 dark:text-slate-400'}`}>
                  Protected card checkout with instant confirmation and receipt email.
                </p>
              </button>
            </div>

            {/* Mobile Money phone prompt */}
            {paymentMethod === 'Mobile Money' && (
              <div className="rounded-xl border border-brand-green/15 bg-brand-blue/20 p-5 dark:border-brand-green/40 dark:bg-brand-green/30" style={{ animation: 'fadeIn 220ms ease-out' }}>
                <label className="space-y-2 text-sm font-semibold text-foreground">
                  <span>Mobile Money Phone Number</span>
                  <input value={mobileMoneyPhone} onChange={(e) => setMobileMoneyPhone(e.target.value)} placeholder="0772 000 000" className="w-full rounded-xl border border-border bg-surface p-3 text-sm text-foreground outline-none transition focus:border-transparent focus:ring-2 focus:ring-brand-green" />
                </label>
                <p className="mt-2 text-xs text-slate-500">A payment request will be sent to this number.</p>
              </div>
            )}

            <div className="rounded-xl border border-brand-blue bg-brand-blue/30 p-5 dark:border-brand-blue/40 dark:bg-brand-blue/20">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-brand-green dark:text-white/90">Processing Flags</p>
                <span className="rounded-full bg-brand-blue px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-900">
                  Secure review
                </span>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" />
                  Confirmation is instant for approved wallet and card submissions.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" />
                  Receipts are issued immediately after successful verification.
                </li>
                <li className="flex items-start gap-2">
                  <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-green" />
                  Applicants receive a status update within the next business day.
                </li>
              </ul>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="overflow-hidden rounded-xl border border-brand-green/10 bg-white shadow-[0_30px_100px_rgba(15,23,42,0.08)] dark:bg-surface dark:border-brand-green/30">
        <div className="border-b border-brand-green/15 bg-linear-to-r from-brand-green to-brand-green/90 p-7 text-white sm:p-10 lg:p-12 dark:border-brand-green/30">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/80">Membership Application</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Register as a professional impact assessment member
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-white/90">
                Complete your profile in six clear steps and begin your professional journey with the Uganda Association for Impact Assessment.
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-white backdrop-blur">
              Step {currentStep + 1} of {steps.length}
            </div>
          </div>

          {/* Step Progress Bar */}
          <div className="mt-8">
            <div className="relative flex items-center justify-between">
              <div className="absolute left-0 right-0 top-1/2 h-0.5 -translate-y-1/2 bg-white/20" />
              {steps.map((step, index) => {
                const completed = isCompleted(index);
                const active = isActive(index);
                return (
                  <div key={step.title} className="relative flex flex-1 flex-col items-center text-center">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full border-2 text-sm font-semibold ${
                        completed
                          ? 'border-brand-blue bg-brand-blue text-slate-900'                           : active
                            ? 'border-brand-blue bg-brand-green text-white shadow-[0_0_0_4px_rgba(170,224,250,0.25)]'
                            : 'border-white/25 bg-white/10 text-white/80'
                      }`}
                    >
                      {completed ? '\u2713' : index + 1}
                    </div>
                    <div className="mt-3 max-w-27.5">
                      <p className={`text-sm font-semibold ${active ? 'text-white' : 'text-white/80'}`}>{step.title}</p>
                      <p className="mt-1 text-[11px] leading-5 text-white/70">{step.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <div className="rounded-xl border border-border bg-surface-secondary p-6 shadow-sm sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-green">{steps[currentStep].title}</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-foreground">
                  {currentStep === 0 && 'Applicant details'}
                  {currentStep === 1 && 'Academic qualifications'}
                  {currentStep === 2 && 'Professional referees'}
                  {currentStep === 3 && 'Previous project experience'}
                  {currentStep === 4 && 'Supporting documents'}
                  {currentStep === 5 && 'Payment details'}
                </h2>
              </div>
              <div className="rounded-full bg-brand-green px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                {steps[currentStep].subtitle}
              </div>
            </div>

            <div className="mt-8">{renderStepContent()}</div>

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
              {savingText ? (
                <div className="flex items-center gap-2 text-sm font-semibold text-brand-green">
                  <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  Saving
                </div>
              ) : (
                <button
                  type="button"
                  onClick={handlePrevious}
                  className="rounded-xl border border-border bg-surface px-6 py-3 font-semibold text-foreground transition hover:border-brand-green hover:text-brand-green"
                >
                  Previous Step
                </button>
              )}
              <button
                type="button"
                onClick={currentStep === steps.length - 1 ? handleSubmit : handleNext}
                disabled={!!savingText}
                className="rounded-xl bg-brand-green px-6 py-3 font-bold text-white transition-all duration-200 hover:scale-[1.01] hover:bg-brand-green/90 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {currentStep === steps.length - 1 ? 'Submit Application' : 'Save and Continue'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
