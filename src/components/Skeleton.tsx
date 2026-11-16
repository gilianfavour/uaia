import { ReactNode } from 'react';

interface SkeletonProps {
  className?: string;
}

export function Skeleton({ className = '' }: SkeletonProps) {
  return (
    <div
      className={`skeleton-shimmer rounded-lg ${className}`}
      aria-hidden="true"
    />
  );
}

export function SkeletonText({ lines = 3, className = '' }: { lines?: number; className?: string }) {
  return (
    <div className={`space-y-2.5 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={`h-3 ${i === lines - 1 ? 'w-4/5' : 'w-full'}`}
        />
      ))}
    </div>
  );
}

export function SkeletonCard({ className = '' }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-border bg-surface p-6 shadow-sm ${className}`}>
      <Skeleton className="h-6 w-2/3 mb-4" />
      <SkeletonText lines={3} />
      <Skeleton className="mt-4 h-9 w-28" />
    </div>
  );
}

export function SkeletonAvatar({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizeClasses = {
    sm: 'h-10 w-10',
    md: 'h-16 w-16',
    lg: 'h-24 w-24',
  };
  return <Skeleton className={`${sizeClasses[size]} rounded-full`} />;
}

export function SkeletonTable({ rows = 5, columns = 4 }: { rows?: number; columns?: number }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-border bg-surface-secondary">
            <tr>
              {Array.from({ length: columns }).map((_, i) => (
                <th key={i} className="px-4 py-3.5">
                  <Skeleton className="h-3 w-20" />
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {Array.from({ length: rows }).map((_, i) => (
              <tr key={i}>
                {Array.from({ length: columns }).map((_, j) => (
                  <td key={j} className="px-4 py-3.5">
                    <Skeleton className="h-3 w-full" />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function SkeletonHero({ className = '' }: { className?: string }) {
  return (
    <section className={`relative overflow-hidden bg-brand-green py-16 sm:py-20 lg:py-24 text-white ${className}`}>
      <div className="absolute inset-0 bg-gradient-to-br from-[#1e6030] via-brand-green/95 to-[#1d6b4a]/85" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <Skeleton className="h-6 w-64 bg-white/20" />
            <Skeleton className="h-16 w-full bg-white/20" />
            <Skeleton className="h-12 w-5/6 bg-white/20" />
            <Skeleton className="h-6 w-3/4 bg-white/20" />
            <div className="flex gap-4 pt-2">
              <Skeleton className="h-12 w-48 rounded-full bg-white/20" />
              <Skeleton className="h-12 w-56 rounded-full bg-white/20" />
            </div>
          </div>
          <div className="lg:col-span-5">
            <Skeleton className="h-96 w-full rounded-2xl bg-white/10" />
          </div>
        </div>
      </div>
    </section>
  );
}

export function SkeletonMetricBar({ count = 4 }: { count?: number }) {
  return (
    <section className="border-b border-border bg-surface py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="rounded-xl border-l-4 border-brand-green bg-surface p-6 shadow-sm">
              <Skeleton className="h-10 w-24 mb-2" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-3 w-32 mt-1" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function SkeletonGrid({ count = 6, columns = 3 }: { count?: number; columns?: number }) {
  const gridClass = columns === 2 ? 'sm:grid-cols-2' : columns === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2 lg:grid-cols-4';
  
  return (
    <div className={`grid gap-6 ${gridClass}`}>
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  );
}

export function PageLoader({ children }: { children?: ReactNode }) {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center space-y-4">
        <div className="inline-block">
          <svg
            className="animate-spin h-12 w-12 text-brand-green"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="3"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        </div>
        {children && <p className="text-sm font-medium text-slate-500">{children}</p>}
      </div>
    </div>
  );
}

export function SkeletonLeaderCard({ className = '' }: { className?: string }) {
  return (
    <article className={`overflow-hidden rounded-xl border border-border bg-surface shadow-sm ${className}`}>
      <Skeleton className="aspect-[4/3] w-full" />
      <div className="p-6 space-y-3">
        <Skeleton className="h-6 w-4/5" />
        <Skeleton className="h-4 w-3/5" />
        <SkeletonText lines={2} />
        <div className="border-t border-border pt-4 mt-4">
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
    </article>
  );
}

export function SkeletonArticleCard({ className = '' }: { className?: string }) {
  return (
    <article className={`overflow-hidden rounded-xl border border-border bg-surface p-5 shadow-sm flex gap-5 ${className}`}>
      <Skeleton className="h-36 w-44 shrink-0 rounded-lg" />
      <div className="flex flex-col justify-between flex-1">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Skeleton className="h-5 w-20 rounded-full" />
            <Skeleton className="h-4 w-16" />
          </div>
          <Skeleton className="h-5 w-full" />
          <Skeleton className="h-5 w-4/5" />
          <SkeletonText lines={2} />
        </div>
        <Skeleton className="h-4 w-24 mt-3" />
      </div>
    </article>
  );
}
