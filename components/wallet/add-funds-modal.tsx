"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  X, 
  DollarSign, 
  Loader2,
  Lock,
  CreditCard,
  ShieldCheck
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface AddFundsModalProps {
  isOpen: boolean;
  onClose: () => void;
  userId: string;
}

export function AddFundsModal({ isOpen, onClose, userId }: AddFundsModalProps) {
  const [amount, setAmount] = useState<string>("20");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleOutsideClick);
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAddFunds = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await fetch("/api/stripe/add-funds", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: parseFloat(amount),
          userId: userId,
        }),
      });

      const data = await response.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        throw new Error(data.error || "Failed to create checkout session");
      }
    } catch (err: any) {
      console.error("Add funds error:", err);
      setError(err.message);
      setIsLoading(false);
    }
  };

  const quickAmounts = ["10", "20", "50", "100"];

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
      <div 
        ref={modalRef}
        className="relative w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300"
      >
        {/* Banner Section */}
        <div className="h-40 w-full bg-gradient-to-br from-primary/30 via-indigo-900/40 to-black p-8 flex items-end justify-between relative">
            <div className="absolute top-6 right-6">
                 <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={onClose}
                    className="h-10 w-10 rounded-full bg-black/40 text-white hover:bg-black/60 border border-white/10"
                 >
                    <X className="h-5 w-5" />
                 </Button>
            </div>
            <div className="flex items-center gap-5">
                <div className="h-20 w-20 rounded-3xl bg-primary flex items-center justify-center shadow-2xl border border-white/20 rotate-3">
                    <DollarSign className="h-10 w-10 text-white" />
                </div>
                <div className="mb-2">
                    <h2 className="text-3xl font-black text-white tracking-tighter italic">TOP UP WALLET</h2>
                    <p className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.2em]">Instant Credit via Stripe</p>
                </div>
            </div>
        </div>

        {/* Content Section */}
        <div className="p-8 space-y-8">
            <div className="space-y-4">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Select Amount</span>
                <div className="grid grid-cols-4 gap-3">
                    {quickAmounts.map((q) => (
                        <button
                            key={q}
                            onClick={() => setAmount(q)}
                            className={cn(
                                "py-3 rounded-2xl border font-bold transition-all duration-300 active:scale-95",
                                amount === q 
                                    ? "bg-primary border-primary text-white shadow-[0_0_20px_rgba(var(--primary),0.3)]" 
                                    : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:border-zinc-700 hover:text-white"
                            )}
                        >
                            ${q}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-4">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Custom Amount</span>
                <div className="relative group">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-primary font-black text-2xl group-focus-within:scale-110 transition-transform">$</div>
                    <Input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        className="h-16 pl-12 bg-zinc-900/50 border-zinc-800 rounded-2xl text-3xl font-black text-white focus:border-primary focus:ring-primary/20 transition-all placeholder:text-zinc-800"
                        placeholder="0.00"
                    />
                </div>
            </div>

            {error && (
                <div className="flex items-center gap-2 p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs font-bold leading-relaxed">
                    <Lock className="h-4 w-4 shrink-0" />
                    {error}
                </div>
            )}

            <div className="pt-4 space-y-4">
                <Button
                    className="w-full h-16 bg-primary hover:bg-primary/90 text-white font-black text-xl rounded-2xl shadow-[0_0_30px_rgba(var(--primary),0.4)] transition-all active:scale-95 disabled:opacity-50 disabled:active:scale-100"
                    onClick={handleAddFunds}
                    disabled={isLoading || !amount || parseFloat(amount) <= 0}
                >
                    {isLoading ? (
                        <>
                            <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                            SECURE PROCESSING...
                        </>
                    ) : (
                        <span className="flex items-center gap-2">
                            DEPOSIT ${amount || "0.00"} <CreditCard className="h-5 w-5" />
                        </span>
                    )}
                </Button>
                
                <div className="flex items-center justify-center gap-4 py-2 opacity-50">
                    <div className="flex items-center gap-1.5 text-[9px] font-black text-zinc-500 uppercase tracking-widest">
                        <ShieldCheck className="h-3.5 w-3.5" /> SSL Secure
                    </div>
                    <div className="h-1 w-1 rounded-full bg-zinc-800" />
                    <div className="flex items-center gap-1.5 text-[9px] font-black text-zinc-500 uppercase tracking-widest">
                        <Lock className="h-3.5 w-3.5" /> PCI Compliant
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
