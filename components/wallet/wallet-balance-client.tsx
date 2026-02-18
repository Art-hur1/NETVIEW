"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Wallet as WalletIcon, TrendingUp, AlertCircle, Loader2 } from "lucide-react";
import { useRealtime } from "@/lib/hooks/useRealtime";
import { getWalletBalance } from "@/lib/actions/wallet";
import { cn } from "@/lib/utils";

interface WalletBalanceClientProps {
  initialBalance: number;
  userId: string;
  isCreator: boolean;
}

export function WalletBalanceClient({ initialBalance, userId, isCreator }: WalletBalanceClientProps) {
  const [balance, setBalance] = useState<number>(initialBalance);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchLatestBalance = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const newBalance = await getWalletBalance(userId);
      setBalance(newBalance);
    } catch (err) {
      console.error("Failed to refetch balance:", err);
      setError("Failed to update balance");
    } finally {
      setIsLoading(false);
    }
  }, [userId]);

  // Subscribe to real-time changes in the transactions table
  useRealtime(
    "transactions",
    (payload) => {
      // Check if the change is relevant to this user
      const newTxn = payload.new as any;
      const oldTxn = payload.old as any;
      
      if (newTxn?.user_id === userId || oldTxn?.user_id === userId) {
        fetchLatestBalance();
      }
    },
    "*"
  );

  return (
    <div className="relative group">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-zinc-400 uppercase tracking-wider">
          {isCreator ? "Available Balance" : "Wallet Balance"}
        </span>
        <div className="flex items-center gap-2">
          {isLoading && <Loader2 className="h-3 w-3 text-primary animate-spin" />}
          <WalletIcon className={cn("h-4 w-4 transition-colors", error ? "text-red-500" : "text-primary")} />
        </div>
      </div>
      
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-3xl font-bold text-white">
          ${balance.toFixed(2)}
        </span>
        {error && (
          <div className="flex items-center gap-1 text-[10px] text-red-500 animate-pulse">
            <AlertCircle className="h-3 w-3" />
            {error}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-green-500 bg-green-500/10 w-fit px-3 py-1 rounded-full border border-green-500/20">
        <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
        Live Updates Active
      </div>
    </div>
  );
}
