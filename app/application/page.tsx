'use client';

import { useState } from 'react';

type Role = 'Team Leader' | 'Team Member';
type PaymentMethod = 'Mobile Money' | 'Card Checkout';

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  specialization: string;
  role: Role;
  degree: string;
  institution: string;
  graduationYear: string;
  refereeOneName: string;
  refereeOneOrganization: string;
  refereeOneEmail: string;
  refereeOnePhone: string;
  refereeTwoName: string;
  refereeTwoOrganization: string;
  refereeTwoEmail: string;
  refereeTwoPhone: string;
};

const steps = [
  { title: 'Details', subtitle: 'Applicant profile' },
  { title: 'Academic', subtitle: 'Qualifications' },
  { title: 'Referees', subtitle: 'Professional endorsements' },
  { title: 'Documents', subtitle: 'Supporting files' },
  { title: 'Payment', subtitle: 'Fee review' },
];

const initialFormState: FormState = {
  fullName: '',
  email: '',
  phone: '',
  specialization: '',
  role: 'Team Member',
  degree: '',
  institution: '',
  graduationYear: '',
  refereeOneName: '',
  refereeOneOrganization: '',
  refereeOneEmail: '',
  refereeOnePhone: '',
  refereeTwoName: '',
  refereeTwoOrganization: '',
  refereeTwoEmail: '',
  refereeTwoPhone: '',
};

