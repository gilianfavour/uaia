import { Skeleton, SkeletonCard } from '@/components/Skeleton';

export default function EventsLoading() {
  return (
    <div aria-label="Loading events" className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-green px-6 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-4xl text-center space-y-4">
          <Skeleton className="mx-auto h-6 w-56 rounded-full bg-white/20" />
          <Skeleton className="mx-auto h-12 w-3/4 bg-white/20" />
          <Skeleton className="mx-auto h-5 w-2/3 bg-white/20" />
        </div>
      </section>

      {/* Filter pills */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="mb-6 space-y-2">
          <Skeleton className="h-7 w-40 rounded-full" />
          <Skeleton className="h-9 w-72" />
        </div>
        <div className="mb-8 flex gap-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-9 w-24 rounded-full" />
          ))}
        </div>

        {/* Event cards */}
        <div className="grid gap-6 lg:grid-cols-2">
          {Array.from({ length: 6 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </section>

      {/* Past events */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 text-center space-y-2">
          <Skeleton className="mx-auto h-7 w-36 rounded-full" />
          <Skeleton className="mx-auto h-8 w-56" />
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
              <Skeleton className="aspect-[16/9] w-full" />
              <div className="p-4 space-y-2">
                <Skeleton className="h-3 w-24" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-3 w-4/5" />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
