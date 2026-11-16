'use client';

import { useState, useEffect } from 'react';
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

const nationalities = [
  'Ugandan',
  'Kenyan',
  'Tanzanian',
  'Rwandan',
  'South Sudanese',
  'Burundian',
  'Congolese',
  'Other',
];

const ugandaDistricts = [
  'Kampala',
  'Wakiso',
  'Mukono',
  'Jinja',
  'Gulu',
  'Mbarara',
  'Arua',
  'Fort Portal',
  'Mbale',
  'Lira',
  'Masaka',
  'Hoima',
  'Entebbe',
  'Other',
];

export default function ApplicationRoutePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  // Step 0 — Applicant Details
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [nationality, setNationality] = useState('Ugandan');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [physicalAddress, setPhysicalAddress] = useState('Kampala');
  const [idMethod, setIdMethod] = useState<IdMethod>('NID');
  const [idNumber, setIdNumber] = useState('');
  const [specialization, setSpecialization] = useState('EIA');
  const [role, setRole] = useState<Role>('Team Member');

  // Step 1 — Academic (expandable & auto-retracting)
  const [qualifications, setQualifications] = useState<Qualification[]>([
    { id: 1, awardName: '', degree: '', institution: '', graduationYear: '', evidenceName: '' },
  ]);
  const [expandedQualId, setExpandedQualId] = useState<number | null>(1);
  const [savingText, setSavingText] = useState('');
  const [savedBadge, setSavedBadge] = useState(false);

  // Step 2 — Referees
  const [referees, setReferees] = useState<Referee[]>([
    { id: 1, name: '', address: '', telephone: '', email: '', recommendationName: '' },
    { id: 2, name: '', address: '', telephone: '', email: '', recommendationName: '' },
  ]);

  // Step 3 — Experience (expandable, min 5 required)
  const [projects, setProjects] = useState<Project[]>([
    { id: 1, name: '', completionYear: '', certificateNumber: '', abstractName: '' },
  ]);
  const [expandedProjectId, setExpandedProjectId] = useState<number | null>(1);

  // Step 4 — Documents
  const [idDocName, setIdDocName] = useState('');
  const [cvName, setCvName] = useState('');
  const [qualDocNames, setQualDocNames] = useState<Record<number, string>>({});
  const [otherDocsName, setOtherDocsName] = useState('');

  // Step 5 — Payment
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Mobile Money');
  const [mobileMoneyPhone, setMobileMoneyPhone] = useState('');

  // Draft persistence
  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem('uia_app_draft');
      if (savedDraft) {
        const parsed = JSON.parse(savedDraft);
        if (parsed.fullName) setFullName(parsed.fullName);
        if (parsed.email) setEmail(parsed.email);
        if (parsed.phone) setPhone(parsed.phone);
        if (parsed.nationality) setNationality(parsed.nationality);
        if (parsed.physicalAddress) setPhysicalAddress(parsed.physicalAddress);
        if (parsed.idMethod) setIdMethod(parsed.idMethod);
        if (parsed.idNumber) setIdNumber(parsed.idNumber);
        if (parsed.specialization) setSpecialization(parsed.specialization);
        if (parsed.role) setRole(parsed.role);
        if (parsed.qualifications?.length) setQualifications(parsed.qualifications);
        if (parsed.projects?.length) setProjects(parsed.projects);
      }
    } catch {
      // ignore draft parse error
    }
  }, []);

  const saveDraftLocally = () => {
    try {
      const draftData = {
        fullName,
        email,
        phone,
        nationality,
        physicalAddress,
        idMethod,
        idNumber,
        specialization,
        role,
        qualifications,
        projects,
      };
      localStorage.setItem('uia_app_draft', JSON.stringify(draftData));
    } catch {
      // ignore storage error
    }
  };

  const handleNext = () => {
    setSavingText('Saving\u2026');
    saveDraftLocally();
    setTimeout(() => {
      setSavingText('');
      setSavedBadge(true);
      setTimeout(() => setSavedBadge(false), 2000);
      setCurrentStep((prev) => {
        const nextStep = Math.min(prev + 1, steps.length - 1);
        if (nextStep === 5 && !mobileMoneyPhone && phone) {
          setMobileMoneyPhone(phone);
        }
        return nextStep;
      });
      window.scrollTo({ top: 120, behavior: 'smooth' });
    }, 350);
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  const handleSubmit = () => {
    setSubmitted(true);
    try {
      localStorage.removeItem('uia_app_draft');
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addQualification = () => {
    const newId = Date.now();
    setExpandedQualId(newId); // auto-retracts others by setting this single expanded ID
    setQualifications((prev) => [
      ...prev,
      { id: newId, awardName: '', degree: '', institution: '', graduationYear: '', evidenceName: '' },
    ]);
  };

  const toggleQualification = (id: number) => {
    setExpandedQualId((prev) => (prev === id ? null : id));
  };

  const updateQualification = (id: number, field: keyof Qualification, value: string) => {
    setQualifications((prev) => prev.map((q) => (q.id === id ? { ...q, [field]: value } : q)));
  };

  const addProject = () => {
    const newId = Date.now();
    setExpandedProjectId(newId); // auto-retracts others
    setProjects((prev) => [
      ...prev,
      { id: newId, name: '', completionYear: '', certificateNumber: '', abstractName: '' },
    ]);
  };

  const toggleProject = (id: number) => {
    setExpandedProjectId((prev) => (prev === id ? null : id));
  };

  const updateProject = (id: number, field: keyof Project, value: string) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const removeQualification = (id: number) => {
    if (qualifications.length <= 1) return;
    setQualifications((prev) => prev.filter((q) => q.id !== id));
  };

  const removeProject = (id: number) => {
    if (projects.length <= 1) return;
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const updateReferee = (id: number, field: keyof Referee, value: string) => {
    setReferees((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  if (submitted) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="overflow-hidden rounded-xl border border-brand-green/20 bg-surface shadow-lg">
          <div className="bg-brand-green p-10 text-center text-white sm:p-12">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white text-brand-green">
              <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h1 className="mt-6 text-3xl font-black tracking-tight sm:text-4xl">Application Submitted</h1>
            <p className="mx-auto mt-4 max-w-lg text-base leading-8 text-white/90">
              Thank you, <span className="font-bold text-white">{fullName || 'Applicant'}</span>. Your membership application has been received successfully.
            </p>
          </div>

          <div className="space-y-6 p-8 sm:p-10">
            <div className="rounded-xl border border-brand-green/20 bg-brand-sky-light/20 p-6 dark:bg-brand-green/20">
              <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-green dark:text-white">What happens next?</h2>
              <ul className="mt-4 space-y-4 text-sm leading-7 text-foreground">
                <li className="flex items-start gap-3">
                  <svg className="mt-1 h-5 w-5 shrink-0 text-brand-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span><strong className="text-brand-green dark:text-white">Review period:</strong> The membership committee will review your application within 3&ndash;5 business days.</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="mt-1 h-5 w-5 shrink-0 text-brand-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                  <span><strong className="text-brand-green dark:text-white">Status update:</strong> You will receive an email notification once a decision has been made.</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="mt-1 h-5 w-5 shrink-0 text-brand-green" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span><strong className="text-brand-green dark:text-white">Secure record:</strong> Your credentials are registered in the association database.</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full bg-brand-green px-8 py-3.5 font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
              >
                Return to Home Page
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
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Dr. Jane Nakato"
                  className="w-full rounded-xl border border-border bg-surface p-3.5 text-sm text-foreground outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/30"
                />
              </label>
              <label className="space-y-2 text-sm font-semibold text-foreground">
                <span>Email Address *</span>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane.nakato@example.org"
                  type="email"
                  className="w-full rounded-xl border border-border bg-surface p-3.5 text-sm text-foreground outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/30"
                />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-foreground">
                <span>Phone Number *</span>
                <input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0772 000 000"
                  className="w-full rounded-xl border border-border bg-surface p-3.5 text-sm text-foreground outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/30"
                />
              </label>

              {/* Older Demographic Friendly: Nationality Select Dropdown */}
              <label className="space-y-2 text-sm font-semibold text-foreground">
                <span>Nationality * (Select from list)</span>
                <select
                  value={nationality}
                  onChange={(e) => setNationality(e.target.value)}
                  className="w-full rounded-xl border border-border bg-surface p-3.5 text-sm text-foreground outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/30"
                >
                  {nationalities.map((nat) => (
                    <option key={nat} value={nat}>{nat}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-foreground">
                <span>Date of Birth</span>
                <input
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  type="date"
                  className="w-full rounded-xl border border-border bg-surface p-3.5 text-sm text-foreground outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/30"
                />
              </label>

              {/* Older Demographic Friendly: District/Region Select Dropdown */}
              <label className="space-y-2 text-sm font-semibold text-foreground">
                <span>Physical Address / Primary District *</span>
                <select
                  value={physicalAddress}
                  onChange={(e) => setPhysicalAddress(e.target.value)}
                  className="w-full rounded-xl border border-border bg-surface p-3.5 text-sm text-foreground outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/30"
                >
                  {ugandaDistricts.map((dst) => (
                    <option key={dst} value={dst}>{dst}</option>
                  ))}
                </select>
              </label>
            </div>

            <div className="rounded-xl border border-border bg-surface-secondary p-5">
              <p className="text-sm font-semibold text-foreground">Identification Method *</p>
              <div className="mt-3 flex flex-wrap gap-3">
                {(['NID', 'Passport'] as IdMethod[]).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setIdMethod(method)}
                    className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                      idMethod === method
                        ? 'border-brand-green bg-brand-green text-white shadow-sm'
                        : 'border-border bg-surface text-foreground hover:border-brand-green'
                    }`}
                  >
                    {method === 'NID' ? 'National ID (NID)' : 'Passport'}
                  </button>
                ))}
              </div>
              <label className="mt-4 flex flex-col gap-2 text-sm font-semibold text-foreground">
                <span>{idMethod} Number *</span>
                <input
                  value={idNumber}
                  onChange={(e) => setIdNumber(e.target.value)}
                  placeholder={`Enter your ${idMethod === 'NID' ? 'CM...' : 'Passport'} number`}
                  className="w-full rounded-xl border border-border bg-surface p-3.5 text-sm outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/30"
                />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-foreground">
                <span>Primary Specialization *</span>
                <select
                  value={specialization}
                  onChange={(e) => setSpecialization(e.target.value)}
                  className="w-full rounded-xl border border-border bg-surface p-3.5 text-sm text-foreground outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/30"
                >
                  <option value="EIA">EIA (Environmental Impact Assessment)</option>
                  <option value="EA">EA (Environmental Audit)</option>
                </select>
              </label>

              <div className="rounded-xl border border-border bg-surface-secondary p-4">
                <p className="text-sm font-semibold text-foreground">Preferred Position *</p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {(['Team Leader', 'Team Member'] as Role[]).map((roleOption) => (
                    <button
                      key={roleOption}
                      type="button"
                      onClick={() => setRole(roleOption)}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                        role === roleOption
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
          </div>
        );

      /* ---- Step 1: Academic Qualifications (Expandable & Auto-Retracting) ---- */
      case 1:
        return (
          <div className="space-y-4" style={{ animation: 'fadeIn 220ms ease-out' }}>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Add one or more academic qualifications. Expanding an entry automatically collapses the others.
            </p>
            {qualifications.map((qual, index) => {
              const isExpanded = expandedQualId === qual.id;
              return (
                <div key={qual.id} className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
                  <button
                    type="button"
                    onClick={() => toggleQualification(qual.id)}
                    className="flex w-full items-center justify-between p-4 text-left font-semibold text-foreground transition hover:bg-surface-secondary"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-green/15 text-xs font-bold text-brand-green dark:bg-brand-green/30 dark:text-white">
                        {index + 1}
                      </span>
                      <span>
                        {qual.awardName || `Qualification #${index + 1}`}
                      </span>
                      {qual.degree && (
                        <span className="rounded-full bg-brand-sky-light px-2.5 py-0.5 text-xs text-brand-sky">
                          {qual.degree}
                        </span>
                      )}
                    </div>
                    <svg
                      className={`h-5 w-5 text-slate-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-border bg-surface-secondary p-5 grid gap-4 md:grid-cols-2">
                      <label className="space-y-1 text-sm font-semibold text-foreground md:col-span-2">
                        <span>Name of Award *</span>
                        <input
                          value={qual.awardName}
                          onChange={(e) => updateQualification(qual.id, 'awardName', e.target.value)}
                          placeholder="e.g. Bachelor of Science in Environmental Science"
                          className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none transition focus:border-brand-green"
                        />
                      </label>
                      <label className="space-y-1 text-sm font-semibold text-foreground">
                        <span>Degree Obtained *</span>
                        <select
                          value={qual.degree}
                          onChange={(e) => updateQualification(qual.id, 'degree', e.target.value as Degree)}
                          className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none transition focus:border-brand-green"
                        >
                          <option value="">Select degree level</option>
                          {degreeOptions.map((d) => (
                            <option key={d} value={d}>{d}</option>
                          ))}
                        </select>
                      </label>
                      <label className="space-y-1 text-sm font-semibold text-foreground">
                        <span>Institution Name *</span>
                        <input
                          value={qual.institution}
                          onChange={(e) => updateQualification(qual.id, 'institution', e.target.value)}
                          placeholder="Makerere University"
                          className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none transition focus:border-brand-green"
                        />
                      </label>
                      <label className="space-y-1 text-sm font-semibold text-foreground">
                        <span>Graduation Year</span>
                        <input
                          value={qual.graduationYear}
                          onChange={(e) => updateQualification(qual.id, 'graduationYear', e.target.value)}
                          placeholder="2023"
                          className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none transition focus:border-brand-green"
                        />
                      </label>
                      <label className="space-y-1 text-sm font-semibold text-foreground">
                        <span>Evidence Attachment</span>
                        <input
                          type="file"
                          onChange={(e) => updateQualification(qual.id, 'evidenceName', e.target.files?.[0]?.name || '')}
                          className="w-full text-xs text-foreground file:mr-3 file:rounded-full file:border-0 file:bg-brand-green file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-white"
                        />
                        {qual.evidenceName && <p className="mt-1 text-xs font-medium text-brand-green">{qual.evidenceName}</p>}
                      </label>
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={addQualification}
              className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-brand-green/40 bg-surface px-6 py-3 text-sm font-semibold text-brand-green transition hover:bg-surface-secondary"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Another Qualification
            </button>
          </div>
        );

      /* ---- Step 2: Referees ---- */
      case 2:
        return (
          <div className="space-y-5" style={{ animation: 'fadeIn 220ms ease-out' }}>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Provide details and attach recommendation letters for two professional referees.
            </p>
            {referees.map((referee, index) => (
              <div key={referee.id} className="rounded-xl border border-border bg-surface p-5 shadow-sm">
                <p className="text-sm font-bold text-brand-green dark:text-white">Referee {index + 1}</p>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <label className="space-y-1.5 text-sm font-semibold text-foreground">
                    <span>Full Name *</span>
                    <input
                      value={referee.name}
                      onChange={(e) => updateReferee(referee.id, 'name', e.target.value)}
                      placeholder={`Referee ${index + 1} Name`}
                      className="w-full rounded-xl border border-border bg-surface-secondary p-3 text-sm outline-none transition focus:border-brand-green"
                    />
                  </label>
                  <label className="space-y-1.5 text-sm font-semibold text-foreground">
                    <span>Physical / Work Address *</span>
                    <input
                      value={referee.address}
                      onChange={(e) => updateReferee(referee.id, 'address', e.target.value)}
                      placeholder="Physical address or organization"
                      className="w-full rounded-xl border border-border bg-surface-secondary p-3 text-sm outline-none transition focus:border-brand-green"
                    />
                  </label>
                  <label className="space-y-1.5 text-sm font-semibold text-foreground">
                    <span>Telephone *</span>
                    <input
                      value={referee.telephone}
                      onChange={(e) => updateReferee(referee.id, 'telephone', e.target.value)}
                      placeholder="0752 000 000"
                      className="w-full rounded-xl border border-border bg-surface-secondary p-3 text-sm outline-none transition focus:border-brand-green"
                    />
                  </label>
                  <label className="space-y-1.5 text-sm font-semibold text-foreground">
                    <span>Email Address *</span>
                    <input
                      value={referee.email}
                      onChange={(e) => updateReferee(referee.id, 'email', e.target.value)}
                      placeholder="referee@example.org"
                      type="email"
                      className="w-full rounded-xl border border-border bg-surface-secondary p-3 text-sm outline-none transition focus:border-brand-green"
                    />
                  </label>
                  <label className="space-y-1.5 text-sm font-semibold text-foreground md:col-span-2">
                    <span>Recommendation Letter (PDF/Doc) *</span>
                    <input
                      type="file"
                      onChange={(e) => updateReferee(referee.id, 'recommendationName', e.target.files?.[0]?.name || '')}
                      className="w-full text-xs text-foreground file:mr-3 file:rounded-full file:border-0 file:bg-brand-green file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-white"
                    />
                    {referee.recommendationName && (
                      <p className="mt-1 text-xs font-medium text-brand-green">{referee.recommendationName}</p>
                    )}
                  </label>
                </div>
              </div>
            ))}
          </div>
        );

      /* ---- Step 3: Experience (Expandable, Auto-Retracting, Min 5 Projects Counter) ---- */
      case 3:
        return (
          <div className="space-y-4" style={{ animation: 'fadeIn 220ms ease-out' }}>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Attach previous projects you participated in. Minimum of 5 projects required.
              </p>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold ${
                  projects.length >= 5
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200'
                    : 'bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-200'
                }`}
              >
                {projects.length >= 5 ? '✓' : '⚠'} {projects.length} / 5 Minimum Projects Added
              </span>
            </div>

            {projects.map((proj, index) => {
              const isExpanded = expandedProjectId === proj.id;
              return (
                <div key={proj.id} className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
                  <button
                    type="button"
                    onClick={() => toggleProject(proj.id)}
                    className="flex w-full items-center justify-between p-4 text-left font-semibold text-foreground transition hover:bg-surface-secondary"
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-green/15 text-xs font-bold text-brand-green dark:bg-brand-green/30 dark:text-white">
                        {index + 1}
                      </span>
                      <span>{proj.name || `Project #${index + 1}`}</span>
                      {proj.completionYear && (
                        <span className="rounded-full bg-brand-sky-light px-2.5 py-0.5 text-xs text-brand-sky">
                          {proj.completionYear}
                        </span>
                      )}
                    </div>
                    <svg
                      className={`h-5 w-5 text-slate-400 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-border bg-surface-secondary p-5 grid gap-4 md:grid-cols-2">
                      <label className="space-y-1 text-sm font-semibold text-foreground md:col-span-2">
                        <span>Name of Project *</span>
                        <input
                          value={proj.name}
                          onChange={(e) => updateProject(proj.id, 'name', e.target.value)}
                          placeholder="e.g. EIA for Kampala Industrial Park Infrastructure"
                          className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none transition focus:border-brand-green"
                        />
                      </label>
                      <label className="space-y-1 text-sm font-semibold text-foreground">
                        <span>Year of Completion *</span>
                        <input
                          value={proj.completionYear}
                          onChange={(e) => updateProject(proj.id, 'completionYear', e.target.value)}
                          placeholder="2024"
                          className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none transition focus:border-brand-green"
                        />
                      </label>
                      <label className="space-y-1 text-sm font-semibold text-foreground">
                        <span>NEMA Certificate Number *</span>
                        <input
                          value={proj.certificateNumber}
                          onChange={(e) => updateProject(proj.id, 'certificateNumber', e.target.value)}
                          placeholder="NEMA/EIA/2024/098"
                          className="w-full rounded-xl border border-border bg-surface p-3 text-sm outline-none transition focus:border-brand-green"
                        />
                      </label>
                      <label className="space-y-1 text-sm font-semibold text-foreground md:col-span-2">
                        <span>Abstract / Summary Document (PDF) *</span>
                        <input
                          type="file"
                          accept=".pdf"
                          onChange={(e) => updateProject(proj.id, 'abstractName', e.target.files?.[0]?.name || '')}
                          className="w-full text-xs text-foreground file:mr-3 file:rounded-full file:border-0 file:bg-brand-green file:px-3.5 file:py-2 file:text-xs file:font-semibold file:text-white"
                        />
                        {proj.abstractName && (
                          <p className="mt-1 text-xs font-medium text-brand-green">{proj.abstractName}</p>
                        )}
                      </label>
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={addProject}
              className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-brand-green/40 bg-surface px-6 py-3 text-sm font-semibold text-brand-green transition hover:bg-surface-secondary"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Project ({projects.length} added)
            </button>
          </div>
        );

      /* ---- Step 4: Supporting Documents (Dynamic slots based on Step 0 ID & Step 1 Qualifications) ---- */
      case 4:
        return (
          <div className="space-y-4" style={{ animation: 'fadeIn 220ms ease-out' }}>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Upload certified copies of your identification, CV, and certificates matching your submitted qualifications.
            </p>
            <div className="grid gap-4 md:grid-cols-2">
              {/* Dynamic Identification Slot */}
              <label className="cursor-pointer rounded-xl border-2 border-dashed border-brand-green/30 bg-surface p-5 transition hover:border-brand-green">
                <div className="flex min-h-28 flex-col justify-between">
                  <div>
                    <p className="text-sm font-bold text-brand-green dark:text-white">
                      1. {idMethod === 'NID' ? 'National ID Document' : 'Passport Document'}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Clear certified copy of your selected {idMethod === 'NID' ? 'National ID card' : 'Passport'}
                    </p>
                  </div>
                  <div className="mt-4 rounded-lg bg-surface-secondary border border-border p-2.5 text-xs font-bold text-foreground">
                    {idDocName || 'Click to select file'}
                  </div>
                </div>
                <input type="file" className="sr-only" onChange={(e) => setIdDocName(e.target.files?.[0]?.name || '')} />
              </label>

              {/* CV / Resume Slot */}
              <label className="cursor-pointer rounded-xl border-2 border-dashed border-brand-green/30 bg-surface p-5 transition hover:border-brand-green">
                <div className="flex min-h-28 flex-col justify-between">
                  <div>
                    <p className="text-sm font-bold text-brand-green dark:text-white">2. Detailed Curriculum Vitae (CV)</p>
                    <p className="mt-1 text-xs text-slate-500">Recent signed professional profile & work history</p>
                  </div>
                  <div className="mt-4 rounded-lg bg-surface-secondary border border-border p-2.5 text-xs font-bold text-foreground">
                    {cvName || 'Click to select file'}
                  </div>
                </div>
                <input type="file" className="sr-only" onChange={(e) => setCvName(e.target.files?.[0]?.name || '')} />
              </label>

              {/* Dynamic Qualification Certificates matching Step 1 entries */}
              {qualifications.map((qual, idx) => (
                <label key={qual.id} className="cursor-pointer rounded-xl border-2 border-dashed border-brand-green/30 bg-surface p-5 transition hover:border-brand-green">
                  <div className="flex min-h-28 flex-col justify-between">
                    <div>
                      <p className="text-sm font-bold text-brand-green dark:text-white">
                        {idx + 3}. Certified Certificate: {qual.awardName || `Qualification #${idx + 1}`}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">Certified copy of degree / diploma award</p>
                    </div>
                    <div className="mt-4 rounded-lg bg-surface-secondary border border-border p-2.5 text-xs font-bold text-foreground">
                      {qualDocNames[qual.id] || 'Click to select file'}
                    </div>
                  </div>
                  <input
                    type="file"
                    className="sr-only"
                    onChange={(e) =>
                      setQualDocNames((prev) => ({ ...prev, [qual.id]: e.target.files?.[0]?.name || '' }))
                    }
                  />
                </label>
              ))}

              {/* Other Documents */}
              <label className="cursor-pointer rounded-xl border-2 border-dashed border-brand-green/30 bg-surface p-5 transition hover:border-brand-green">
                <div className="flex min-h-28 flex-col justify-between">
                  <div>
                    <p className="text-sm font-bold text-brand-green dark:text-white">Other Supporting Files</p>
                    <p className="mt-1 text-xs text-slate-500">Additional relevant certificates or awards</p>
                  </div>
                  <div className="mt-4 rounded-lg bg-surface-secondary border border-border p-2.5 text-xs font-bold text-foreground">
                    {otherDocsName || 'Click to select file'}
                  </div>
                </div>
                <input type="file" className="sr-only" onChange={(e) => setOtherDocsName(e.target.files?.[0]?.name || '')} />
              </label>
            </div>
          </div>
        );

      /* ---- Step 5: Payment (Fee Summary & Brand Logos) ---- */
      case 5:
        return (
          <div className="space-y-6" style={{ animation: 'fadeIn 220ms ease-out' }}>
            {/* Fee Breakdown Summary */}
            <div className="rounded-xl bg-brand-green p-6 text-white shadow-md">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/80">Membership Fee Review</p>
                  <h3 className="mt-1 text-2xl font-black">UGX 350,000 Total</h3>
                </div>
                <span className="mt-3 inline-block rounded-full bg-white/20 px-4 py-1.5 text-xs font-semibold backdrop-blur sm:mt-0">
                  Annual Professional Registration
                </span>
              </div>

              <div className="mt-5 grid gap-3 border-t border-white/20 pt-4 text-xs text-white/90 sm:grid-cols-3">
                <div>
                  <p className="text-white/60">Application Processing Fee</p>
                  <p className="text-base font-bold">UGX 150,000</p>
                </div>
                <div>
                  <p className="text-white/60">Annual Membership Subscription</p>
                  <p className="text-base font-bold">UGX 200,000</p>
                </div>
                <div>
                  <p className="text-white/60">Validity</p>
                  <p className="text-base font-bold">12 Months (2025/2026)</p>
                </div>
              </div>
            </div>

            <p className="text-sm font-semibold text-foreground">Select Payment Channel:</p>

            <div className="grid gap-4 lg:grid-cols-2">
              {/* Mobile Money Channel with Official MTN & Airtel Badges */}
              <button
                type="button"
                onClick={() => setPaymentMethod('Mobile Money')}
                className={`rounded-xl border p-5 text-left transition ${
                  paymentMethod === 'Mobile Money'
                    ? 'border-brand-green bg-brand-green/10 shadow-md ring-2 ring-brand-green'
                    : 'border-border bg-surface hover:border-brand-green'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      {/* MTN Logo */}
                      <span className="flex h-8 w-12 items-center justify-center rounded bg-[#FFCC00] font-black text-black text-[11px] tracking-tighter">
                        MTN
                      </span>
                      {/* Airtel Logo */}
                      <span className="flex h-8 w-12 items-center justify-center rounded bg-[#E30613] font-black text-white text-[10px] tracking-tighter">
                        airtel
                      </span>
                    </div>
                    <span className="text-sm font-bold text-foreground">Mobile Money</span>
                  </div>
                  <span className="rounded-full bg-brand-sky-light px-3 py-1 text-xs font-semibold text-brand-sky">
                    {paymentMethod === 'Mobile Money' ? 'Selected ✓' : 'Instant'}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-6 text-slate-600 dark:text-slate-400">
                  Instant prompt pushed directly to your phone for MTN Mobile Money or Airtel Money.
                </p>
              </button>

              {/* Card Payment Channel with Visa & Mastercard Badges */}
              <button
                type="button"
                onClick={() => setPaymentMethod('Card Checkout')}
                className={`rounded-xl border p-5 text-left transition ${
                  paymentMethod === 'Card Checkout'
                    ? 'border-brand-green bg-brand-green/10 shadow-md ring-2 ring-brand-green'
                    : 'border-border bg-surface hover:border-brand-green'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      {/* Visa Badge */}
                      <span className="flex h-8 w-12 items-center justify-center rounded bg-[#1A1F71] font-black text-white text-[11px]">
                        VISA
                      </span>
                      {/* Mastercard Badge */}
                      <span className="flex h-8 w-12 items-center justify-center rounded bg-black font-black text-white text-[9px]">
                        MC
                      </span>
                    </div>
                    <span className="text-sm font-bold text-foreground">Credit / Debit Card</span>
                  </div>
                  <span className="rounded-full bg-brand-sky-light px-3 py-1 text-xs font-semibold text-brand-sky">
                    {paymentMethod === 'Card Checkout' ? 'Selected ✓' : 'Secure'}
                  </span>
                </div>
                <p className="mt-3 text-xs leading-6 text-slate-600 dark:text-slate-400">
                  Protected card gateway supporting international and local Visa and Mastercard.
                </p>
              </button>
            </div>

            {paymentMethod === 'Mobile Money' && (
              <div className="rounded-xl border border-brand-green/30 bg-surface p-5 shadow-sm" style={{ animation: 'fadeIn 220ms ease-out' }}>
                <label className="space-y-2 text-sm font-semibold text-foreground">
                  <span>Mobile Money Phone Number for Payment Request *</span>
                  <input
                    value={mobileMoneyPhone}
                    onChange={(e) => setMobileMoneyPhone(e.target.value)}
                    placeholder="e.g. 0772 123 456"
                    className="w-full rounded-xl border border-border bg-surface-secondary p-3.5 text-sm text-foreground outline-none transition focus:border-brand-green"
                  />
                </label>
                <p className="mt-2 text-xs text-slate-500">A PIN prompt will appear on this phone number to complete payment.</p>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-md">
        {/* Header Header Banner */}
        <div className="bg-brand-green p-6 text-white sm:p-8">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-white/80">
                Uganda Association for Impact Assessment
              </p>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Professional Membership Application
              </h1>
            </div>
            <div className="rounded-full bg-white/15 px-4 py-2 text-xs font-bold backdrop-blur">
              Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}
            </div>
          </div>

          {/* Stepper Bar */}
          <div className="mt-8 grid grid-cols-6 gap-2">
            {steps.map((step, idx) => {
              const active = isActive(idx);
              const completed = isCompleted(idx);
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => {
                    if (idx < currentStep) setCurrentStep(idx);
                  }}
                  disabled={idx > currentStep}
                  className="flex flex-col items-center text-center group disabled:cursor-not-allowed"
                >
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold transition ${
                      completed
                        ? 'bg-white text-brand-green'
                        : active
                          ? 'bg-brand-green text-white shadow-md ring-2 ring-white'
                          : 'bg-white/20 text-white/70'
                    }`}
                  >
                    {completed ? '✓' : idx + 1}
                  </div>
                  <span className={`mt-2 hidden text-[11px] font-semibold sm:block ${active ? 'text-white' : 'text-white/70'}`}>
                    {step.title}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Content Box */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="text-xl font-bold text-foreground">
              {steps[currentStep].title} &mdash; <span className="text-sm font-normal text-slate-500">{steps[currentStep].subtitle}</span>
            </h2>

            {savedBadge && (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800 dark:bg-emerald-900/60 dark:text-emerald-200">
                Information Saved ✓
              </span>
            )}
          </div>

          <div className="mt-6">{renderStepContent()}</div>

          {/* Navigation Action Footer */}
          <div className="mt-8 flex flex-col-reverse gap-3 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            {currentStep > 0 ? (
              <button
                type="button"
                onClick={handlePrevious}
                className="rounded-full border border-border bg-surface px-6 py-3 text-sm font-semibold text-foreground transition hover:bg-surface-secondary"
              >
                Previous Step
              </button>
            ) : (
              <div />
            )}

            <button
              type="button"
              onClick={currentStep === steps.length - 1 ? handleSubmit : handleNext}
              disabled={!!savingText}
              className="rounded-full bg-brand-green px-8 py-3.5 text-sm font-bold text-white shadow-md transition-transform duration-200 hover:scale-[1.02] disabled:opacity-50"
            >
              {savingText
                ? savingText
                : currentStep === steps.length - 1
                  ? 'Submit Application'
                  : 'Save and Continue'}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
