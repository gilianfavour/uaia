"use client";

import { useState } from "react";
import { getAssetPath } from "@/lib/basePath";

type ArticleCategory = "Notice" | "EIA Trend" | "Policy" | "Field Report";

interface Article {
  title: string;
  author: string;
  date: string;
  excerpt: string;
  category: ArticleCategory;
  image: string;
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
    image: "/event_training.png",
    featured: true,
  },
  {
    title: "EIA Trends 2025 — Community-Led Monitoring Reshapes Field Practice",
    author: "Michael Okello, Senior Policy Advisor",
    date: "28 February 2025",
    excerpt:
      "Community-led monitoring is emerging as a defining trend in impact assessment across East Africa. This report examines how local stewardship models are improving data quality, transparency, and trust between practitioners and affected communities.",
    category: "EIA Trend",
    image: "/article_field.png",
  },
  {
    title: "Regional Collaboration Framework Signed Between Uganda, Kenya, and Tanzania",
    author: "Grace Achieng, Regional Liaison",
    date: "15 February 2025",
    excerpt:
      "A trilateral agreement now enables cross-border recognition of EIA certifications, joint review committees for transboundary projects, and shared professional development resources for practitioners across the three countries.",
    category: "Policy",
    image: "/event_training.png",
  },
  {
    title: "Field Assessment Report — Wetland Degradation in the Lake Kyoga Basin",
    author: "Eng. Robert Ssempijja, Lead Assessor",
    date: "2 February 2025",
    excerpt:
      "A comprehensive field assessment of the Lake Kyoga basin reveals accelerating wetland degradation driven by agricultural encroachment and unregulated drainage. The report makes seven recommendations for remediation and monitoring.",
    category: "Field Report",
    image: "/article_field.png",
  },
  {
    title: "Call for Comment — Draft Guidelines on Cumulative Impact Assessment",
    author: "Secretariat, Standards Committee",
    date: "20 January 2025",
    excerpt:
      "The association invites all certified practitioners to submit comments on the draft cumulative impact assessment guidelines. The public consultation period runs through 31 March 2025, with a virtual town hall scheduled for February.",
    category: "Notice",
    image: "/event_training.png",
  },
  {
    title: "Practitioner Spotlight — Integrating Biodiversity Metrics into Baseline Studies",
    author: "Dr. Florence Nabatanzi, Research Lead",
    date: "10 January 2025",
    excerpt:
      "A growing body of practice now integrates biodiversity net-gain metrics into standard EIA baselines. This piece profiles three Ugandan practitioners whose methodologies are gaining recognition regionally and internationally.",
    category: "EIA Trend",
    image: "/article_field.png",
  },
];

const categoryBadgeColors: Record<ArticleCategory, string> = {
  Notice: "bg-brand-blue text-slate-900",
  "EIA Trend": "bg-brand-blue text-slate-900",
  Policy: "bg-slate-200 text-slate-800 dark:bg-slate-800 dark:text-slate-200",
  "Field Report": "bg-brand-green text-white",
};

type ViewMode = "grid" | "list";

