const metrics = [
  { label: "Registered Members", value: "800+" },
  { label: "Certified Practitioners", value: "240" },
  { label: "Active Leaders", value: "36" },
];

const updates = [
  {
    title: "Environmental review standards in focus",
    description: "Directors are shaping clearer, faster frameworks for practical and accountable assessment work.",
    tag: "Field Review",
  },
  {
    title: "Community-led monitoring continues to expand",
    description: "New guidance is strengthening local stewardship, transparency, and more trusted field partnerships.",
    tag: "Community",
  },
  {
    title: "Regional collaboration deepens across Uganda",
    description: "Upcoming forums are widening professional exchange and reinforcing credible practice nationwide.",
    tag: "Regional",
  },
];

const quickLinks = [
  { label: "Membership Application", href: "/application" },
  { label: "Renew Portal", href: "/member" },
  { label: "Leadership", href: "/leadership" },
  { label: "Events", href: "/events" },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f8f9f6] px-4 py-10 text-slate-700 sm:px-6 lg:px-8 lg:py-16">
      <section className="mx-auto max-w-7xl py-12 sm:py-16 lg:py-24">
        <div className="overflow-hidden rounded-[2.5rem] border border-emerald-900/10 bg-[linear-gradient(135deg,_#f8fdf7_0%,_#f2fbe7_100%)] p-8 shadow-[0_30px_100px_rgba(4,34,24,0.08)] sm:p-10 lg:p-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14">
            <div className="max-w-2xl motion-reveal">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-800">
                Uganda Association for Impact Assessment
              </p>
              <h1 className="mt-6 text-4xl font-black leading-[0.95] tracking-[-0.03em] text-emerald-950 sm:text-5xl lg:text-6xl">
                A bold environmental platform built to lead, guide, and inspire.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
                This premium prototype pairs deep environmental green, bold structure, and fluid motion to create a confident public experience for impact assessment in Uganda.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="/application"
                  className="rounded-xl bg-amber-400 px-8 py-4 font-extrabold text-emerald-950 shadow-lg shadow-amber-400/20 transition-all duration-200 hover:scale-105 hover:bg-amber-500"
                >
                  Apply for Membership
                </a>
                <a
                  href="/member"
                  className="rounded-xl border border-emerald-800/20 px-8 py-4 font-semibold text-emerald-900 transition-colors duration-200 hover:bg-emerald-50"
                >
                  Renew Portal
                </a>
              </div>
            </div>

            <div className="relative motion-reveal-delay-1 motion-float">
              <div className="absolute inset-0 rounded-[2rem] bg-[radial-gradient(circle,_rgba(247,201,72,0.2),_transparent_70%)] blur-3xl" />
              <div className="relative overflow-hidden rounded-[2rem] border border-emerald-900/10 bg-emerald-950 p-3 shadow-[0_22px_70px_rgba(2,35,24,0.18)]">
                <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] border border-white/10 bg-[linear-gradient(135deg,_rgba(255,255,255,0.18)_0%,_rgba(255,255,255,0)_40%,_rgba(250,204,21,0.16)_100%)]">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,_rgba(255,255,255,0.28),_transparent_30%),radial-gradient(circle_at_80%_30%,_rgba(253,224,71,0.18),_transparent_30%),radial-gradient(circle_at_60%_80%,_rgba(74,222,128,0.2),_transparent_35%)]" />
                  <div className="absolute left-6 top-6 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-emerald-50 backdrop-blur">
                    Environmental Practice
                  </div>
                  <div className="absolute right-6 top-6 rounded-full border border-amber-400/40 bg-amber-400/20 px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-amber-200 backdrop-blur">
                    Motion
                  </div>
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,_rgba(255,255,255,0.1)_0%,_rgba(6,95,70,0.15)_100%)]" style={{ animation: "pan 14s ease-in-out infinite" }} />
                  <div className="absolute left-0 top-[22%] h-32 w-32 rounded-full border border-white/20 bg-white/10 blur-2xl" />
                  <div className="absolute bottom-0 right-0 h-44 w-44 rounded-full border border-amber-300/20 bg-amber-400/20 blur-3xl" />
                  <div className="absolute bottom-6 left-6 right-6 rounded-[1.25rem] border border-white/20 bg-white/10 p-5 backdrop-blur-lg">
                    <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-emerald-100">
                      Live environmental focus
                    </p>
                    <p className="mt-3 text-sm leading-7 text-emerald-50/90">
                      Standards, review practice, and field readiness continue to advance through stronger professional networks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full py-16 sm:py-20 lg:py-24">
        <div className="w-full bg-emerald-950 py-16 text-white sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
                  Live Environmental Status
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  A deep green canvas for the association’s momentum and reach.
                </h2>
              </div>
              <p className="max-w-xl text-base leading-8 text-emerald-100/80">
                The network continues to grow through stronger standards, stronger leadership, and stronger public confidence.
              </p>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="motion-reveal-delay-2 motion-hover rounded-[1.4rem] border border-white/10 bg-white/[0.04] p-8 transition-all duration-300 hover:border-amber-400/30 hover:bg-white/[0.06]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.3em] text-emerald-300">Status</p>
                  <p className="mt-4 text-4xl font-black tracking-tight text-amber-400">{metric.value}</p>
                  <p className="mt-3 text-sm leading-6 text-emerald-50/80">{metric.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl py-16 sm:py-20 lg:py-24">
        <div className="rounded-[2rem] border border-emerald-900/10 bg-white p-8 shadow-[0_20px_80px_rgba(15,23,42,0.04)] sm:p-10 lg:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-800">
                Trending Environmental Issues
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl">
                Director-led insight, shaped for clarity and public confidence.
              </h2>
            </div>

            <div className="w-full max-w-sm rounded-[1.25rem] border border-emerald-100 bg-emerald-50/70 p-6">
              <h3 className="text-lg font-semibold text-emerald-950">Quick Links</h3>
              <ul className="mt-4 space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="block rounded-lg px-3 py-2 text-sm text-slate-600 transition-colors hover:bg-white hover:text-emerald-900">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 grid gap-5 lg:grid-cols-[1.15fr_0.85fr_0.85fr]">
            <article className="motion-reveal motion-hover rounded-[1.4rem] border-l-4 border-emerald-800 bg-slate-50 p-8 shadow-sm">
              <span className="inline-flex rounded-full bg-amber-400 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-emerald-950">
                {updates[0].tag}
              </span>
              <h3 className="mt-5 text-2xl font-semibold tracking-tight text-emerald-950">
                {updates[0].title}
              </h3>
              <p className="mt-3 max-w-2xl text-base leading-8 text-slate-600">
                {updates[0].description}
              </p>
            </article>

            {updates.slice(1).map((item) => (
              <article key={item.title} className="motion-reveal-delay-2 motion-hover rounded-[1.25rem] border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
                <span className="inline-flex rounded-full bg-amber-400 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.25em] text-emerald-950">
                  {item.tag}
                </span>
                <h3 className="mt-5 text-xl font-semibold tracking-tight text-emerald-950">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl py-16 sm:py-20 lg:py-24">
        <div className="rounded-[2rem] border border-emerald-900/10 bg-slate-50 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.04)] sm:p-10 lg:p-12">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="motion-reveal motion-hover rounded-[1.4rem] border border-emerald-900/10 bg-white p-8 shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-800">
                Office Contact
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-emerald-950 sm:text-4xl">
                Visit our official office for guidance, support, and member services.
              </h2>
              <div className="mt-6 rounded-[1.2rem] border border-slate-200 bg-emerald-50/70 p-6">
                <p className="text-base leading-8 text-slate-700">
                  Uganda House, 5th Floor - Room 5.4, Plot 8-10 Kampala
                </p>
                <p className="mt-3 text-base leading-8 text-slate-700">
                  3rd Floor, Office No: 34, Kampala
                </p>
              </div>
            </div>

            <div className="motion-reveal-delay-1 motion-hover rounded-[1.4rem] border border-amber-400/30 bg-emerald-950 p-8 text-white shadow-sm">
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">
                Direct Call
              </p>
              <a
                href="tel:0312106678"
                className="mt-5 inline-flex rounded-full border border-amber-400/30 bg-amber-400 px-5 py-3 text-lg font-extrabold text-emerald-950"
              >
                Phone: 031 2106678
              </a>
              <p className="mt-6 text-base leading-8 text-emerald-50/80">
                Reach out for formal guidance, office support, or member coordination across the professional network.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
