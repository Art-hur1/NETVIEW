"use client";

import React, { useState } from "react";
import { MOCK_CONTENT } from "@/lib/mock-data";
import { ContentRow } from "@/components/content/content-row";
import { Button } from "@/components/ui/button";
import { Play, Info, X } from "lucide-react";
import Image from "next/image";

import { Content } from "@/types";

export default function FanDashboard() {
  const featuredContent = MOCK_CONTENT[0];
  const [activeContent, setActiveContent] = useState<Content | null>(null);

  const handlePlay = (content: Content) => {
    if (content.content_type === 'video' && content.file_url) {
      setActiveContent(content);
    }
  };
  

  return (
    <div className="min-h-screen bg-black pb-20">
       {/* Hero Section (Netflix Style) */}
       <div className="relative h-[80vh] w-full group">
            <div className="absolute inset-0">
                <Image 
                    src={featuredContent?.thumbnail_url || "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?q=80&w=2070&auto=format&fit=crop"} 
                    alt="Hero"
                    fill
                    priority
                    className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black via-black/50 to-transparent z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
            </div>

            <div className="absolute bottom-[20%] left-4 flex max-w-xl flex-col gap-4 md:left-12 z-20">
                <div className="flex items-center gap-2">
                    <span className="text-sm font-bold tracking-widest text-primary uppercase">Feature Stream</span>
                </div>
                <h1 className="text-5xl font-black text-white md:text-7xl drop-shadow-lg">
                    {featuredContent?.title || "NEON DREAMS"}
                </h1>
                <p className="text-lg text-zinc-300 line-clamp-3 drop-shadow-md">
                    {featuredContent?.description || "Experience the future of digital art in this exclusive behind-the-scenes series."}
                </p>
                
                <div className="flex gap-4 mt-4">
                    <Button 
                        size="lg" 
                        onClick={() => handlePlay(featuredContent as any)}
                        className="gap-2 bg-white text-black hover:bg-white/90 rounded-md px-8 h-14 text-lg font-bold"
                    >
                        <Play className="h-6 w-6 fill-black" />
                        Play
                    </Button>
                    <Button size="lg" variant="secondary" className="gap-2 bg-zinc-600/80 text-white hover:bg-zinc-600/60 rounded-md px-8 h-14 text-lg font-bold backdrop-blur-sm">
                        <Info className="h-6 w-6" />
                        More Info
                    </Button>
                </div>
            </div>
       </div>

       {/* Content Rows */}
       <div className="-mt-32 relative z-10 space-y-8 pl-4 md:pl-0">
            <ContentRow title="Trending Now" items={MOCK_CONTENT.concat(MOCK_CONTENT).concat(MOCK_CONTENT)} aspect="video" onPlay={handlePlay} />
            <ContentRow title="New Releases" items={MOCK_CONTENT.concat(MOCK_CONTENT)} aspect="square" onPlay={handlePlay} />
            <ContentRow title="Watch It Again" items={MOCK_CONTENT} aspect="video" onPlay={handlePlay} />
            <ContentRow title="Top 10 Today" items={MOCK_CONTENT} aspect="portrait" onPlay={handlePlay} />
       </div>
       
       {/* Video Pop Screen (Fullscreen Overlay) */}
       {activeContent && (
           <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-2xl flex items-center justify-center animate-in fade-in zoom-in duration-300">
               {/* Click outside backdrop to close */}
               <div className="absolute inset-0" onClick={() => setActiveContent(null)} />
               
               <div className="relative w-full max-w-6xl aspect-video mx-4 shadow-[0_0_100px_rgba(var(--primary),0.2)] rounded-3xl overflow-hidden border border-white/10 group">
                   <video 
                       src={activeContent.file_url} 
                       autoPlay 
                       controls
                       className="h-full w-full object-contain bg-black"
                   />
                   
                   {/* Close Button Inside Overlay */}
                   <button 
                       onClick={(e) => { e.stopPropagation(); setActiveContent(null); }}
                       className="absolute top-6 right-6 z-[110] h-14 w-14 rounded-full bg-black/40 text-white backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-white hover:text-black hover:scale-110 transition-all group shadow-2xl overflow-hidden"
                   >
                       <X className="h-7 w-7 group-hover:rotate-90 transition-transform duration-500" />
                       <div className="absolute inset-0 bg-gradient-to-tr from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                   </button>

                   {/* Metadata Hint inside player */}
                   <div className="absolute top-6 left-6 z-[110] flex items-center gap-3 bg-black/40 backdrop-blur-xl border border-white/10 px-4 py-2 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                        <span className="text-[10px] font-black uppercase tracking-widest text-white">{activeContent.title}</span>
                   </div>
               </div>
           </div>
       )}
    </div>
  );
}
