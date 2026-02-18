export default function WalletLoading() {
  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 animate-pulse">
      {/* Header Skeleton */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="h-10 w-48 bg-zinc-900 rounded-lg" />
          <div className="h-4 w-72 bg-zinc-900/50 rounded-md" />
        </div>
        <div className="flex gap-3">
          <div className="h-10 w-32 bg-zinc-900 rounded-xl" />
          <div className="h-10 w-32 bg-zinc-900 rounded-xl" />
        </div>
      </div>

      <div className="h-12 w-64 bg-zinc-900/50 rounded-lg mb-8" />

      {/* Stats Grid Skeleton */}
      <div className="grid gap-6 md:grid-cols-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-44 bg-zinc-950 border border-zinc-900 rounded-3xl" />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-4 mt-8">
        {/* Main Chart Skeleton */}
        <div className="lg:col-span-3 h-[400px] bg-zinc-950 border border-zinc-900 rounded-3xl" />
        {/* Sidebar Skeletons */}
        <div className="space-y-6">
          <div className="h-48 bg-zinc-950 border border-zinc-900 rounded-3xl" />
          <div className="h-64 bg-zinc-950 border border-zinc-900 rounded-3xl" />
        </div>
      </div>

      {/* Transactions List Skeleton */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="h-96 bg-zinc-950 border border-zinc-900 rounded-3xl" />
        <div className="lg:col-span-2 h-96 bg-zinc-950 border border-zinc-900 rounded-3xl" />
      </div>
    </div>
  );
}
