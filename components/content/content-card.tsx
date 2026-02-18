"use client";

import { Content } from "@/types";
import { Lock, Play, Music, Image as ImageIcon, Eye, Star } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface ContentCardProps {
  content: Content;
  aspect?: "video" | "square" | "portrait";
  onPlay?: (content: Content) => void;
  showStats?: boolean;
}

export function ContentCard({ content, aspect = "video", onPlay, showStats }: ContentCardProps) {
  const isLocked = content.is_locked;
  const [isHovered, setIsHovered] = useState(false);
  const [isLiked, setIsLiked] = useState(false);

  const Icon =
    content.content_type === "video"
      ? Play
      : content.content_type === "audio"
      ? Music
      : ImageIcon;

  const aspectRatioClass = 
    aspect === "portrait" ? "aspect-[2/3]" :
    aspect === "square" ? "aspect-square" :
    "aspect-video";

  return (
    <div 
        className="group relative flex flex-col gap-2 cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => !isLocked && onPlay && onPlay(content)}
    >
        <div className={cn(
            "relative w-full overflow-hidden rounded-md bg-zinc-900 transition-all duration-300 md:group-hover:scale-110 md:group-hover:z-50 md:group-hover:shadow-[0_0_20px_rgba(0,0,0,0.8)]",
            aspectRatioClass
        )}>
            {isHovered && content.content_type === "video" && !isLocked && content.file_url ? (
                <div className="absolute inset-0 z-10 bg-black">
                     <video 
                        src={content.file_url} 
                        autoPlay 
                        muted 
                        loop 
                        className="h-full w-full object-cover"
                     />
                </div>
            ) : (
                content.thumbnail_url ? (
                    <Image
                        src={content.thumbnail_url}
                        alt={content.title}
                        fill
                        className={cn(
                            "object-cover transition-all duration-500",
                            isLocked ? "blur-md opacity-50" : "group-hover:scale-105"
                        )}
                    />
                ) : (
                    <div className="flex h-full w-full items-center justify-center bg-zinc-800">
                        <Icon className="h-12 w-12 text-zinc-600" />
                    </div>
                )
            )}

            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 z-20" />
            
            {isLocked && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-30">
                <Lock className="mb-2 h-8 w-8 text-white" />
            </div>
            )}

            {!isLocked && !isHovered && (
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-30">
                     <div className="rounded-full bg-white/20 p-4 backdrop-blur-md">
                        <Play className="h-6 w-6 fill-white text-white pl-1" />
                     </div>
                </div>
            )}
            
            {/* Type Badge */}
            <div className="absolute top-2 right-2 rounded bg-black/60 px-2 py-1 text-[10px] font-black text-white uppercase tracking-wider backdrop-blur-md z-30 border border-white/10">
                {content.content_type}
            </div>

            {/* Stats Overlay on Hover for Creator / Analytics */}
            {showStats && (content.views !== undefined || content.likes !== undefined) && (
                <div className="absolute bottom-2 right-2 flex items-center gap-2 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-md border border-white/10">
                        <Eye className="h-3 w-3" />
                        {content.views?.toLocaleString()}
                    </div>
                    <div className="flex items-center gap-1 rounded-full bg-black/60 px-2 py-1 text-[10px] font-bold text-white backdrop-blur-md border border-white/10">
                        <Star className="h-3 w-3 fill-primary text-primary" />
                        {content.likes?.toLocaleString()}
                    </div>
                </div>
            )}
        </div>

        <div className="flex flex-col gap-1 px-1 transition-opacity duration-300 group-hover:opacity-100 group-hover:translate-y-1">
            <h3 className="font-bold leading-tight text-zinc-100 group-hover:text-primary truncate transition-colors">
                {content.title}
            </h3>
            <div className="flex items-center justify-between">
                <p className="text-xs text-zinc-500 line-clamp-1 font-medium italic">
                    {content.description}
                </p>
                {showStats && content.views !== undefined && (
                    <span className="text-[10px] font-bold text-zinc-600 uppercase tracking-tighter">
                        {content.views.toLocaleString()} views
                    </span>
                )}
            </div>
        </div>
    </div>
  );
}