export default function UpdatesPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const featured = articles.find((a) => a.featured);
  const remaining = articles.filter((a) => !a.featured);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* ─── Modern Hero Header ─── */}
      <section className="relative overflow-hidden bg-gradient-to-r from-brand-green via-brand-green to-brand-green/90 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950 dark:border-b dark:border-slate-800 px-6 py-14 text-white sm:px-8 lg:px-10 lg:py-16">
        <div className="pointer-events-none absolute right-0 top-0 h-64 w-64 -translate-y-12 translate-x-12 rounded-full bg-brand-blue/20 blur-3xl" />
        <div className="mx-auto max-w-4xl text-center relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-white/90 backdrop-blur">
            <span className="h-2 w-2 rounded-full bg-brand-blue animate-pulse" />
            Editorial Feed &bull; Official Notices 2025
          </div>
          <h1 className="mt-4 text-3xl font-extrabold leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
            Editorial Feed &amp; Official Notices
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/90">
            Field assessment reports, policy briefs, practitioner trend analyses, and official communications from the secretariat.
          </p>
        </div>
      </section>

      {/* ---- Feed Section ---- */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Featured Post with Real Background Image */}
        {featured && (
          <article className="relative mb-10 overflow-hidden rounded-xl bg-brand-green text-white shadow-lg">
            <div className="grid lg:grid-cols-2">
              <div className="p-8 sm:p-10 flex flex-col justify-center">
                <span className={`inline-block w-fit rounded-full px-3 py-1 text-xs font-extrabold uppercase tracking-wider ${categoryBadgeColors[featured.category]}`}>
                  {featured.category}
                </span>
                <h2 className="mt-4 text-2xl font-extrabold leading-snug sm:text-3xl lg:text-4xl">
                  {featured.title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-white/90 line-clamp-3">
                  {featured.excerpt}
                </p>
                <div className="mt-6 flex items-center gap-3 text-xs text-white/80">
                  <span className="font-bold text-white">{featured.author}</span>
                  <span>&middot;</span>
                  <span>{featured.date}</span>
                </div>
              </div>
              <div className="relative min-h-64 lg:min-h-auto">
                <img
                  src={getAssetPath(featured.image)}
                  alt={featured.title}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </article>
        )}

        {/* View Toggle Bar */}
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-lg font-bold text-foreground">Latest Articles ({remaining.length})</h2>
          <div className="flex items-center gap-1 rounded-full border border-border bg-surface p-1 shadow-sm">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                viewMode === "grid" ? "bg-brand-green text-white shadow-sm" : "text-foreground hover:text-brand-green"
              }`}
            >
              Grid View
            </button>
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                viewMode === "list" ? "bg-brand-green text-white shadow-sm" : "text-foreground hover:text-brand-green"
              }`}
            >
              List View
            </button>
          </div>
        </div>

        {/* Articles List or Grid */}
        {viewMode === "grid" ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {remaining.map((article) => (
              <article
                key={article.title}
                className="group overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="aspect-[16/9] overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={getAssetPath(article.image)}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${categoryBadgeColors[article.category]}`}>
                    {article.category}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-foreground transition-colors group-hover:text-brand-green line-clamp-2">
                    {article.title}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-slate-600 dark:text-slate-400 line-clamp-3">
                    {article.excerpt}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
                    <span className="font-bold text-brand-green">{article.author}</span>
                    <span className="text-slate-400">{article.date}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {remaining.map((article) => (
              <article
                key={article.title}
                className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition hover:shadow-md sm:flex-row"
              >
                <div className="aspect-[16/9] w-full sm:w-60 sm:shrink-0 overflow-hidden bg-slate-100 dark:bg-slate-800">
                  <img
                    src={getAssetPath(article.image)}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5 flex flex-col justify-center flex-1">
                  <div className="flex items-center gap-3">
                    <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${categoryBadgeColors[article.category]}`}>
                      {article.category}
                    </span>
                    <span className="text-xs text-slate-400">{article.date}</span>
                  </div>
                  <h3 className="mt-2 text-lg font-bold text-foreground transition-colors group-hover:text-brand-green">
                    {article.title}
                  </h3>
                  <p className="mt-1 text-xs leading-6 text-slate-600 dark:text-slate-400 line-clamp-2">
                    {article.excerpt}
                  </p>
                  <p className="mt-3 text-xs font-bold text-brand-green">
                    {article.author}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Newsletter Box */}
        <div className="mt-12 rounded-xl border border-border bg-surface-secondary p-8 text-center sm:p-10">
          <h3 className="text-xl font-bold text-foreground">Subscribe to Official Association Updates</h3>
          <p className="mx-auto mt-2 max-w-lg text-xs leading-6 text-slate-600 dark:text-slate-400">
            Receive official notices, field assessment guidelines, and policy briefs delivered to your inbox.
          </p>
          <div className="mx-auto mt-5 flex max-w-md flex-col gap-2.5 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full rounded-full border border-border bg-surface px-5 py-3 text-xs text-foreground outline-none transition focus:border-brand-green"
            />
            <button
              type="button"
              className="shrink-0 rounded-full bg-brand-green px-6 py-3 text-xs font-extrabold text-white shadow-md hover:bg-brand-green/90 transition"
            >
              Subscribe Now
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
