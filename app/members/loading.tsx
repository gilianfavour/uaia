import { Skeleton, SkeletonTable } from '@/components/Skeleton';

export default function MembersLoading() {
  return (
    <div aria-label="Loading members" className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-green px-6 py-14 text-white sm:px-8 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-7xl space-y-4">
          <Skeleton className="h-6 w-56 rounded-full bg-white/20" />
          <Skeleton className="h-14 w-3/4 bg-white/20" />
          <Skeleton className="h-6 w-1/2 bg-white/20" />
          <Skeleton className="h-12 w-full max-w-2xl rounded-full bg-white/20" />
        </div>
      </section>

      {/* CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <Skeleton className="h-36 w-full rounded-xl" />
      </section>

      {/* Filter + Table */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
          {/* Sidebar */}
          <aside className="rounded-xl border border-border bg-surface p-6 shadow-sm space-y-6 h-fit">
            <div className="flex justify-between border-b border-border pb-4">
              <Skeleton className="h-5 w-28" />
              <Skeleton className="h-4 w-16" />
            </div>
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-3 w-24" />
                {Array.from({ length: 3 }).map((_, j) => (
                  <div key={j} className="flex items-center gap-2.5">
                    <Skeleton className="h-4 w-4 rounded-full" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                ))}
              </div>
            ))}
          </aside>

          {/* Table */}
          <div>
            <div className="mb-4 flex justify-between">
              <div className="space-y-1">
                <Skeleton className="h-6 w-56" />
                <Skeleton className="h-4 w-72" />
              </div>
              <div className="flex gap-2">
                <Skeleton className="h-9 w-28 rounded-full" />
                <Skeleton className="h-9 w-40 rounded-full" />
              </div>
            </div>
            <SkeletonTable rows={8} columns={6} />
            <div className="mt-6 flex items-center justify-between rounded-xl border border-border bg-surface p-4">
              <Skeleton className="h-4 w-24" />
              <div className="flex gap-2">
                <Skeleton className="h-8 w-24 rounded-full" />
                <Skeleton className="h-8 w-20 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
