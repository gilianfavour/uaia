'use client';

import Link from 'next/link';
import { useState, useRef, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useInView, useMotionValue, useSpring, animate } from 'motion/react';
import { getAssetPath } from '@/lib/basePath';

/* ─────────────────────────────────────────
   Shared easing
───────────────────────────────────────── */
const EASE = [0.22, 1, 0.36, 1] as const;

/* ─────────────────────────────────────────
   Hero carousel slides
   Each slide = full-bleed image + its own
   headline, subtext and primary CTA
───────────────────────────────────────── */
const heroSlides = [
  {
    image: '/hero.png',
    tag: 'Uganda Association for Impact Assessment',
    headline: 'Advancing Excellence in Environmental Impact Assessment & Audit',
    sub: 'The national professional body guiding, advancing, and regulating environmental impact assessment and audit practice across Uganda.',
    cta: { label: 'Apply for Membership', href: '/application' },
    ctaSecondary: { label: 'Search Practitioner Register', href: '/members' },
    accent: 'from-[#133d22]/90 via-[#1b5c35]/80 to-[#1b5c35]/60',
  },
  {
    image: '/event_training.png',
    tag: 'Accredited CPD Training Programme',
    headline: "Building Capacity Across Uganda's Assessment Practitioners",
    sub: 'Accredited field training, masterclasses, and workshops designed to elevate the professional standards of every certified EIA and EA expert.',
    cta: { label: 'View Upcoming Trainings', href: '/events' },
    ctaSecondary: { label: 'Learn About CPD Credits', href: '/application-guide' },
    accent: 'from-[#0d2e1a]/90 via-[#153d26]/80 to-[#1a4d30]/60',
  },
  {
    image: '/article_field.png',
    tag: 'Field Assessment & Environmental Stewardship',
    headline: "Protecting Uganda's Ecosystems Through Rigorous Field Practice",
    sub: "From wetland delineation to cumulative impact modelling -- UAIA-certified practitioners lead the science that safeguards Uganda's natural environment.",
    cta: { label: 'Explore Updates & Reports', href: '/updates' },
    ctaSecondary: { label: 'Meet Our Practitioners', href: '/members' },
    accent: 'from-[#0a2416]/92 via-[#122e1e]/82 to-[#1a4530]/65',
  },
  {
    image: '/dribbble_reference.jpg',
    tag: 'Governance, Policy & Institutional Leadership',
    headline: 'Setting the National Standard for Environmental Governance',
    sub: 'Led by an elected board of distinguished experts, UAIA drives policy reform, cross-border collaboration, and long-term environmental accountability across Uganda.',
    cta: { label: 'Meet the Leadership', href: '/leadership' },
    ctaSecondary: { label: 'Join the Network', href: '/application' },
    accent: 'from-[#0f2d1f]/90 via-[#183a28]/80 to-[#1e4d35]/60',
  },
];

/* ─────────────────────────────────────────
   Stagger variants for slide text
───────────────────────────────────────── */
const slideContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const slideItem = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.7, ease: EASE } },
};

/* ─────────────────────────────────────────
   Count-up hook
───────────────────────────────────────── */
function useCountUp(target: number, inView: boolean, duration = 1.6) {
  const [display, setDisplay] = useState(0);
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: duration * 1000, bounce: 0 });

  useEffect(() => {
    if (!inView) return;
    const unsub = spring.on('change', (v) => setDisplay(Math.round(v)));
    animate(motionVal, target, { duration });
    return unsub;
  }, [inView, target, duration, motionVal, spring]);

  return display;
}

/* ─────────────────────────────────────────
   Metric card
───────────────────────────────────────── */
function MetricCard({
  metric,
  index,
}: {
  metric: { label: string; value: string; sub: string; numeric: number };
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const count = useCountUp(metric.numeric, inView);
  const suffix = metric.value.replace(/[0-9]/g, '');

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1, ease: EASE }}
      className="rounded-xl border-l-4 border-brand-green bg-surface p-6 shadow-sm transition-shadow hover:shadow-md"
    >
      <p className="text-3xl sm:text-4xl font-black text-brand-green">
        {inView ? `${count}${suffix}` : '0'}
      </p>
      <p className="mt-1 text-xs font-bold text-foreground">{metric.label}</p>
      <p className="mt-1 text-[11px] text-slate-500">{metric.sub}</p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────
   Static data
