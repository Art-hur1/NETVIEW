"use client";

import React, { useEffect, useRef } from "react";
import { Transaction } from "@/types";
import { 
  X, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Download,
  Share2,
  ExternalLink
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

interface TransactionModalProps {
  transaction: Transaction | null;
  isOpen: boolean;
  onClose: () => void;
}

export function TransactionModal({ transaction, isOpen, onClose }: TransactionModalProps) {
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

  if (!isOpen || !transaction) return null;

  const isIncoming = transaction.type !== 'payout';

  const handleDownloadReceipt = () => {
    // Professional approach: open print dialog for this specific view
    window.print();
  };

  const handleShare = async () => {
    const shareData = {
      title: 'NetView Transaction',
      text: `Check out my ${transaction.type} transaction on NetView: ${transaction.amount.toFixed(2)} - ${transaction.description}`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        // Fallback: Copy to clipboard
        await navigator.clipboard.writeText(`${shareData.text} ${shareData.url}`);
        alert("Transaction details copied to clipboard!");
      }
    } catch (err) {
      console.error("Error sharing:", err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300">
      <div 
        ref={modalRef}
        className="relative w-full max-w-lg bg-zinc-950 border border-zinc-800 rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300"
      >
        {/* Header/Banner Area */}
        <div className={cn(
            "h-32 w-full p-8 flex items-end justify-between relative",
            isIncoming ? "bg-gradient-to-br from-green-600/20 to-emerald-900/40" : "bg-gradient-to-br from-primary/20 to-indigo-900/40"
        )}>
            <div className="absolute top-4 right-4">
                 <Button 
                    variant="ghost" 
                    size="icon" 
                    onClick={onClose}
                    className="h-8 w-8 rounded-full bg-black/20 text-white hover:bg-black/40"
                 >
                    <X className="h-4 w-4" />
                 </Button>
            </div>
            <div className="flex items-center gap-4">
                <div className={cn(
                    "h-16 w-16 rounded-2xl flex items-center justify-center shadow-2xl border border-white/10",
                    isIncoming ? "bg-green-500 text-white" : "bg-primary text-white"
                )}>
                    {isIncoming ? <ArrowDownLeft className="h-8 w-8" /> : <ArrowUpRight className="h-8 w-8" />}
                </div>
                <div>
                    <h2 className="text-2xl font-black text-white tracking-tight">{transaction.type.toUpperCase()}</h2>
                    <p className="text-zinc-400 text-xs font-bold uppercase tracking-widest">Transaction Details</p>
                </div>
            </div>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8">
            <div className="text-center">
                 <div className={cn(
                    "text-5xl font-black tracking-tighter mb-2",
                    isIncoming ? "text-green-500" : "text-white"
                 )}>
                    {isIncoming ? '+' : '-'}${transaction.amount.toFixed(2)}
                 </div>
                 <div className="flex items-center justify-center gap-2">
                    {transaction.status === 'succeeded' && <Badge className="bg-green-500/10 text-green-500 border-green-500/20 gap-1"><CheckCircle2 className="h-3 w-3" /> Completed</Badge>}
                    {transaction.status === 'pending' && <Badge className="bg-amber-500/10 text-amber-500 border-amber-500/20 gap-1"><Clock className="h-3 w-3" /> Pending</Badge>}
                    {transaction.status === 'failed' && <Badge className="bg-red-500/10 text-red-500 border-red-500/20 gap-1"><AlertCircle className="h-3 w-3" /> Failed</Badge>}
                 </div>
            </div>

            <div className="grid grid-cols-2 gap-6 py-8 border-y border-zinc-900">
                <div className="space-y-1">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Account</span>
                    <p className="text-sm font-bold text-white capitalize">{transaction.sender_name || transaction.recipient_name || 'System'}</p>
                </div>
                <div className="space-y-1">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Transaction ID</span>
                    <p className="text-sm font-mono text-primary font-bold">{transaction.id}</p>
                </div>
                <div className="space-y-1">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Date</span>
                    <p className="text-sm font-bold text-white">{new Date(transaction.created_at).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}</p>
                </div>
                <div className="space-y-1">
                    <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Method</span>
                    <p className="text-sm font-bold text-white">{transaction.method || 'Default Method'}</p>
                </div>
            </div>

            <div className="space-y-2">
                <span className="text-[10px] font-black text-zinc-500 uppercase tracking-widest">Description</span>
                <p className="text-sm text-zinc-300 font-medium leading-relaxed">{transaction.description}</p>
            </div>

            <div className="flex gap-4 pt-4">
                <div className="flex-1 relative group">
                    <Button 
                        onClick={handleDownloadReceipt}
                        className="w-full gap-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white transition-all duration-300"
                    >
                        <Download className="h-4 w-4" /> Receipt
                    </Button>
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-2xl z-[100]">
                        Download Receipt PDF
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white" />
                    </div>
                </div>

                <div className="flex-1 relative group">
                    <Button 
                        onClick={handleShare}
                        className="w-full gap-2 bg-zinc-900 border border-zinc-800 hover:bg-zinc-800 text-white transition-all duration-300"
                    >
                        <Share2 className="h-4 w-4" /> Share
                    </Button>
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-2xl z-[100]">
                        Share Transaction
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white" />
                    </div>
                </div>

                <div className="relative group">
                    <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => window.open(`https://explorer.netview.com/tx/${transaction.id}`, '_blank')}
                        className="h-10 w-10 text-zinc-500 hover:text-white hover:bg-zinc-800 transition-all duration-300"
                    >
                        <ExternalLink className="h-4 w-4" />
                    </Button>
                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-all duration-300 pointer-events-none whitespace-nowrap shadow-2xl z-[100]">
                        View on Explorer
                        <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 border-4 border-transparent border-t-white" />
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}
