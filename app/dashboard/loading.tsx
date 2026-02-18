export default function DashboardLoading() {
  return (
    <div className="space-y-12 pb-12 animate-pulse">
      {/* Hero Section Skeleton */}
      <div className="relative h-[80vh] w-full bg-zinc-950 rounded-3xl overflow-hidden flex items-end p-12">
        <div className="space-y-4 w-full max-w-2xl">
          <div className="h-6 w-32 bg-zinc-900 rounded-full" />
          <div className="h-20 w-full bg-zinc-900 rounded-2xl" />
          <div className="h-6 w-3/4 bg-zinc-900/50 rounded-xl" />
          <div className="flex gap-4 pt-4">
             <div className="h-12 w-40 bg-zinc-900 rounded-xl" />
             <div className="h-12 w-40 bg-zinc-900 rounded-xl" />
          </div>
        </div>
      </div>

      {/* Content Rows Skeletons */}
      {[1, 2].map((row) => (
        <div key={row} className="space-y-6">
          <div className="flex items-center justify-between px-4">
            <div className="h-8 w-48 bg-zinc-900 rounded-lg" />
            <div className="h-4 w-24 bg-zinc-900/50 rounded-md" />
          </div>
          <div className="flex gap-4 overflow-hidden px-4">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="h-44 w-32 sm:w-64 bg-zinc-950 border border-zinc-900 rounded-2xl shrink-0" />
            ))}
          </div>
        </div>
      ))}

      {/* Grid Section Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 px-4">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
          <div key={i} className="aspect-square bg-zinc-950 border border-zinc-900 rounded-2xl" />
        ))}
      </div>
    </div>
  );
}
