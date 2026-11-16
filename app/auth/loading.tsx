import { Skeleton } from '@/components/Skeleton';

export default function AuthLoading() {
  return (
    <div aria-label="Loading sign in" className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Card */}
        <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-xl">
          {/* Green header */}
          <div className="bg-brand-green p-8 space-y-3">
            <Skeleton className="mx-auto h-14 w-14 rounded-full bg-white/20" />
            <Skeleton className="mx-auto h-7 w-48 bg-white/20" />
            <Skeleton className="mx-auto h-4 w-56 bg-white/20" />
          </div>

          {/* Form */}
          <div className="p-8 space-y-5">
            {/* Role tabs */}
            <div className="flex gap-1 rounded-full border border-border bg-surface-secondary p-1">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} className="h-9 flex-1 rounded-full" />
              ))}
            </div>

            {Array.from({ length: 2 }).map((_, i) => (
              <div key={i} className="space-y-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-11 w-full rounded-xl" />
              </div>
            ))}

            <Skeleton className="h-12 w-full rounded-full" />

            <div className="text-center">
              <Skeleton className="mx-auto h-4 w-48" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
