export default function CategoryLoading() {
  return (
    <div className="h-screen w-full bg-black flex flex-col pt-12 animate-pulse overflow-hidden">
        {/* Header Skeleton */}
        <div className="px-8 flex items-center justify-between mb-12">
            <div className="h-10 w-40 bg-zinc-900 rounded-lg" />
            <div className="h-10 w-10 bg-zinc-900 rounded-full" />
        </div>

        {/* Content Skeleton based on TikTok/Spotify styles */}
        <div className="flex-1 flex flex-col md:flex-row gap-8 px-8 overflow-hidden">
            {/* Left/Main Column */}
            <div className="flex-1 space-y-8">
                <div className="h-64 w-full bg-zinc-950 border border-zinc-900 rounded-3xl" />
                <div className="space-y-4">
                    {[1, 2, 3, 4, 5].map(i => (
                        <div key={i} className="h-16 w-full bg-zinc-950 border border-zinc-900 rounded-2xl" />
                    ))}
                </div>
            </div>
            
            {/* Sidebar (if applicable) */}
            <div className="hidden lg:block w-80 space-y-6">
                <div className="h-80 w-full bg-zinc-950 border border-zinc-900 rounded-3xl" />
                <div className="h-40 w-full bg-zinc-900/50 rounded-2xl" />
            </div>
        </div>
    </div>
  );
}
