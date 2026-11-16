import {
  SkeletonHero,
  SkeletonMetricBar,
  Skeleton,
  SkeletonCard,
  SkeletonArticleCard,
} from '@/components/Skeleton';

export default function HomeLoading() {
  return (
    <div aria-label="Loading page content" className="min-h-screen bg-background">
      {/* Hero skeleton */}
      <SkeletonHero />

      {/* Metrics skeleton */}
      <SkeletonMetricBar count={4} />

      {/* Pillars section skeleton */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <Skeleton className="mx-auto h-7 w-40 rounded-full" />
          <Skeleton className="mx-auto h-10 w-96" />
          <Skeleton className="mx-auto h-4 w-72" />
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      </section>

      {/* News + Events skeleton */}
      <section className="border-t border-border bg-surface-secondary py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <Skeleton className="h-8 w-56" />
              <SkeletonArticleCard />
              <SkeletonArticleCard />
            </div>
            <div className="lg:col-span-5 space-y-4">
              <Skeleton className="h-8 w-48" />
              <SkeletonCard />
              <SkeletonCard />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner skeleton */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <Skeleton className="h-56 w-full rounded-2xl" />
      </section>
    </div>
  );
}