export default function ApplicationRoutePage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState<FormState>(initialFormState);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Mobile Money');
  const [documents, setDocuments] = useState({ cv: '', nationalId: '', certificate: '' });
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: keyof FormState, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const handlePrevious = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (submitted) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        <div className="overflow-hidden rounded-[2.5rem] border border-emerald-900/10 bg-white shadow-[0_30px_100px_rgba(4,34,24,0.08)]">
          <div className="bg-emerald-950 p-10 text-center text-white sm:p-12 lg:p-14">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-400">
              <svg className="h-8 w-8 text-emerald-950" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
            <h1 className="mt-6 text-3xl font-black tracking-tight sm:text-4xl">Application Submitted</h1>
            <p className="mx-auto mt-4 max-w-lg text-base leading-8 text-emerald-100/80">
              Thank you, <span className="font-semibold text-amber-400">{formData.fullName || 'Applicant'}</span>. Your membership application has been received successfully.
            </p>
          </div>

          <div className="space-y-5 p-8 sm:p-10 lg:p-12">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-6">
              <h2 className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-800">What happens next?</h2>
              <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-700">
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span><strong className="text-emerald-950">Review period:</strong> The membership committee will review your application within 3&ndash;5 business days.</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
                  </svg>
                  <span><strong className="text-emerald-950">Status update:</strong> You will receive an email notification once a decision has been made on your application.</span>
                </li>
                <li className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                  <span><strong className="text-emerald-950">Secure access:</strong> Your credentials and documents are handled with strict confidentiality in line with our data policy.</span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href="/"
                className="inline-block rounded-xl bg-emerald-950 px-8 py-4 text-center font-extrabold text-white shadow-lg transition-all duration-200 hover:bg-emerald-900 hover:shadow-xl active:scale-[0.98]"
              >
                Return Home
              </a>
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
      case 0:
        return (
          <div className="space-y-6" style={{ animation: 'fadeIn 220ms ease-out' }}>
            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                <span>Full Name</span>
                <input
                  value={formData.fullName}
                  onChange={(event) => updateField('fullName', event.target.value)}
                  placeholder="Jane Nakato"
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-800"
                />
              </label>
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                <span>Email Address</span>
                <input
                  value={formData.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  placeholder="jane@example.org"
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-800"
                />
              </label>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                <span>Phone Number</span>
                <input
                  value={formData.phone}
                  onChange={(event) => updateField('phone', event.target.value)}
                  placeholder="0772 000 000"
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-800"
                />
              </label>
              <label className="space-y-2 text-sm font-semibold text-slate-700">
                <span>Specialization</span>
                <input
                  value={formData.specialization}
                  onChange={(event) => updateField('specialization', event.target.value)}
                  placeholder="Environmental Assessment"
                  className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-800"
                />
              </label>
            </div>

            <div className="rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
              <p className="text-sm font-semibold text-emerald-950">Preferred Role</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {(['Team Leader', 'Team Member'] as Role[]).map((roleOption) => {
                  const isSelected = formData.role === roleOption;
                  return (
                    <button
                      key={roleOption}
                      type="button"
                      onClick={() => updateField('role', roleOption)}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                        isSelected
                          ? 'border-emerald-900 bg-emerald-950 text-white shadow-sm'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-400'
                      }`}
                    >
                      {roleOption}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        );
      case 1:
        return (
          <div className="grid gap-5 md:grid-cols-2" style={{ animation: 'fadeIn 220ms ease-out' }}>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              <span>Degree Obtained</span>
              <input
                value={formData.degree}
                onChange={(event) => updateField('degree', event.target.value)}
                placeholder="Master of Science"
                className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-800"
              />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700">
              <span>Institution</span>
              <input
                value={formData.institution}
                onChange={(event) => updateField('institution', event.target.value)}
                placeholder="Makerere University"
                className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-800"
              />
            </label>
            <label className="space-y-2 text-sm font-semibold text-slate-700 md:col-span-2">
              <span>Graduation Year</span>
              <input
                value={formData.graduationYear}
                onChange={(event) => updateField('graduationYear', event.target.value)}
                placeholder="2023"
                className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-800"
              />
            </label>
          </div>
        );
      case 2:
        return (
          <div className="space-y-5" style={{ animation: 'fadeIn 220ms ease-out' }}>
            {[
              { label: 'Referee 1', name: 'refereeOneName', organization: 'refereeOneOrganization', email: 'refereeOneEmail', phone: 'refereeOnePhone' },
              { label: 'Referee 2', name: 'refereeTwoName', organization: 'refereeTwoOrganization', email: 'refereeTwoEmail', phone: 'refereeTwoPhone' },
            ].map((referee, index) => (
              <div key={referee.label} className="rounded-2xl border border-slate-200 bg-slate-50/80 p-5">
                <p className="text-sm font-semibold text-emerald-950">{referee.label}</p>
                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm font-semibold text-slate-700">
                    <span>Name</span>
                    <input
                      value={formData[referee.name as keyof FormState] as string}
                      onChange={(event) => updateField(referee.name as keyof FormState, event.target.value)}
                      placeholder={`Referee ${index + 1} Name`}
                      className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-800"
                    />
                  </label>
                  <label className="space-y-2 text-sm font-semibold text-slate-700">
                    <span>Organization</span>
                    <input
                      value={formData[referee.organization as keyof FormState] as string}
                      onChange={(event) => updateField(referee.organization as keyof FormState, event.target.value)}
                      placeholder="Ministry of Water"
                      className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-800"
                    />
                  </label>
                  <label className="space-y-2 text-sm font-semibold text-slate-700">
                    <span>Email</span>
                    <input
                      value={formData[referee.email as keyof FormState] as string}
                      onChange={(event) => updateField(referee.email as keyof FormState, event.target.value)}
                      placeholder="referee@example.org"
                      className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-800"
                    />
                  </label>
                  <label className="space-y-2 text-sm font-semibold text-slate-700">
                    <span>Phone</span>
                    <input
                      value={formData[referee.phone as keyof FormState] as string}
                      onChange={(event) => updateField(referee.phone as keyof FormState, event.target.value)}
                      placeholder="0752 000 000"
                      className="w-full rounded-xl border border-slate-200 p-3 text-sm text-slate-700 outline-none transition focus:border-transparent focus:ring-2 focus:ring-emerald-800"
                    />
                  </label>
                </div>
              </div>
            ))}
          </div>
        );
      case 3:
        return (
          <div className="grid gap-4 md:grid-cols-3" style={{ animation: 'fadeIn 220ms ease-out' }}>
            {[
              { key: 'cv', label: 'CV / Resume', description: 'Upload a recent professional profile' },
              { key: 'nationalId', label: 'National ID', description: 'Clear photo of your identification document' },
              { key: 'certificate', label: 'NEMA Certificates', description: 'Relevant training or compliance evidence' },
            ].map((item) => (
              <label key={item.key} className="cursor-pointer rounded-2xl border-2 border-dashed border-emerald-200 bg-emerald-50/20 p-5 transition hover:border-emerald-400 hover:bg-emerald-50/50">
                <div className="flex min-h-35 flex-col justify-between">
                  <div>
                    <p className="text-sm font-semibold text-emerald-950">{item.label}</p>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
                  </div>
                  <div className="mt-5 rounded-xl border border-white bg-white/80 px-3 py-2 text-sm font-medium text-emerald-800">
                    {documents[item.key as keyof typeof documents] ? documents[item.key as keyof typeof documents] : 'Drop file here'}
                  </div>
                </div>
                <input
                  type="file"
                  className="sr-only"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) {
                      setDocuments((prev) => ({ ...prev, [item.key]: file.name }));
                    }
                  }}
                />
              </label>
            ))}
          </div>
        );
      case 4:
        return (
          <div className="space-y-5" style={{ animation: 'fadeIn 220ms ease-out' }}>
            <div className="rounded-3xl border border-emerald-100 bg-linear-to-br from-emerald-950 to-emerald-900 p-6 text-white">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">Checkout Preview</p>
              <h3 className="mt-3 text-2xl font-semibold">Application fee payment</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-emerald-100/90">
                Securely confirm your annual registration contribution and select your preferred East Africa-ready payment channel.
              </p>
            </div>

            <div className="grid gap-4 lg:grid-cols-2">
              {(['Mobile Money', 'Card Checkout'] as PaymentMethod[]).map((method) => {
                const isSelected = paymentMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`rounded-2xl border p-5 text-left transition ${
                      isSelected
                        ? 'border-emerald-900 bg-emerald-950 text-white shadow-sm'
                        : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-400'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-semibold">{method}</span>
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${isSelected ? 'bg-amber-400 text-emerald-950' : 'bg-emerald-50 text-emerald-800'}`}>
                        {isSelected ? 'Selected' : 'Popular'}
                      </span>
                    </div>
                    <p className={`mt-3 text-sm leading-6 ${isSelected ? 'text-emerald-100/90' : 'text-slate-600'}`}>
                      {method === 'Mobile Money'
                        ? 'Fast mobile wallet confirmation for Uganda and Kenya-based applicants.'
                        : 'Protected card checkout with instant confirmation and receipt email.'}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-semibold text-emerald-950">Processing Flags</p>
                <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-emerald-950">
                  Secure review
                </span>
              </div>
              <ul className="mt-4 space-y-3 text-sm leading-7 text-slate-700">
                <li>• Confirmation is instant for approved wallet and card submissions.</li>
                <li>• Receipts are issued immediately after successful verification.</li>
                <li>• Applicants receive a status update within the next business day.</li>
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
      <div className="overflow-hidden rounded-4xl border border-emerald-900/10 bg-white shadow-[0_30px_100px_rgba(4,34,24,0.08)]">
        <div className="border-b border-emerald-100 bg-linear-to-r from-emerald-950 to-emerald-900 p-7 text-white sm:p-10 lg:p-12">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">Membership Application</p>
              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Register as a professional impact assessment member
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-emerald-100/90">
                Complete your profile in five clear steps and begin your professional journey with the Uganda Association for Impact Assessment.
              </p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 text-sm font-semibold text-emerald-50 backdrop-blur">
              Step {currentStep + 1} of {steps.length}
            </div>
          </div>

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
                          ? 'border-amber-400 bg-amber-400 text-emerald-950'
                          : active
                            ? 'border-amber-400 bg-emerald-950 text-amber-400 shadow-[0_0_0_4px_rgba(247,201,72,0.16)]'
                            : 'border-white/25 bg-white/10 text-white/80'
                      }`}
                    >
                      {completed ? '✓' : index + 1}
                    </div>
                    <div className="mt-3 max-w-27.5">
                      <p className={`text-sm font-semibold ${active ? 'text-white' : 'text-emerald-100/80'}`}>{step.title}</p>
                      <p className="mt-1 text-[11px] leading-5 text-emerald-100/70">{step.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="p-6 sm:p-8 lg:p-10">
          <div className="rounded-[1.6rem] border border-slate-100 bg-slate-50/70 p-6 shadow-sm sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-800">{steps[currentStep].title}</p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-emerald-950">
                  {currentStep === 0 && 'Applicant details'}
                  {currentStep === 1 && 'Academic qualifications'}
                  {currentStep === 2 && 'Professional referees'}
                  {currentStep === 3 && 'Supporting documents'}
                  {currentStep === 4 && 'Payment details'}
                </h2>
              </div>
              <div className="rounded-full bg-emerald-950 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-amber-400">
                {steps[currentStep].subtitle}
              </div>
            </div>

            <div className="mt-8">{renderStepContent()}</div>

            <div className="mt-8 flex flex-col-reverse gap-3 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={handlePrevious}
                className="rounded-xl border border-slate-200 px-6 py-3 font-semibold text-slate-700 transition hover:border-emerald-400 hover:text-emerald-900"
              >
                Previous Step
              </button>
              <button
                type="button"
                onClick={currentStep === steps.length - 1 ? handleSubmit : handleNext}
                className="rounded-xl bg-amber-400 px-6 py-3 font-bold text-emerald-950 transition-all duration-200 hover:scale-[1.01] hover:bg-amber-500"
              >
                {currentStep === steps.length - 1 ? 'Submit Application' : 'Next Step'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
