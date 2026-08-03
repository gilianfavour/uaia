"use client";

import { useState } from "react";

type ArticleCategory = "Notice" | "EIA Trend" | "Policy" | "Field Report";

interface Article {
  title: string;
  author: string;
  date: string;
  excerpt: string;
  category: ArticleCategory;
  featured?: boolean;
}

const articles: Article[] = [
  {
    title: "New Environmental Review Standards Take Effect Across All District Assessment Boards",
    author: "Dr. Sarah Namutebi, Board Director",
    date: "12 March 2025",
    excerpt:
      "The Directorate has approved updated framework guidelines that streamline environmental impact assessment reviews across all districts in Uganda. The new standards emphasise clearer documentation, shorter review cycles, and stronger accountability measures for lead practitioners.",
    category: "Notice",
    featured: true,
  },
  {
    title: "EIA Trends 2025 \u2014 Community-Led Monitoring Reshapes Field Practice",
    author: "Michael Okello, Senior Policy Advisor",
    date: "28 February 2025",
    excerpt:
      "Community-led monitoring is emerging as a defining trend in impact assessment across East Africa. This report examines how local stewardship models are improving data quality, transparency, and trust between practitioners and affected communities.",
    category: "EIA Trend",
  },
  {
    title: "Regional Collaboration Framework Signed Between Uganda, Kenya, and Tanzania",
    author: "Grace Achieng, Regional Liaison",
    date: "15 February 2025",
    excerpt:
      "A trilateral agreement now enables cross-border recognition of EIA certifications, joint review committees for transboundary projects, and shared professional development resources for practitioners across the three countries.",
    category: "Policy",
  },
  {
    title: "Field Assessment Report \u2014 Wetland Degradation in the Lake Kyoga Basin",
    author: "Eng. Robert Ssempijja, Lead Assessor",
    date: "2 February 2025",
    excerpt:
      "A comprehensive field assessment of the Lake Kyoga basin reveals accelerating wetland degradation driven by agricultural encroachment and unregulated drainage. The report makes seven recommendations for remediation and monitoring.",
    category: "Field Report",
  },
  {
    title: "Call for Comment \u2014 Draft Guidelines on Cumulative Impact Assessment",
    author: "Secretariat, Standards Committee",
    date: "20 January 2025",
    excerpt:
      "The association invites all certified practitioners to submit comments on the draft cumulative impact assessment guidelines. The public consultation period runs through 31 March 2025, with a virtual town hall scheduled for February.",
    category: "Notice",
  },
  {
    title: "Practitioner Spotlight \u2014 Integrating Biodiversity Metrics into Baseline Studies",
    author: "Dr. Florence Nabatanzi, Research Lead",
    date: "10 January 2025",
    excerpt:
      "A growing body of practice now integrates biodiversity net-gain metrics into standard EIA baselines. This piece profiles three Ugandan practitioners whose methodologies are gaining recognition regionally and internationally.",
    category: "EIA Trend",
  },
];

const categoryBadgeColors: Record<ArticleCategory, string> = {
  Notice: "bg-brand-blue text-slate-900",
  "EIA Trend": "bg-brand-blue text-slate-900 ",
  Policy: "bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200",
  "Field Report": "bg-brand-green text-white",
};

const categoryGradients: Record<ArticleCategory, string> = {
  Notice: "from-brand-blue/40 to-brand-green/40",
  "EIA Trend": "from-brand-green/30 to-brand-blue/40",
  Policy: "from-brand-green/20 to-brand-green/40",
  "Field Report": "from-brand-green/40 to-brand-blue/40",
};

const categoryIcons: Record<ArticleCategory, string> = {
  Notice: "M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z",
  "EIA Trend": "M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605",
  Policy: "M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z",
  "Field Report": "M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z",
};

type ViewMode = "grid" | "list";

