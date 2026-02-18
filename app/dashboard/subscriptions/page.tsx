"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, Users } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SubscriptionsPage() {
  const router = useRouter();

  return (
    <div className="max-w-6xl mx-auto py-12 px-6 animate-in fade-in duration-700">
      <div className="flex items-center gap-6 mb-10">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => router.push("/wallet")}
          className="h-10 w-10 rounded-full bg-zinc-900/50 text-white hover:bg-zinc-800 backdrop-blur-md transition-all duration-300 group"
        >
          <ChevronLeft className="h-6 w-6 group-hover:scale-125 transition-transform" />
        </Button>
        <h1 className="text-4xl font-black tracking-tighter text-white italic">
          Active <span className="text-primary">Subscriptions</span>
        </h1>
      </div>

      <div className="grid gap-6">
        <div className="bg-zinc-950 border border-zinc-800 rounded-2xl p-12 flex flex-col items-center justify-center text-center space-y-4 shadow-2xl">
          <div className="h-20 w-20 rounded-full bg-primary/10 flex items-center justify-center text-primary">
            <Users className="h-10 w-10" />
          </div>
          <h2 className="text-2xl font-bold text-white">Manage Your Subscriptions</h2>
          <p className="text-zinc-400 max-w-md">
            View and manage all your active subscriptions to your favorite creators. 
            Keep track of renewals, historical payments, and exclusive content access.
          </p>
          <div className="pt-4">
             <Button className="bg-primary hover:bg-primary/90 text-white font-bold px-8">
                Explore More Creators
             </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
