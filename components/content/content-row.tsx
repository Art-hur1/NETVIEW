"use client";

import { Content } from "@/types";
import { ContentCard } from "./content-card";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ContentRowProps {
  title: string;
  items: Content[];
  aspect?: "video" | "square" | "portrait";
  onPlay?: (content: Content) => void;
}

export function ContentRow({ title, items, aspect = "video", onPlay }: ContentRowProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 800;
      const targetScroll =
        direction === "left"
          ? scrollContainerRef.current.scrollLeft - scrollAmount
          : scrollContainerRef.current.scrollLeft + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: targetScroll,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="space-y-4 py-8">
      <div className="flex items-center justify-between px-4 md:px-8">
        <h2 className="text-xl font-bold text-white md:text-2xl">{title}</h2>
        <div className="flex gap-2">
            
        </div>
      </div>
      
      <div className="group relative">
        <Button
            variant="ghost" 
            size="icon"
            className="absolute left-0 top-1/2 z-20 hidden -translate-y-1/2 h-full w-12 bg-black/50 text-white hover:bg-black/70 md:group-hover:flex"
            onClick={() => scroll('left')}
        >
            <ChevronLeft className="h-8 w-8" />
        </Button>

        <div
          ref={scrollContainerRef}
          className="flex gap-4 overflow-x-auto px-4 pb-4 md:px-8 scrollbar-hide snap-x"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item, index) => (
            <div key={`${item.id}-${index}`} className="w-[300px] flex-none snap-start">
              <ContentCard content={item} aspect={aspect} onPlay={onPlay} />
            </div>
          ))}
        </div>

        <Button
            variant="ghost" 
            size="icon"
            className="absolute right-0 top-1/2 z-20 hidden -translate-y-1/2 h-full w-12 bg-black/50 text-white hover:bg-black/70 md:group-hover:flex"
            onClick={() => scroll('right')}
        >
            <ChevronRight className="h-8 w-8" />
        </Button>
      </div>
    </div>
  );
}
