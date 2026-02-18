"use client";

import React, { use, useState, useEffect } from "react";
import { MOCK_CONTENT } from "@/lib/mock-data";
import { ContentCard } from "@/components/content/content-card";
import { DashboardHeader } from "../header";
import { notFound, useRouter } from "next/navigation";
import { Play, Heart, MessageCircle, Share2, MoreHorizontal, ChevronLeft, Music } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import Image from "next/image";

import { useAuth } from "@/context/auth-context";

export default function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = use(params);
  const router = useRouter();
  const { user } = useAuth();
  
  // Validate category
  const validCategories = ["video", "audio", "image"];
  if (!validCategories.includes(category)) {
      notFound();
  }

  // Filter content
  const filteredContent = MOCK_CONTENT.filter(c => c.content_type === category);
  
  // Back Handler
  const handleBack = () => {
      router.push("/dashboard");
  };
  
  // State for active playing video
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());
  const [showComments, setShowComments] = useState<string | null>(null);
  const [shareFeedback, setShareFeedback] = useState(false);
  const [commentInput, setCommentInput] = useState("");
  const [commentsMap, setCommentsMap] = useState<Record<string, Array<{user: string, text: string, time: string}>>>({});

  const INITIAL_COMMENTS = [
      { user: "NeonVibe", text: "This setup is absolutely insane! 🔥", time: "2m ago" },
      { user: "TechFlow", text: "What GPU are you using there?", time: "5m ago" },
      { user: "FutureArtist", text: "Love the lighting in this shot.", time: "12m ago" },
      { user: "NetViewFan", text: "Real-time streaming is so smooth.", time: "1h ago" }
  ];

  const handleSendComment = (contentId: string) => {
      if (!commentInput.trim()) return;
      
      const newEntry = {
          user: user?.username || "You",
          text: commentInput,
          time: "Just now"
      };

      setCommentsMap(prev => ({
          ...prev,
          [contentId]: [...(prev[contentId] || INITIAL_COMMENTS), newEntry]
      }));
      setCommentInput("");
  };

  const toggleLike = (id: string, e: React.MouseEvent) => {
      e.stopPropagation();
      const newLiked = new Set(likedIds);
      if (newLiked.has(id)) newLiked.delete(id);
      else newLiked.add(id);
      setLikedIds(newLiked);
  };

  const shareContent = async (title: string, e: React.MouseEvent) => {
      e.stopPropagation();
      try {
          if (navigator.share) {
              await navigator.share({ title, text: `Check out ${title} on NetView`, url: window.location.href });
          } else {
              await navigator.clipboard.writeText(window.location.href);
              setShareFeedback(true);
              setTimeout(() => setShareFeedback(false), 2000);
          }
      } catch (err) {
          console.error("Share failed", err);
      }
  };

  // TikTok Style Vertical Feed for Video
  if (category === 'video') {
      return (
          <div className="relative h-[calc(100vh-4rem)] w-full bg-black overflow-hidden font-sans">
              {/* Floating Back Button */}
              <div className="absolute top-4 left-4 z-50">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={handleBack}
                    className="h-10 w-10 rounded-full bg-black/40 text-white hover:bg-black/60 backdrop-blur-md transition-all duration-300 group"
                  >
                      <ChevronLeft className="h-6 w-6 group-hover:scale-125 transition-transform" />
                  </Button>
              </div>

              {/* Share Toast */}
              {shareFeedback && (
                  <div className="absolute top-20 left-1/2 -translate-x-1/2 z-[100] bg-white text-black px-6 py-2 rounded-full font-black text-xs uppercase tracking-tighter shadow-2xl animate-in slide-in-from-top-4 duration-300">
                      Link Copied to Clipboard
                  </div>
              )}

              <div className="flex flex-col items-center gap-8 py-8 snap-y snap-mandatory h-full overflow-y-scroll scrollbar-hide">
                  {filteredContent.map((content, index) => (
                      <div 
                        key={`${content.id}-${index}`} 
                        className="relative w-full max-w-md aspect-[9/16] bg-black rounded-xl overflow-hidden snap-center shrink-0 border border-zinc-800 shadow-2xl cursor-pointer group"
                        onClick={() => setPlayingId(playingId === content.id ? null : content.id)}
                      >
                          {/* Video Placeholder / Actual Video Frame */}
                          <div className="absolute inset-0 bg-zinc-900 flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
                              <Image 
                                src={content.thumbnail_url || ""} 
                                alt={content.title} 
                                fill
                                priority={index === 0}
                                className={cn(
                                    "w-full h-full object-cover transition-opacity duration-700",
                                    playingId === content.id ? "opacity-30 blur-sm" : "opacity-60"
                                )}
                              />
                              {playingId === content.id ? (
                                  <div className="absolute inset-0 flex items-center justify-center bg-black">
                                      {content.file_url ? (
                                          <video 
                                            src={content.file_url} 
                                            className="h-full w-full object-cover" 
                                            autoPlay 
                                            loop 
                                            playsInline
                                          />
                                      ) : (
                                          <div className="flex flex-col items-center gap-4">
                                            <div className="h-20 w-20 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                                            <span className="text-white text-xs font-bold uppercase tracking-widest animate-pulse">Streaming Real-Time...</span>
                                          </div>
                                      )}
                                  </div>
                              ) : (
                                  <div className="relative">
                                      <div className="absolute -inset-4 bg-primary/20 rounded-full blur-xl animate-pulse" />
                                      <Play className="h-20 w-20 text-white/90 fill-white relative z-10" />
                                  </div>
                              )}
                          </div>
                          
                          {/* Overlay Info */}
                          <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black via-black/60 to-transparent">
                              <div className="flex items-center gap-2 mb-2">
                                  <Badge className="bg-primary text-[10px] font-black italic">LIVE</Badge>
                                  <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">Real-Time Data</span>
                              </div>
                              <h3 className="text-white font-black text-2xl drop-shadow-lg leading-tight mb-2">{content.title}</h3>
                              <p className="text-zinc-300 text-sm line-clamp-2 drop-shadow-md font-medium">{content.description}</p>
                          </div>

                          {/* Right Side Actions */}
                          <div className="absolute right-4 bottom-24 flex flex-col gap-8 items-center z-20">
                              <div className="flex flex-col items-center gap-1 group/action">
                                  <div 
                                    onClick={(e) => toggleLike(content.id, e)}
                                    className={cn(
                                        "bg-zinc-900/80 p-4 rounded-full transition-all duration-300 cursor-pointer backdrop-blur-md border border-white/10 group-active/action:scale-90",
                                        likedIds.has(content.id) ? "bg-red-500 border-red-400 shadow-[0_0_20px_rgba(239,68,68,0.5)]" : "hover:bg-primary"
                                    )}
                                  >
                                      <Heart className={cn("h-7 w-7", likedIds.has(content.id) ? "fill-white text-white" : "text-white")} />
                                  </div>
                                  <span className="text-xs font-black text-white drop-shadow-md tracking-tighter">
                                      {(likedIds.has(content.id) ? 49.0 : 48.9).toFixed(1)}k
                                  </span>
                              </div>
                              <div className="flex flex-col items-center gap-1 group/action">
                                  <div 
                                    onClick={(e) => { e.stopPropagation(); setShowComments(content.id); }}
                                    className="bg-zinc-900/80 p-4 rounded-full hover:bg-zinc-700 transition-all duration-300 cursor-pointer backdrop-blur-md border border-white/10 group-active/action:scale-90"
                                  >
                                      <MessageCircle className="h-7 w-7 text-white" />
                                  </div>
                                  <span className="text-xs font-black text-white drop-shadow-md tracking-tighter">452</span>
                              </div>
                               <div 
                                onClick={(e) => shareContent(content.title, e)}
                                className="bg-zinc-900/80 p-4 rounded-full hover:bg-zinc-700 transition-all duration-300 cursor-pointer backdrop-blur-md border border-white/10 group-active/action:scale-90"
                               >
                                  <Share2 className="h-7 w-7 text-white" />
                              </div>
                          </div>

                          {/* Inline Comment Drawer */}
                          {showComments === content.id && (
                              <div 
                                className="absolute inset-0 z-50 bg-black/80 backdrop-blur-md animate-in slide-in-from-bottom duration-500 overflow-hidden flex flex-col pt-12"
                                onClick={(e) => e.stopPropagation()}
                              >
                                  <div className="flex items-center justify-between px-6 mb-6">
                                      <h4 className="text-white font-black uppercase tracking-tighter text-lg">Comments</h4>
                                      <Button variant="ghost" size="icon" onClick={() => setShowComments(null)} className="text-zinc-400 hover:text-white hover:bg-white/10 rounded-full">
                                          <MoreHorizontal className="h-6 w-6" />
                                      </Button>
                                  </div>
                                  <div className="flex-1 overflow-y-auto px-6 space-y-6 scrollbar-hide pb-20">
                                      {(commentsMap[content.id] || INITIAL_COMMENTS).map((comment, i) => (
                                          <div key={i} className="flex gap-4">
                                              <div className="h-8 w-8 rounded-full bg-zinc-800 border border-zinc-700 shrink-0 overflow-hidden relative">
                                                  <Image 
                                                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${comment.user}`} 
                                                    alt="" 
                                                    fill
                                                    unoptimized
                                                  />
                                              </div>
                                              <div>
                                                  <div className="flex items-center gap-2 mb-1">
                                                      <span className="text-xs font-black text-white">{comment.user}</span>
                                                      <span className="text-[10px] text-zinc-500">{comment.time}</span>
                                                  </div>
                                                  <p className="text-sm text-zinc-300 font-medium">{comment.text}</p>
                                              </div>
                                          </div>
                                      ))}
                                  </div>
                                  <div className="absolute bottom-4 left-4 right-4 bg-zinc-900 border border-white/10 rounded-full p-2 flex items-center gap-2">
                                      <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-xs uppercase">
                                          {user?.username?.[0] || 'U'}
                                      </div>
                                      <input 
                                        type="text" 
                                        value={commentInput}
                                        onChange={(e) => setCommentInput(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && handleSendComment(content.id)}
                                        placeholder="Add a comment..." 
                                        className="bg-transparent border-none focus:ring-0 text-white text-sm flex-1 outline-none"
                                      />
                                      <Button 
                                        size="sm" 
                                        onClick={() => handleSendComment(content.id)}
                                        className="rounded-full bg-primary font-black text-xs uppercase h-8 px-4"
                                      >
                                          Send
                                      </Button>
                                  </div>
                              </div>
                          )}
                      </div>
                  ))}
              </div>
          </div>
      )
  }

  // Handle Audio Playback
  useEffect(() => {
    if (category === 'audio' && playingId) {
        const content = filteredContent.find(c => c.id === playingId);
        if (content?.file_url) {
            const audio = document.getElementById('global-audio-player') as HTMLAudioElement;
            if (audio) {
                audio.src = content.file_url;
                audio.play().catch(e => console.error("Audio play failed", e));
            }
        }
    } else if (category === 'audio' && !playingId) {
        const audio = document.getElementById('global-audio-player') as HTMLAudioElement;
        if (audio) audio.pause();
    }
  }, [playingId, category, filteredContent]);

  // Spotify Style List for Audio
  if (category === 'audio') {
      return (
          <div className="max-w-6xl mx-auto py-12 px-6">
              <audio id="global-audio-player" className="hidden" />
              {/* Back Button */}
              <div className="mb-10">
                 <Button 
                    variant="ghost" 
                    size="icon"
                    onClick={handleBack}
                    className="h-10 w-10 rounded-full bg-black/40 text-white hover:bg-black/60 backdrop-blur-md transition-all duration-300 group"
                  >
                      <ChevronLeft className="h-6 w-6 group-hover:scale-125 transition-transform" />
                  </Button>
              </div>

              <div className="flex flex-col md:flex-row items-center md:items-end gap-10 mb-16 px-4">
                  <div 
                    onClick={() => setPlayingId(playingId ? null : filteredContent[0]?.id)}
                    className="h-64 w-64 bg-gradient-to-br from-primary via-indigo-600 to-purple-700 shadow-[0_0_50px_rgba(var(--primary),0.3)] flex items-center justify-center rounded-2xl relative group cursor-pointer overflow-hidden active:scale-95 transition-transform"
                  >
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors" />
                      <Music className={cn("h-32 w-32 text-white drop-shadow-2xl transition-transform duration-500", playingId ? "scale-110 animate-pulse" : "group-hover:scale-110")} />
                      <div className={cn(
                          "absolute bottom-4 right-4 h-16 w-16 bg-primary rounded-full flex items-center justify-center shadow-2xl transition-all duration-300",
                          playingId ? "translate-y-0" : "translate-y-20 group-hover:translate-y-0"
                      )}>
                          {playingId ? (
                              <div className="flex gap-1 h-6 items-center">
                                  <div className="w-1.5 h-full bg-black rounded-full animate-[bounce_0.6s_infinite]" />
                                  <div className="w-1.5 h-full bg-black rounded-full animate-[bounce_0.8s_infinite]" />
                                  <div className="w-1.5 h-full bg-black rounded-full animate-[bounce_0.7s_infinite]" />
                              </div>
                          ) : (
                             <Play className="h-8 w-8 text-black fill-black" />
                          )}
                      </div>
                  </div>
                  <div className="flex flex-col gap-4 text-center md:text-left">
                       <div className="flex items-center justify-center md:justify-start gap-2">
                           <Badge className="bg-white/10 text-white border-white/20">Playlist</Badge>
                           <span className="text-[10px] font-black uppercase tracking-[0.2em] text-primary animate-pulse">Live Now</span>
                       </div>
                       <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none italic">NETVIEW SOUNDS</h1>
                       <div className="flex items-center justify-center md:justify-start gap-3 mt-2">
                            <div className="h-6 w-6 rounded-full bg-zinc-800" />
                            <p className="text-zinc-400 font-medium">Curated by <span className="text-white font-bold">NetView Editor</span> • <span className="text-white">{filteredContent.length} items</span> • <span className="text-zinc-500">Updated seconds ago</span></p>
                       </div>
                  </div>
              </div>

               <div className="bg-zinc-950/50 rounded-3xl border border-zinc-900 p-2 shadow-2xl backdrop-blur-3xl">
                   {/* Header Row */}
                   <div className="grid grid-cols-[3rem_1fr_auto_4rem] gap-6 px-8 py-4 text-[10px] text-zinc-500 font-black uppercase tracking-[0.3em] border-b border-zinc-900">
                       <div className="text-center">#</div>
                       <div>Title / Artist</div>
                       <div className="hidden sm:block">Real-Time Upload</div>
                       <div className="text-center">Live</div>
                   </div>

                   {/* List Items */}
                   <div className="divide-y divide-zinc-900/50">
                        {filteredContent.map((content, idx) => {
                            // Generate a more "real-time" looking date
                            const timeAgo = idx === 0 ? "Just Now" : idx < 5 ? `${idx * 2} min ago` : `${idx}h ago`;
                            
                            return (
                                 <div 
                                    key={content.id} 
                                    onClick={() => setPlayingId(playingId === content.id ? null : content.id)}
                                    className={cn(
                                        "grid grid-cols-[3rem_1fr_auto_4rem] gap-6 px-8 py-5 transition-all duration-300 group items-center cursor-pointer border-l-2",
                                        playingId === content.id ? "bg-white/10 border-primary" : "hover:bg-white/5 border-transparent"
                                    )}
                                >
                                    <div className={cn(
                                        "text-center font-black italic",
                                        playingId === content.id ? "text-primary animate-pulse" : "text-zinc-600 group-hover:text-primary"
                                    )}>
                                        {playingId === content.id ? (
                                            <div className="flex justify-center gap-[2px] h-3 items-end">
                                                <div className="w-1 bg-primary animate-[bounce_1s_infinite]" />
                                                <div className="w-1 bg-primary animate-[bounce_1.2s_infinite]" />
                                                <div className="w-1 bg-primary animate-[bounce_0.8s_infinite]" />
                                            </div>
                                        ) : idx + 1}
                                    </div>
                                    <div className="flex items-center gap-6 overflow-hidden">
                                        <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg">
                                            <Image 
                                                src={content.thumbnail_url || ""} 
                                                alt={content.title}
                                                fill
                                                className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" 
                                            />
                                            <div className={cn(
                                                "absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity",
                                                playingId === content.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                                            )}>
                                                {playingId === content.id ? (
                                                     <div className="h-6 w-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                                                ) : (
                                                    <Play className="h-6 w-6 text-white fill-white" />
                                                )}
                                            </div>
                                        </div>
                                        <div className="truncate">
                                            <div className={cn(
                                                "font-black text-lg transition-colors truncate tracking-tight",
                                                playingId === content.id ? "text-primary" : "text-white group-hover:text-primary"
                                            )}>{content.title}</div>
                                            <div className="text-xs text-zinc-500 font-bold uppercase tracking-widest">{content.creator_id}</div>
                                        </div>
                                    </div>
                                    <div className="hidden sm:block text-xs font-bold text-zinc-500 italic uppercase">{timeAgo}</div>
                                    <div className="flex justify-center">
                                        <Button 
                                            variant="ghost" 
                                            size="icon" 
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                toggleLike(content.id, e);
                                            }}
                                            className="h-10 w-10 hover:bg-primary hover:text-black rounded-full transition-all group/heart"
                                        >
                                            <Heart className={cn(
                                                "h-5 w-5",
                                                likedIds.has(content.id) ? "text-red-500 fill-red-500" : "text-zinc-600 group-hover/heart:text-black group-hover/heart:fill-black"
                                            )} />
                                        </Button>
                                    </div>
                                </div>
                            );
                        })}
                   </div>
               </div>
          </div>
      )
  }

  // Default Grid for Images (Netflix/Instagram style)
  return (
    <div className="space-y-8 p-4 md:p-8 animate-in fade-in duration-700">
      <div className="flex items-center gap-6 pt-2">
           <Button 
                variant="ghost" 
                size="icon" 
                onClick={handleBack}
                className="h-10 w-10 rounded-full bg-black/40 text-white hover:bg-black/60 backdrop-blur-md transition-all duration-300 group shrink-0"
            >
                <ChevronLeft className="h-6 w-6 group-hover:scale-125 transition-transform" />
            </Button>
           <h1 className="text-4xl font-black tracking-tighter capitalize text-white italic">
            {category} <span className="text-primary">Gallery</span>
           </h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filteredContent.map((content, index) => (
          <ContentCard key={`${content.id}-${index}`} content={content} aspect="square" />
        ))}
         {filteredContent.map((content, index) => (
            <ContentCard key={`${content.id}-dup-${index}`} content={{...content, id: content.id + "-dup"}} aspect="square" />
        ))}
      </div>
    </div>
  );
}
