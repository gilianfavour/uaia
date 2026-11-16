import { Skeleton, SkeletonLeaderCard } from '@/components/Skeleton';

export default function LeadershipLoading() {
  return (
    <div aria-label="Loading leadership" className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-green px-6 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-4xl text-center space-y-4">
          <Skeleton className="mx-auto h-6 w-72 rounded-full bg-white/20" />
          <Skeleton className="mx-auto h-12 w-2/3 bg-white/20" />
          <Skeleton className="mx-auto h-5 w-1/2 bg-white/20" />
        </div>
      </section>

      {/* Board grid */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-10 text-center space-y-3">
          <Skeleton className="mx-auto h-7 w-48 rounded-full" />
          <Skeleton className="mx-auto h-10 w-64" />
          <Skeleton className="mx-auto h-4 w-80" />
        </div>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonLeaderCard key={i} />
          ))}
        </div>
      </section>

      {/* Historical boards */}
      <section className="border-t border-border bg-surface-secondary py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center space-y-3">
            <Skeleton className="mx-auto h-7 w-40 rounded-full" />
            <Skeleton className="mx-auto h-8 w-72" />
          </div>
          <div className="space-y-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-xl border border-border bg-surface p-6 shadow-sm">
                <div className="flex justify-between border-b border-border pb-3">
                  <Skeleton className="h-7 w-36 rounded-full" />
                  <Skeleton className="h-6 w-32" />
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <div key={j} className="flex justify-between p-2.5 rounded-lg bg-surface-secondary">
                      <Skeleton className="h-4 w-36" />
                      <Skeleton className="h-4 w-24" />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
