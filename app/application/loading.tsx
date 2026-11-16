import { Skeleton, SkeletonText } from '@/components/Skeleton';

export default function ApplicationLoading() {
  return (
    <div aria-label="Loading application form" className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-green px-6 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-4xl text-center space-y-4">
          <Skeleton className="mx-auto h-6 w-48 rounded-full bg-white/20" />
          <Skeleton className="mx-auto h-12 w-2/3 bg-white/20" />
          <Skeleton className="mx-auto h-5 w-1/2 bg-white/20" />
        </div>
      </section>

      {/* Progress steps */}
      <section className="mx-auto max-w-4xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="h-3 w-16" />
            </div>
          ))}
        </div>

        {/* Form card */}
        <div className="rounded-xl border border-border bg-surface shadow-sm overflow-hidden">
          <div className="border-b border-border p-6">
            <Skeleton className="h-7 w-48" />
            <Skeleton className="h-4 w-72 mt-2" />
          </div>
          <div className="p-8 space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-11 w-full rounded-xl" />
                </div>
              ))}
            </div>
            <SkeletonText lines={1} className="mt-4" />
          </div>
          <div className="flex justify-between border-t border-border p-6">
            <Skeleton className="h-11 w-28 rounded-full" />
            <Skeleton className="h-11 w-32 rounded-full" />
          </div>
        </div>
      </section>
    </div>
  );
}