───────────────────────────────────────── */
const metrics = [
  { label: 'Registered Members Across Uganda', value: '500+', sub: 'Active practitioners',    numeric: 500 },
  { label: 'NEMA Certified Lead Experts',       value: '240',  sub: 'Senior assessment leads', numeric: 240 },
  { label: 'Regional Assessment Coverage',      value: '36+',  sub: 'Districts represented',   numeric: 36  },
  { label: 'Annual CPD Training Hours',         value: '120+', sub: 'Accredited coursework',   numeric: 120 },
];

const pillars = [
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: 'Statutory Accreditation',
    description: 'Setting national benchmarks for EIA and EA experts in alignment with NEMA framework rules.',
    href: '/application-guide',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
    title: 'CPD & Capacity Building',
    description: 'Technical field methods, biodiversity metrics, and accredited report writing workshops for practitioners.',
    href: '/events',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
    title: 'Public Register',
    description: 'A transparent, searchable database of certified EIA and EA lead experts accessible to developers and regulators.',
    href: '/members',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 002.5-2.5V11a2 2 0 012-2h1.055M11 20.055V18a2 2 0 012-2h2.945M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Policy & Climate Governance',
    description: 'Advising government and industry on cumulative impact, community stewardship, and environmental ethics.',
    href: '/updates',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
      </svg>
    ),
    title: 'Events & Symposia',
    description: 'Annual forums, regional field outreaches, and cross-border symposia connecting practitioners across East Africa.',
    href: '/events',
  },
  {
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'Institutional Leadership',
    description: 'An elected board of distinguished experts setting strategic vision, enforcing ethics, and driving national policy.',
    href: '/leadership',
  },
];

const featuredUpdates = [
  {
    title: 'Updated Environmental Review Guidelines Take Effect Nationwide',
    description: 'Clearer framework standards, streamlined review timelines, and stronger accountability measures for lead practitioners.',
    tag: 'Policy Notice',
    date: 'March 2025',
    image: '/event_training.png',
    href: '/updates',
  },
  {
    title: 'Community-Led Field Monitoring Expands Across Lake Kyoga Basin',
    description: 'Strengthening local stewardship and data transparency in partnership with certified assessment experts.',
    tag: 'Field Review',
    date: 'February 2025',
    image: '/article_field.png',
    href: '/updates',
  },
];

const upcomingTrainings = [
  {
    title: 'Advanced EIA Field Methods & Technical Reporting',
    date: '14 – 18 April 2025',
    location: 'Kampala & Field Site',
    hours: '40 CPD Hours',
    category: 'CPD Training',
  },
  {
    title: 'Cumulative Impact Assessment & Climate Resilience',
    date: '12 – 14 May 2025',
    location: 'Kampala Secretariat',
    hours: '24 CPD Hours',
    category: 'Masterclass',
  },
];

const ugandaDistricts = [
  'All Districts','Kampala','Wakiso','Mukono','Jinja','Gulu','Mbarara','Arua','Fort Portal','Mbale',
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0,  transition: { duration: 0.6, ease: EASE } },
};