export default function UpdatesPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const featured = articles.find((a) => a.featured);
  const remaining = articles.filter((a) => !a.featured);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ---- Header Canvas ---- */}
      <section className="bg-brand-green px-6 py-16 text-white sm:px-8 lg:px-10 lg:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/80">
            Uganda Association for Impact Assessment
          </p>
          <h1 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Editorial Feed &amp; Official Notices
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/80">
            Director-led insight, field reports, policy updates, and official
            communications from the association&rsquo;s secretariat.
          </p>
        </div>
      </section>

      {/* ---- Feed ---- */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        {/* Featured Post */}
        {featured && (
          <article className="relative mb-12 overflow-hidden rounded-xl bg-brand-green p-8 shadow-[0_20px_80px_rgba(15,23,42,0.12)] sm:p-10 lg:p-12">
            <div className="absolute right-0 top-0 h-64 w-64 translate-x-16 -translate-y-16 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-48 w-48 -translate-x-8 translate-y-8 rounded-full bg-brand-blue/20 blur-3xl" />
            <div className="relative max-w-3xl">
              <span
                className={`inline-flex rounded-full px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.25em] ${
                  categoryBadgeColors[featured.category]
                }`}
              >
                {featured.category}
              </span>
              <h2 className="mt-5 text-3xl font-black leading-[1.05] tracking-tight text-white sm:text-4xl lg:text-5xl">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-8 text-white/80">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/80">
                <span className="font-semibold text-white">{featured.author}</span>
                <span className="text-white/60">&middot;</span>
                <span>{featured.date}</span>
              </div>
            </div>
          </article>
        )}

        {/* Grid/List View Toggle */}
        <div className="mb-8 flex items-center justify-between">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-green">
            {remaining.length} Articles
          </p>
          <div className="flex items-center gap-1 rounded-xl border border-border bg-surface p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
                viewMode === "grid"
                  ? "bg-brand-green text-white shadow-sm"
                  : "text-foreground hover:text-brand-green"
              }`}
              aria-label="Grid view"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`rounded-xl px-3 py-2 text-sm font-semibold transition ${
                viewMode === "list"
                  ? "bg-brand-green text-white shadow-sm"
                  : "text-foreground hover:text-brand-green"
              }`}
              aria-label="List view"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="8" y1="6" x2="21" y2="6" />
                <line x1="8" y1="12" x2="21" y2="12" />
                <line x1="8" y1="18" x2="21" y2="18" />
                <line x1="3" y1="6" x2="3.01" y2="6" />
                <line x1="3" y1="12" x2="3.01" y2="12" />
                <line x1="3" y1="18" x2="3.01" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Articles */}
        {viewMode === "grid" ? (
          /* Grid View */
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {remaining.map((article) => (
              <article
                key={article.title}
                className="group overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                {/* Image placeholder */}
                <div className={`aspect-video bg-gradient-to-br ${categoryGradients[article.category]} flex items-center justify-center`}>
                  <svg className="h-10 w-10 text-white/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d={categoryIcons[article.category]} />
                  </svg>
                </div>
                <div className="p-5">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] ${
                      categoryBadgeColors[article.category]
                    }`}
                  >
                    {article.category}
                  </span>
                  <h3 className="mt-3 text-base font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-brand-green">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-400 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border pt-3 text-xs text-slate-500">
                    <span className="font-semibold text-brand-green dark:text-brand-blue">{article.author}</span>
                    <span className="text-slate-300">&middot;</span>
                    <span>{article.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          /* List View */
          <div className="space-y-4">
            {remaining.map((article) => (
              <article
                key={article.title}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:flex-row"
              >
                {/* Image placeholder */}
                <div className={`aspect-video w-full sm:w-56 sm:shrink-0 bg-gradient-to-br ${categoryGradients[article.category]} flex items-center justify-center`}>
                  <svg className="h-8 w-8 text-white/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d={categoryIcons[article.category]} />
                  </svg>
                </div>
                <div className="flex flex-1 flex-col justify-center p-5">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] ${
                        categoryBadgeColors[article.category]
                      }`}
                    >
                      {article.category}
                    </span>
                    <span className="text-xs text-slate-500">{article.date}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold leading-snug tracking-tight text-foreground transition-colors group-hover:text-brand-green">
                    {article.title}
                  </h3>
                  <p className="mt-1 text-sm leading-7 text-slate-600 dark:text-slate-400 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <p className="mt-2 text-xs font-semibold text-brand-green dark:text-brand-blue">
                    {article.author}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center gap-4 rounded-xl border border-border bg-surface-secondary p-8 text-center sm:p-10">
          <h3 className="text-xl font-bold tracking-tight text-foreground">
            Stay informed with official association communications
          </h3>
          <p className="max-w-lg text-sm leading-7 text-slate-600 dark:text-slate-400">
            Subscribe to receive editorial updates, policy alerts, and field reports
            delivered directly to your inbox.
          </p>
          <div className="mt-2 flex w-full max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full rounded-xl border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition focus:border-brand-green focus:ring-2 focus:ring-brand-green/30"
            />
            <button
              type="button"
              className="shrink-0 rounded-xl bg-brand-green px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-brand-green/90 active:scale-[0.97]"
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
