"use client";

import { use, useEffect, useState } from "react";
import { MOCK_CREATOR, MOCK_CONTENT } from "@/lib/mock-data";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ContentCard } from "@/components/content/content-card";
import { DollarSign, UserPlus, Lock, ChevronLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useRouter } from "next/navigation";

export default function CreatorProfile({ params }: { params: Promise<{ username: string }> }) {
  const router = useRouter();
  const resolvedParams = use(params);
  // In a real app, fetch creator by username. For MVP, use Mock.
  const creator = MOCK_CREATOR;
  
  // Mock check if current user is subscribed
  const isSubscribed = false; 

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Banner */}
      <div className="h-48 w-full bg-muted md:h-64 relative">
        {creator.banner_url && (
            <img 
                src={creator.banner_url} 
                alt="banner" 
                className="w-full h-full object-cover"
            />
        )}
        {/* Back Button */}
        <div className="absolute top-4 left-4 z-50">
           <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => router.push("/dashboard")}
                className="h-10 w-10 rounded-full bg-black/40 text-white hover:bg-black/60 backdrop-blur-md transition-all duration-300 group"
            >
                <ChevronLeft className="h-6 w-6 group-hover:scale-125 transition-transform" />
            </Button>
        </div>
      </div>

      <div className="container mx-auto px-4">
        {/* Profile Header */}
        <div className="relative -mt-16 mb-8 flex flex-col items-center md:flex-row md:items-end md:gap-6">
          <Avatar className="h-32 w-32 border-4 border-background shadow-xl">
            <AvatarImage src={creator.avatar_url} />
            <AvatarFallback>{creator.username[0]}</AvatarFallback>
          </Avatar>
          
          <div className="mt-4 flex flex-1 flex-col items-center text-center md:items-start md:text-left">
            <h1 className="text-3xl font-bold">{creator.username}</h1>
            <p className="text-muted-foreground">{creator.bio}</p>
          </div>

          <div className="mt-6 flex gap-3 md:mb-4">
            <Button className="rounded-full px-6 gap-2">
                <UserPlus className="h-4 w-4" />
                Subscribe
            </Button>
            <Button variant="outline" className="rounded-full gap-2">
                <DollarSign className="h-4 w-4" />
                Tip
            </Button>
          </div>
        </div>

        {/* Content Tabs */}
        <Tabs defaultValue="content" className="w-full">
          <TabsList className="grid w-full grid-cols-3 md:w-[400px]">
            <TabsTrigger value="content">Content</TabsTrigger>
            <TabsTrigger value="membership">Membership</TabsTrigger>
            <TabsTrigger value="about">About</TabsTrigger>
          </TabsList>
          
          <TabsContent value="content" className="mt-8 space-y-6">
            {!isSubscribed && (
                 <div className="rounded-2xl border border-primary/20 bg-primary/5 p-6 text-center mb-8">
                     <p className="text-lg font-medium text-primary">Unlock full access to {creator.username}&apos;s content</p>
                     <p className="text-sm text-muted-foreground mb-4">Join 1.2k other superfans.</p>
                     <Button>Subscribe - $5/mo</Button>
                 </div>
            )}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
               {MOCK_CONTENT.map((content) => (
                   <ContentCard key={content.id} content={content} />
               ))}
               {/* Duplicate for demo grid */}
               {MOCK_CONTENT.map((content) => (
                   <ContentCard key={content.id + "dup"} content={{...content, id: content.id + "dup"}} />
               ))}
            </div>
          </TabsContent>
          
          <TabsContent value="membership">
            <div className="grid gap-6 md:grid-cols-2 lg:max-w-4xl mx-auto mt-8">
                <Card className="relative overflow-hidden border-primary/50">
                    <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-3 py-1 text-xs font-bold rounded-bl-xl ">
                        RECOMMENDED
                    </div>
                    <CardHeader>
                        <CardTitle>Superfan</CardTitle>
                        <div className="text-3xl font-bold mt-2">$5<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2 text-sm">
                            <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-primary" /> Full content access</li>
                            <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-primary" /> Early access to NFTs</li>
                            <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-primary" /> Member-only Discord</li>
                        </ul>
                        <Button className="w-full mt-6 rounded-xl">Join Now</Button>
                    </CardContent>
                </Card>
                 <Card>
                    <CardHeader>
                        <CardTitle>Supporter</CardTitle>
                        <div className="text-3xl font-bold mt-2">$2<span className="text-sm font-normal text-muted-foreground">/mo</span></div>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-muted-foreground" /> Tip jar access</li>
                             <li className="flex items-center gap-2"><div className="h-1.5 w-1.5 rounded-full bg-muted-foreground" /> Supporter badge</li>
                        </ul>
                        <Button variant="outline" className="w-full mt-6 rounded-xl">Join Now</Button>
                    </CardContent>
                </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="about">
             <Card>
                <CardHeader>
                    <CardTitle>About {creator.username}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p>{creator.bio}</p>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <span className="font-semibold block">Joined</span>
                            <span className="text-muted-foreground">Jan 2024</span>
                        </div>
                         <div>
                            <span className="font-semibold block">Location</span>
                            <span className="text-muted-foreground">Los Angeles, CA</span>
                        </div>
                    </div>
                </CardContent>
             </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
