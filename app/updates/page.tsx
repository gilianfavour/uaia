import Link from "next/link";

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
    title: "EIA Trends 2025 — Community-Led Monitoring Reshapes Field Practice",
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
    title: "Field Assessment Report — Wetland Degradation in the Lake Kyoga Basin",
    author: "Eng. Robert Ssempijja, Lead Assessor",
    date: "2 February 2025",
    excerpt:
      "A comprehensive field assessment of the Lake Kyoga basin reveals accelerating wetland degradation driven by agricultural encroachment and unregulated drainage. The report makes seven recommendations for remediation and monitoring.",
    category: "Field Report",
  },
  {
    title: "Call for Comment — Draft Guidelines on Cumulative Impact Assessment",
    author: "Secretariat, Standards Committee",
    date: "20 January 2025",
    excerpt:
      "The association invites all certified practitioners to submit comments on the draft cumulative impact assessment guidelines. The public consultation period runs through 31 March 2025, with a virtual town hall scheduled for February.",
    category: "Notice",
  },
  {
    title: "Practitioner Spotlight — Integrating Biodiversity Metrics into Baseline Studies",
    author: "Dr. Florence Nabatanzi, Research Lead",
    date: "10 January 2025",
    excerpt:
      "A growing body of practice now integrates biodiversity net-gain metrics into standard EIA baselines. This piece profiles three Ugandan practitioners whose methodologies are gaining recognition regionally and internationally.",
    category: "EIA Trend",
  },
];

const categoryBadgeColors: Record<ArticleCategory, string> = {
  Notice: "bg-amber-400 text-emerald-950",
  "EIA Trend": "bg-emerald-100 text-emerald-900",
  Policy: "bg-slate-200 text-slate-800",
  "Field Report": "bg-emerald-800 text-white",
};

export default function UpdatesPage() {
  const featured = articles.find((a) => a.featured);
  const remaining = articles.filter((a) => !a.featured);

  return (
    <main className="min-h-screen bg-[#f8f9f6] text-slate-700">
      {/* ─── Header Canvas ─── */}
      <section className="bg-emerald-950 px-8 py-16 text-white sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
            Uganda Association for Impact Assessment
          </p>
          <h1 className="mt-5 text-4xl font-black leading-[0.95] tracking-[-0.03em] sm:text-5xl lg:text-6xl">
            Editorial Feed &amp; Official Notices
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-emerald-100/80">
            Director-led insight, field reports, policy updates, and official
            communications from the association&rsquo;s secretariat.
          </p>
        </div>
      </section>

      {/* ─── Asymmetric Layout Feed ─── */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
        {/* Featured Post */}
        {featured && (
          <article className="relative mb-12 overflow-hidden rounded-[2rem] bg-emerald-950 p-8 shadow-[0_20px_80px_rgba(4,34,24,0.12)] sm:p-10 lg:p-12">
            <div className="absolute right-0 top-0 h-64 w-64 translate-x-16 -translate-y-16 rounded-full bg-emerald-800/30 blur-3xl" />
            <div className="absolute bottom-0 left-0 h-48 w-48 -translate-x-8 translate-y-8 rounded-full bg-amber-400/10 blur-3xl" />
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
              <p className="mt-4 max-w-2xl text-base leading-8 text-emerald-100/80">
                {featured.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-emerald-200/70">
                <span className="font-semibold text-amber-400">{featured.author}</span>
                <span className="text-emerald-300/50">&middot;</span>
                <span>{featured.date}</span>
              </div>
            </div>
          </article>
        )}

        {/* Remaining Articles */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {remaining.map((article) => (
            <article
              key={article.title}
              className="group rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-l-emerald-800 hover:shadow-md border-l-4 border-l-emerald-800"
            >
              <span
                className={`inline-flex rounded-full px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-[0.25em] ${
                  categoryBadgeColors[article.category]
                }`}
              >
                {article.category}
              </span>
              <h3 className="mt-4 text-lg font-bold leading-snug tracking-tight text-emerald-950 group-hover:text-emerald-800 transition-colors">
                {article.title}
              </h3>
              <p className="mt-3 text-sm leading-7 text-slate-600 line-clamp-3">
                {article.excerpt}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-50 pt-4 text-xs text-slate-500">
                <span className="font-semibold text-emerald-800">{article.author}</span>
                <span className="text-slate-300">&middot;</span>
                <span>{article.date}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-14 flex flex-col items-center gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/40 p-8 text-center sm:p-10">
          <h3 className="text-xl font-bold tracking-tight text-emerald-950">
            Stay informed with official association communications
          </h3>
          <p className="max-w-lg text-sm leading-7 text-slate-600">
            Subscribe to receive editorial updates, policy alerts, and field reports
            delivered directly to your inbox.
          </p>
          <div className="mt-2 flex w-full max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-emerald-800 focus:ring-2 focus:ring-emerald-800/20"
            />
            <button
              type="button"
              className="shrink-0 rounded-xl bg-emerald-950 px-6 py-3 text-sm font-bold text-white shadow-md transition-all duration-200 hover:bg-emerald-900 active:scale-[0.97]"
            >
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
