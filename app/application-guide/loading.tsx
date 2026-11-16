import { Skeleton, SkeletonText } from '@/components/Skeleton';

export default function ApplicationGuideLoading() {
  return (
    <div aria-label="Loading application guide" className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-green px-6 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-4xl text-center space-y-4">
          <Skeleton className="mx-auto h-6 w-56 rounded-full bg-white/20" />
          <Skeleton className="mx-auto h-12 w-3/4 bg-white/20" />
          <Skeleton className="mx-auto h-5 w-2/3 bg-white/20" />
          <div className="flex justify-center gap-4 pt-2">
            <Skeleton className="h-12 w-44 rounded-full bg-white/20" />
            <Skeleton className="h-12 w-44 rounded-full bg-white/20" />
          </div>
        </div>
      </section>

      {/* Steps / content blocks */}
      <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8 space-y-10">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="rounded-xl border border-border bg-surface p-8 shadow-sm space-y-4">
            <div className="flex items-center gap-4">
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="h-7 w-56" />
            </div>
            <SkeletonText lines={4} />
            <div className="grid gap-3 sm:grid-cols-2 pt-2">
              {Array.from({ length: 4 }).map((_, j) => (
                <div key={j} className="flex items-center gap-2 rounded-lg bg-surface-secondary p-3">
                  <Skeleton className="h-4 w-4 rounded-full" />
                  <Skeleton className="h-4 flex-1" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