/* ═══════════════════════════════════════════
   PAGE
═══════════════════════════════════════════ */
export default function HomePage() {
  const [selectedSpec, setSelectedSpec]           = useState('All');
  const [selectedDistrict, setSelectedDistrict]   = useState('All Districts');
  const [current, setCurrent]                     = useState(0);
  const [paused, setPaused]                       = useState(false);
  const [direction, setDirection]                 = useState<1 | -1>(1);
  const total = heroSlides.length;

  /* Auto-advance every 6 s */
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setDirection(1);
      setCurrent((c) => (c + 1) % total);
    }, 6000);
    return () => clearInterval(id);
  }, [paused, total]);

  const goTo = useCallback((idx: number) => {
    setDirection(idx > current ? 1 : -1);
    setCurrent(idx);
    setPaused(true);
    setTimeout(() => setPaused(false), 10000);
  }, [current]);

  const prev = () => goTo((current - 1 + total) % total);
  const next = () => goTo((current + 1) % total);

  /* Scroll-reveal refs */
  const pillarsRef        = useRef<HTMLElement>(null);
  const newsRef           = useRef<HTMLElement>(null);
  const ctaRef            = useRef<HTMLElement>(null);
  const secretariatRef    = useRef<HTMLElement>(null);
  const pillarsInView     = useInView(pillarsRef,     { once: true, margin: '-80px' });
  const newsInView        = useInView(newsRef,        { once: true, margin: '-80px' });
  const ctaInView         = useInView(ctaRef,         { once: true, margin: '-80px' });
  const secretariatInView = useInView(secretariatRef, { once: true, margin: '-80px' });

  const slide = heroSlides[current];

  return (
    <main className="min-h-screen bg-background text-foreground overflow-hidden">

      {/* ══════════════════════════════════════
          HERO CAROUSEL
      ══════════════════════════════════════ */}
      <section
        className="relative h-[92vh] min-h-[600px] max-h-[860px] overflow-hidden"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >

        {/* ── Background slides (crossfade) ── */}
        <AnimatePresence initial={false}>
          <motion.div
            key={`bg-${current}`}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{    opacity: 0 }}
            transition={{ duration: 1.1, ease: 'easeInOut' }}
          >
            {/* Ken Burns per slide */}
            <motion.img
              src={getAssetPath(slide.image)}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-cover object-center"
              initial={{ scale: 1 }}
              animate={{ scale: 1.07 }}
              transition={{ duration: 8, ease: 'easeInOut' }}
            />
            {/* Per-slide deep gradient overlay */}
            <div className={`absolute inset-0 bg-gradient-to-r ${slide.accent}`} />
            {/* Bottom scrim to bleed into page */}
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background/60 to-transparent" />
          </motion.div>
        </AnimatePresence>

        {/* ── Slide progress bar (thin line across top) ── */}
        {!paused && (
          <motion.div
            key={`bar-${current}`}
            className="absolute top-0 left-0 z-30 h-[3px] bg-white/70"
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 6, ease: 'linear' }}
          />
        )}

        {/* ── Slide text content ── */}
        <div className="relative z-20 flex h-full items-center">
          <div className="mx-auto w-full max-w-7xl px-6 sm:px-10 lg:px-16 pb-20">
            <AnimatePresence mode="wait">
              <motion.div
                key={`text-${current}`}
                variants={slideContainer}
                initial="hidden"
                animate="show"
                exit={{ opacity: 0, y: -16, transition: { duration: 0.35, ease: 'easeIn' } }}
                className="max-w-3xl"
              >
                {/* Tag */}
                <motion.div variants={slideItem}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-brand-sky-light backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand-sky" />
                    {slide.tag}
                  </span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                  variants={slideItem}
                  className="mt-5 text-4xl font-black leading-[1.07] tracking-tight text-white drop-shadow-lg sm:text-5xl lg:text-[3.6rem]"
                >
                  {slide.headline}
                </motion.h1>

                {/* Subtext */}
                <motion.p
                  variants={slideItem}
                  className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg"
                >
                  {slide.sub}
                </motion.p>

                {/* CTAs */}
                <motion.div variants={slideItem} className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href={slide.cta.href}
                    className="inline-flex items-center justify-center rounded-full bg-white px-7 py-3.5 text-sm font-extrabold text-brand-green shadow-xl transition-all duration-200 hover:scale-105 hover:bg-brand-sky-light"
                  >
                    {slide.cta.label} →
                  </Link>
                  <Link
                    href={slide.ctaSecondary.href}
                    className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                  >
                    {slide.ctaSecondary.label}
                  </Link>
                </motion.div>

                {/* Trust strip */}
                <motion.div
                  variants={slideItem}
                  className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/15 pt-5 text-xs font-semibold text-white/80"
                >
                  <span className="flex items-center gap-1.5">
                    <span className="text-brand-sky-light font-black">★ 4.9</span>
                    500+ Registered Members
                  </span>
                  <span className="text-white/40">·</span>
                  <span>240+ NEMA Lead Experts</span>
                  <span className="text-white/40">·</span>
                  <span>36+ Districts Covered</span>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── Prev / Next arrows ── */}
        <div className="absolute bottom-8 right-6 z-30 flex items-center gap-3 sm:right-10 lg:right-16">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-white/30 bg-black/30 text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* ── Dot indicators ── */}
        <div className="absolute bottom-10 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 sm:left-auto sm:translate-x-0 sm:bottom-10 sm:right-32 lg:right-44">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to slide ${i + 1}`}
              className="relative h-2 overflow-hidden rounded-full bg-white/30 transition-all duration-300"
              style={{ width: i === current ? 28 : 8 }}
            >
              {i === current && (
                <motion.span
                  key={`fill-${current}`}
                  className="absolute inset-y-0 left-0 rounded-full bg-white"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: paused ? 0 : 6, ease: 'linear' }}
                />
              )}
            </button>
          ))}
        </div>

        {/* ── Slide counter (top-right) ── */}
        <div className="absolute top-6 right-6 z-30 flex items-center gap-1.5 text-xs font-bold text-white/60 sm:right-10 lg:right-16">
          <span className="text-white font-extrabold">{String(current + 1).padStart(2, '0')}</span>
          <span>/</span>
          <span>{String(total).padStart(2, '0')}</span>
        </div>

      </section>

      {/* ══════════════════════════════════════
          PRACTITIONER FINDER — floats just
          below the carousel
      ══════════════════════════════════════ */}
      <section className="relative z-10 bg-surface py-10 shadow-md border-b border-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 shadow-sm">
            <div className="grid gap-6 lg:grid-cols-[1fr_auto] items-end">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-green">Official Registry</span>
                    <h2 className="text-xl font-extrabold text-foreground">Find a Certified Practitioner</h2>
                  </div>
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-[10px] font-bold text-emerald-700 border border-emerald-200 dark:bg-emerald-950 dark:text-emerald-300 dark:border-emerald-800">
                    NEMA Verified ✓
                  </span>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      Specialization
                    </label>
                    <select
                      value={selectedSpec}
                      onChange={(e) => setSelectedSpec(e.target.value)}
                      className="w-full rounded-xl border border-border bg-surface-secondary p-3 text-xs text-foreground outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/20 transition"
                    >
                      <option value="All">All Specializations (EIA &amp; EA)</option>
                      <option value="EIA">EIA (Environmental Impact Assessment)</option>
                      <option value="EA">EA (Environmental Audit)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                      District / Location
                    </label>
                    <select
                      value={selectedDistrict}
                      onChange={(e) => setSelectedDistrict(e.target.value)}
                      className="w-full rounded-xl border border-border bg-surface-secondary p-3 text-xs text-foreground outline-none focus:border-brand-green focus:ring-1 focus:ring-brand-green/20 transition"
                    >
                      {ugandaDistricts.map((d) => (
                        <option key={d} value={d}>{d}</option>
                      ))}
                    </select>
                  </div>
                  <div className="flex items-end">
                    <Link
                      href={`/members?specialization=${selectedSpec !== 'All' ? selectedSpec : ''}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-green px-5 py-3 text-xs font-extrabold text-white shadow-md transition hover:bg-brand-green/90 hover:shadow-lg"
                    >
                      <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                      </svg>
                      Search Practitioner Register
                    </Link>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block border-l border-border pl-8 text-xs text-slate-500 space-y-1">
                <p className="font-bold text-foreground text-sm">Updated 2025 Register</p>
                <p>500+ certified practitioners</p>
                <Link href="/application-guide" className="font-bold text-brand-green hover:underline block mt-2">
                  Application Guide →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          METRICS — scroll-triggered count-up
      ══════════════════════════════════════ */}
      <section className="border-b border-border bg-background py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((metric, i) => (
              <MetricCard key={metric.label} metric={metric} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          WHAT WE DO — IAIA-style two-column
          Left: pinned label + headline + CTA
          Right: 2×3 grid of converging cards
      ══════════════════════════════════════ */}
      <motion.section
        ref={pillarsRef}
        variants={fadeUp}
        initial="hidden"
        animate={pillarsInView ? 'show' : 'hidden'}
        className="bg-surface overflow-hidden border-t border-border"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[340px_1fr] gap-0">

            {/* ── Left: editorial column ── */}
            <div className="relative flex flex-col justify-center py-16 lg:py-20 lg:pr-10 border-b border-border lg:border-b-0 lg:border-r lg:border-border">
              <div className="pointer-events-none absolute -bottom-24 -left-16 h-56 w-56 rounded-full bg-brand-green/5 blur-3xl" />

              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={pillarsInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.65, ease: EASE }}
                className="relative"
              >
                <span className="inline-flex items-center gap-2 rounded-full border border-brand-green/20 bg-brand-green-light px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-brand-green">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-green" />
                  Institutional Mandate
                </span>

                <h2 className="mt-5 text-3xl font-black leading-[1.1] tracking-tight text-foreground sm:text-4xl">
                  What We Do
                </h2>

                <p className="mt-2 text-lg font-semibold text-brand-green leading-snug">
                  Advance your practice &amp; expand your network
                </p>

                <p className="mt-4 text-sm leading-7 text-slate-600 dark:text-slate-400">
                  UAIA works in partnership with NEMA, academic institutions, and industry experts to uphold professional standards and environmental stewardship across Uganda.
                </p>

                <div className="mt-8 flex flex-col gap-3">
                  <Link
                    href="/application"
                    className="inline-flex w-fit items-center gap-2 rounded-full bg-brand-green px-6 py-3 text-sm font-extrabold text-white shadow-lg transition-all hover:scale-105 hover:bg-brand-green/90"
                  >
                    Join UAIA
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                  <Link
                    href="/members"
                    className="inline-flex w-fit items-center gap-2 text-sm font-semibold text-slate-500 transition hover:text-brand-green"
                  >
                    Browse the Register
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* ── Right: 2×3 converging card grid ── */}
            <div className="py-12 lg:py-16 lg:pl-10">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {pillars.map((pillar, i) => {
                  /* Each card flies in from its corner / edge */
                  const origins = [
                    { x: -48, y: -48 }, // top-left
                    { x:   0, y: -56 }, // top-centre
                    { x:  48, y: -48 }, // top-right
                    { x: -48, y:  48 }, // bottom-left
                    { x:   0, y:  56 }, // bottom-centre
                    { x:  48, y:  48 }, // bottom-right
                  ];
                  const origin = origins[i] ?? { x: 0, y: 32 };

                  return (
                    <motion.div
                      key={pillar.title}
                      initial={{ opacity: 0, x: origin.x, y: origin.y }}
                      animate={pillarsInView ? { opacity: 1, x: 0, y: 0 } : {}}
                      transition={{
                        duration: 0.6,
                        delay: 0.15 + i * 0.07,
                        ease: EASE,
                      }}
                      className="group relative"
                    >
                      <Link
                        href={pillar.href}
                        className="flex h-full flex-col rounded-2xl bg-brand-green p-7 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-green/20"
                      >
                        {/* Top accent bar sweeps on hover */}
                        <span className="absolute inset-x-0 top-0 h-[3px] rounded-t-2xl origin-left scale-x-0 bg-brand-sky transition-transform duration-300 ease-out group-hover:scale-x-100" />

                        {/* Icon box */}
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white transition-colors duration-200 group-hover:bg-brand-sky/30">
                          {pillar.icon}
                        </div>

                        {/* Title + arrow */}
                        <div className="mt-5 flex items-start justify-between gap-2">
                          <h3 className="text-sm font-bold leading-snug text-white group-hover:text-brand-sky-light transition-colors duration-200">
                            {pillar.title}
                          </h3>
                          <motion.svg
                            className="mt-0.5 h-4 w-4 shrink-0 text-white/30 group-hover:text-brand-sky transition-colors duration-200"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            whileHover={{ x: 3 }}
                            transition={{ duration: 0.2 }}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </motion.svg>
                        </div>

                        {/* Description */}
                        <p className="mt-2.5 text-xs leading-6 text-white/60 group-hover:text-white/80 transition-colors duration-200">
                          {pillar.description}
                        </p>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </motion.section>

      {/* ══════════════════════════════════════
          NEWS + EVENTS
      ══════════════════════════════════════ */}
      <motion.section
        ref={newsRef}
        variants={fadeUp}
        initial="hidden"
        animate={newsInView ? 'show' : 'hidden'}
        className="border-t border-border bg-surface-secondary py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">

            {/* Left: Editorial News */}
            <div className="lg:col-span-7">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="rounded-full bg-brand-green/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-green dark:bg-brand-green/30 dark:text-white">
                    News &amp; Notices
                  </span>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Latest Directorate Updates
                  </h2>
                </div>
                <Link href="/updates" className="text-xs font-bold text-brand-green hover:underline hidden sm:block">
                  View All Articles →
                </Link>
              </div>

              <div className="space-y-6">
                {featuredUpdates.map((item, i) => (
                  <motion.article
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={newsInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: i * 0.1, ease: EASE }}
                    whileHover={{ y: -3, boxShadow: '0 12px 32px rgba(0,0,0,0.07)' }}
                    className="overflow-hidden rounded-xl border border-border bg-surface p-5 shadow-sm flex flex-col sm:flex-row gap-5"
                  >
                    <div className="h-36 sm:w-44 shrink-0 overflow-hidden rounded-lg">
                      <motion.img
                        src={getAssetPath(item.image)}
                        alt={item.title}
                        className="h-full w-full object-cover"
                        whileHover={{ scale: 1.06 }}
                        transition={{ duration: 0.4, ease: 'easeOut' }}
                      />
                    </div>
                    <div className="flex flex-col justify-between flex-1">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-brand-green/15 px-2.5 py-0.5 text-[10px] font-bold text-brand-green dark:bg-brand-green/30 dark:text-emerald-300">
                            {item.tag}
                          </span>
                          <span className="text-[11px] text-slate-400">{item.date}</span>
                        </div>
                        <h3 className="mt-2 text-base font-bold text-foreground hover:text-brand-green transition-colors">
                          <Link href={item.href}>{item.title}</Link>
                        </h3>
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">
                          {item.description}
                        </p>
                      </div>
                      <motion.div className="mt-3" whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                        <Link href={item.href} className="text-xs font-bold text-brand-green hover:underline">
                          Read Full Notice →
                        </Link>
                      </motion.div>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>

            {/* Right: Upcoming CPD Trainings */}
            <div className="lg:col-span-5">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <span className="rounded-full bg-brand-green/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-green dark:bg-brand-green/30 dark:text-white">
                    Accredited Coursework
                  </span>
                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                    Upcoming CPD Trainings
                  </h2>
                </div>
                <Link href="/events" className="text-xs font-bold text-brand-green hover:underline hidden sm:block">
                  Calendar →
                </Link>
              </div>

              <div className="space-y-4">
                {upcomingTrainings.map((event, i) => (
                  <motion.div
                    key={event.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={newsInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.5, delay: 0.15 + i * 0.1, ease: EASE }}
                    whileHover={{ backgroundColor: 'rgba(42,122,59,0.04)', y: -2, boxShadow: '0 8px 24px rgba(42,122,59,0.09)' }}
                    className="rounded-xl border border-border bg-surface p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-brand-green">{event.date}</span>
                      <span className="rounded-full bg-brand-sky-light px-2.5 py-0.5 font-bold text-brand-sky text-[10px]">
                        {event.hours}
                      </span>
                    </div>
                    <h3 className="mt-2 text-base font-bold text-foreground">{event.title}</h3>
                    <p className="mt-1 text-xs text-slate-500">Location: {event.location}</p>
                    <div className="mt-4 border-t border-border pt-3 text-right">
                      <Link href="/events" className="inline-flex rounded-full bg-brand-green px-4 py-1.5 text-xs font-bold text-white hover:bg-brand-green/90 transition-colors">
                        Register for Training →
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </motion.section>

      {/* ══════════════════════════════════════
          CTA BANNER
      ══════════════════════════════════════ */}
      <motion.section
        ref={ctaRef}
        variants={fadeUp}
        initial="hidden"
        animate={ctaInView ? 'show' : 'hidden'}
        className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
      >
        <div className="overflow-hidden rounded-2xl bg-brand-green p-8 sm:p-12 text-white shadow-xl relative">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/5 blur-3xl" />
          <div className="relative z-10 max-w-3xl">
            <span className="inline-block rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brand-sky-light backdrop-blur">
              Join Uganda's Assessment Network
            </span>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl text-white">
              Ready to Become a Registered UAIA Member?
            </h2>
            <p className="mt-3 text-base text-white/90 leading-relaxed">
              Connect with over 500+ certified EIA and EA practitioners, gain access to accredited CPD trainings, and get listed on the official national register.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/application" className="inline-flex items-center justify-center rounded-full bg-white px-8 py-3.5 text-sm font-extrabold text-brand-green shadow-lg transition-all hover:scale-105 hover:bg-brand-sky-light">
                Start Membership Application →
              </Link>
              <Link href="/application-guide" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20">
                Read Application Guide
              </Link>
            </div>
          </div>
        </div>
      </motion.section>

      {/* ══════════════════════════════════════
          SECRETARIAT CONTACT
      ══════════════════════════════════════ */}
      <motion.section
        ref={secretariatRef}
        variants={fadeUp}
        initial="hidden"
        animate={secretariatInView ? 'show' : 'hidden'}
        className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
      >
        <div className="rounded-xl border border-border bg-surface p-8 shadow-sm">
          <div className="grid gap-8 lg:grid-cols-2 items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-green">Secretariat Office</p>
              <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                Uganda Association for Impact Assessment
              </h2>
              <div className="mt-4 rounded-xl bg-surface-secondary p-5 text-xs leading-6 text-foreground space-y-2">
                <p className="font-bold text-sm text-brand-green">Head Secretariat Office</p>
                <p>Uganda House, 5th Floor - Room 5.4, Plot 8-10 Kampala</p>
                <p>Telephone: 031 2106678</p>
                <p>Working Hours: Monday &ndash; Friday, 8:00 AM &ndash; 5:00 PM EAT</p>
              </div>
            </div>
            <div className="rounded-xl bg-brand-green p-8 text-white shadow-md flex flex-col justify-between min-h-56">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.3em] text-brand-sky-light">
                  Secretariat Support
                </p>
                <h3 className="mt-2 text-xl font-extrabold text-white">
                  Have questions about registration or CPD?
                </h3>
                <p className="mt-2 text-xs leading-6 font-medium text-white/90">
                  Our administrative staff is available during business hours to answer membership queries,
                  verify certification records, or assist with applications.
                </p>
              </div>
              <div className="mt-6">
                <a href="tel:0312106678" className="inline-flex rounded-full bg-white px-6 py-3 text-xs font-extrabold text-brand-green shadow-md transition hover:scale-105">
                  Call Secretariat: 031 2106678
                </a>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

    </main>
  );
}
