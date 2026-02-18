"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Transaction } from "@/types";
import { getLatestTransactions } from "@/lib/actions/transactions";
import { useRealtime } from "@/lib/hooks/useRealtime";
import { formatRelativeTime, cn } from "@/lib/utils";
import Image from "next/image";
import { MOCK_TRANSACTIONS } from "@/lib/mock-data";

interface LiveFeedProps {
  userId: string;
}

export function LiveFeed({ userId }: LiveFeedProps) {
  const [activities, setActivities] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchActivities = useCallback(async () => {
    try {
      const data = await getLatestTransactions(userId, 10);
      if (data.length === 0) {
        setActivities(MOCK_TRANSACTIONS);
      } else {
        setActivities(data);
      }
    } catch (err) {
      console.error("Failed to fetch live feed:", err);
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchActivities();
  }, [fetchActivities]);

  // Handle Realtime Updates
  useRealtime<Transaction>(
    "transactions",
    (payload) => {
      if (payload.eventType === "INSERT") {
        const newTransaction = payload.new as Transaction;
        
        // Only prepend if the transaction is for the current user
        if (newTransaction.user_id === userId) {
          setActivities((prev) => [newTransaction, ...prev.slice(0, 9)]);
        }
      }
    },
    "INSERT"
  );

  const getActionDetails = (txn: Transaction) => {
    switch (txn.type) {
      case 'subscription':
        return { action: "subscribed", amountColor: "text-green-500" };
      case 'purchase':
        return { action: "unlocked content", amountColor: "text-blue-500" };
      case 'tip':
        return { action: "tipped", amountColor: "text-amber-500" };
      default:
        return { action: txn.type, amountColor: "text-zinc-500" };
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4 p-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-3 animate-pulse">
            <div className="h-8 w-8 rounded-full bg-zinc-800" />
            <div className="flex-1 space-y-2">
              <div className="h-2 w-24 bg-zinc-800 rounded" />
              <div className="h-2 w-16 bg-zinc-800 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="divide-y divide-zinc-900 max-h-[400px] overflow-y-auto scrollbar-hide">
      {activities.length === 0 ? (
        <div className="p-8 text-center text-zinc-500 text-xs italic">
          No recent activity found.
        </div>
      ) : (
        activities.map((txn, index) => {
          const { action, amountColor } = getActionDetails(txn);
          const isVeryRecent = new Date().getTime() - new Date(txn.created_at).getTime() < 30000;

          return (
            <div 
              key={txn.id} 
              className={cn(
                "p-4 transition-all duration-500 group relative overflow-hidden",
                "hover:bg-white/[0.02] border-l-2 border-transparent",
                isVeryRecent ? "animate-in slide-in-from-top-4 fade-in border-primary bg-primary/5" : "hover:border-primary/30"
              )}
            >
              {/* Subtle background glow for very recent items */}
              {isVeryRecent && (
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-transparent pointer-events-none" />
              )}

              <div className="flex items-center justify-between relative z-10">
                <div className="flex items-center gap-4">
                  <div className="relative">
                    <div className="h-10 w-10 rounded-full bg-zinc-900 border border-zinc-800 p-0.5 overflow-hidden shadow-2xl transition-transform duration-300 group-hover:scale-110">
                      <div className="h-full w-full rounded-full overflow-hidden relative">
                        <Image 
                          src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${txn.sender_name || txn.id}`} 
                          alt="" 
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    </div>
                    {isVeryRecent && (
                      <div className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-red-500 border-2 border-black animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]" />
                    )}
                  </div>
                  
                  <div className="flex flex-col gap-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[12px] font-black text-white tracking-tight group-hover:text-primary transition-colors">
                        {txn.sender_name || "Anonymous User"}
                      </span>
                      {isVeryRecent && (
                        <span className="text-[8px] font-black bg-primary text-black px-1.5 rounded-full uppercase tracking-widest italic animate-bounce">
                          New
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest leading-none">
                      {action}
                    </span>
                  </div>
                </div>

                <div className="text-right flex flex-col items-end gap-1">
                  <div className={cn("text-sm font-black tracking-tighter", amountColor)}>
                    +${txn.amount.toFixed(2)}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[9px] text-zinc-600 font-black uppercase tracking-[0.2em]">
                      {formatRelativeTime(txn.created_at)}
                    </span>
                    {/* Tiny activity dot */}
                    <div className={cn(
                      "h-1 w-1 rounded-full",
                      isVeryRecent ? "bg-primary animate-pulse" : "bg-zinc-800"
                    )} />
                  </div>
                </div>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
