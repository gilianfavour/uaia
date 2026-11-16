import { Skeleton, SkeletonText } from '@/components/Skeleton';

export default function UpdatesLoading() {
  return (
    <div aria-label="Loading updates" className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-green px-6 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-4xl text-center space-y-4">
          <Skeleton className="mx-auto h-6 w-56 rounded-full bg-white/20" />
          <Skeleton className="mx-auto h-12 w-3/4 bg-white/20" />
          <Skeleton className="mx-auto h-5 w-2/3 bg-white/20" />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {/* Featured post */}
        <div className="mb-10 overflow-hidden rounded-xl bg-surface border border-border shadow-md">
          <div className="grid lg:grid-cols-2">
            <div className="p-8 sm:p-10 space-y-4">
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-9 w-full" />
              <Skeleton className="h-9 w-5/6" />
              <SkeletonText lines={3} />
              <div className="flex items-center gap-3 mt-2">
                <Skeleton className="h-4 w-40" />
                <Skeleton className="h-4 w-24" />
              </div>
            </div>
            <Skeleton className="min-h-64 lg:min-h-auto" />
          </div>
        </div>

        {/* View toggle */}
        <div className="mb-6 flex items-center justify-between">
          <Skeleton className="h-6 w-36" />
          <Skeleton className="h-9 w-40 rounded-full" />
        </div>

        {/* Article grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <article key={i} className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
              <Skeleton className="aspect-[16/9] w-full" />
              <div className="p-5 space-y-2">
                <Skeleton className="h-5 w-24 rounded-full" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-5/6" />
                <SkeletonText lines={2} />
                <div className="flex justify-between border-t border-border pt-3 mt-3">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-4 w-20" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter box */}
        <div className="mt-12 rounded-xl border border-border bg-surface-secondary p-8 text-center space-y-4">
          <Skeleton className="mx-auto h-7 w-80" />
          <Skeleton className="mx-auto h-4 w-96" />
          <div className="mx-auto flex max-w-md gap-2.5">
            <Skeleton className="h-11 flex-1 rounded-full" />
            <Skeleton className="h-11 w-32 rounded-full" />
          </div>
        </div>
      </section>
    </div>
  );
}
