"use client";

import React, { useState, useCallback } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Activity } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRealtime } from "@/lib/hooks/useRealtime";
import { getSubscriptionsCount } from "@/lib/actions/subscriptions";

interface SubscriptionsCardProps {
  initialCount: number;
  userId: string;
  isCreator: boolean; // This refers to the ROLE of the current user viewing the card
  type: 'active' | 'total'; // 'active' for fans (who they follow), 'total' for creators (who follows them)
}

export function SubscriptionsCard({ initialCount, userId, isCreator, type }: SubscriptionsCardProps) {
  const [count, setCount] = useState(initialCount);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const fetchLatestCount = useCallback(async () => {
    setIsLoading(true);
    try {
      const newCount = await getSubscriptionsCount(userId, type === 'total');
      setCount(newCount);
    } catch (err) {
      console.error("Failed to refetch subscriptions count:", err);
    } finally {
      setIsLoading(false);
    }
  }, [userId, type]);

  // Initial fetch on mount to ensure dynamic data
  React.useEffect(() => {
    fetchLatestCount();
  }, [fetchLatestCount]);

  // Subscribe to real-time changes in the subscriptions table
  // We listen to all changes (*) but requirements specifically mention INSERT and DELETE
  useRealtime(
    "subscriptions",
    (payload) => {
      const newSub = payload.new as any;
      const oldSub = payload.old as any;
      
      // Check if the change is relevant to this user
      // For 'total' (creator view), we care about people subscribing/unsubscribing to them
      // For 'active' (fan view), we care about them subscribing/unsubscribing to others
      const isRelevant = type === 'total' 
        ? (newSub?.creator_id === userId || oldSub?.creator_id === userId)
        : (newSub?.fan_id === userId || oldSub?.fan_id === userId);

      if (isRelevant) {
        fetchLatestCount();
      }
    },
    "*"
  );

  const handleClick = () => {
    // Navigate to subscriptions dashboard without page reload
    router.push("/dashboard/subscriptions");
  };

  const label = type === 'active' ? "Active Subscriptions" : "Total Subscribers";

  return (
    <Card 
      className="bg-zinc-950 border-zinc-800 shadow-xl overflow-hidden group cursor-pointer hover:border-primary/50 transition-all duration-300"
      onClick={handleClick}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <CardHeader className="relative">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium text-zinc-400 uppercase tracking-wider">
            {label}
          </CardTitle>
          <Activity className={`h-4 w-4 transition-colors duration-300 ${isLoading ? 'animate-pulse text-primary' : 'text-amber-500 group-hover:text-amber-400'}`} />
        </div>
        <div className="mt-2 text-3xl font-bold text-white group-hover:text-primary transition-colors duration-300">
          {count}
        </div>
      </CardHeader>
      <CardContent className="relative">
        <div className="text-xs text-zinc-500">
          {type === 'active' ? "Next billing on Mar 12, 2024" : "+8% this week"}
        </div>
        <div className="mt-4 w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
          <div 
            className="bg-amber-500 h-full transition-all duration-1000 ease-out" 
            style={{ width: `${Math.min(100, (count / 20) * 100)}%` }} 
          />
        </div>
      </CardContent>
    </Card>
  );
}
