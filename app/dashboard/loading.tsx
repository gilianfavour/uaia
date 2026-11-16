import { Skeleton, SkeletonCard, SkeletonTable } from '@/components/Skeleton';

export default function DashboardLoading() {
  return (
    <div aria-label="Loading dashboard" className="min-h-screen bg-background">
      {/* Top welcome bar */}
      <section className="border-b border-border bg-brand-green px-6 py-8 sm:px-8 lg:px-10 text-white">
        <div className="mx-auto max-w-7xl flex items-center justify-between">
          <div className="space-y-2">
            <Skeleton className="h-5 w-32 bg-white/20" />
            <Skeleton className="h-9 w-72 bg-white/20" />
          </div>
          <Skeleton className="h-10 w-10 rounded-full bg-white/20" />
        </div>
      </section>

      {/* Stats row */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-xl border-l-4 border-brand-green bg-surface p-6 shadow-sm space-y-2">
              <Skeleton className="h-9 w-16" />
              <Skeleton className="h-4 w-full" />
            </div>
          ))}
        </div>
      </section>

      {/* Main content */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            <Skeleton className="h-7 w-48" />
            <SkeletonTable rows={6} columns={5} />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-7 w-36" />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        </div>
      </section>
    </div>
  );
}
