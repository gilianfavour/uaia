import { Skeleton } from '@/components/Skeleton';

export default function ApplicationStatusLoading() {
  return (
    <div aria-label="Loading application status" className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative overflow-hidden bg-brand-green px-6 py-14 sm:px-8 lg:px-10 lg:py-16">
        <div className="mx-auto max-w-4xl text-center space-y-4">
          <Skeleton className="mx-auto h-6 w-56 rounded-full bg-white/20" />
          <Skeleton className="mx-auto h-12 w-2/3 bg-white/20" />
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-4 py-14 sm:px-6 lg:px-8 space-y-6">
        <div className="rounded-xl border border-border bg-surface p-8 shadow-sm space-y-4">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-72" />
          <Skeleton className="h-11 w-full rounded-xl" />
          <Skeleton className="h-11 w-full rounded-full" />
        </div>

        {/* Result placeholder */}
        <div className="rounded-xl border border-border bg-surface-secondary p-6 space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex justify-between py-2 border-b border-border last:border-0">
              <Skeleton className="h-4 w-32" />
              <Skeleton className="h-4 w-40" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
