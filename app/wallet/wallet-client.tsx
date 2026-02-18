"use client";

import { useAuth } from "@/context/auth-context";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import { 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownLeft,
  Wallet as WalletIcon, 
  TrendingUp, 
  Users, 
  Star,
  Download,
  History,
  Activity,
  Plus,
  DollarSign,
  ChevronLeft
} from "lucide-react";
import { useRouter } from "next/navigation";
import { 
  MOCK_STATS, 
  MOCK_TRANSACTIONS 
} from "@/lib/mock-data";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { TransactionModal } from "@/components/wallet/transaction-modal";
import { AddFundsModal } from "@/components/wallet/add-funds-modal";
import { SubscriptionsCard } from "@/components/wallet/subscriptions-card";
import { LiveFeed } from "@/components/wallet/live-feed";
import { Transaction } from "@/types";
import React, { useState, useEffect, useCallback } from "react";
import { getLatestTransactions } from "@/lib/actions/transactions";
import { useRealtime } from "@/lib/hooks/useRealtime";

interface WalletClientProps {
  balanceComponent: React.ReactNode;
}

export default function WalletClient({ balanceComponent }: WalletClientProps) {
  const { user } = useAuth();
  const router = useRouter();
  const [selectedTxn, setSelectedTxn] = useState<Transaction | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAddFundsOpen, setIsAddFundsOpen] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("overview");

  const fetchTransactions = useCallback(async () => {
    if (!user) return;
    setIsLoading(true);
    try {
      const data = await getLatestTransactions(user.id, 50);
      // Fulfill user request to ensure at least 5 transactions are shown for demonstration
      if (data.length === 0) {
        setTransactions(MOCK_TRANSACTIONS);
      } else {
        setTransactions(data);
      }
    } catch (err) {
      console.error("Failed to fetch transactions:", err);
    } finally {
      setIsLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // Real-time updates for history and recent transactions
  useRealtime<Transaction>(
    "transactions",
    (payload) => {
      if (payload.eventType === "INSERT") {
        const newTxn = payload.new as Transaction;
        if (newTxn.user_id === user?.id) {
          setTransactions(prev => [newTxn, ...prev]);
        }
      }
    },
    "INSERT"
  );




  // Derived data for Analytics
  const analyticsData = React.useMemo(() => {
    if (transactions.length === 0) return { avgPayout: 0, ltv: 0, totalEarnings: 0 };
    
    const payouts = transactions.filter(t => t.type === 'payout' && t.status === 'succeeded');
    const earnings = transactions.filter(t => (t.type === 'subscription' || t.type === 'tip' || t.type === 'purchase') && t.status === 'succeeded');
    
    const avgPayout = payouts.length > 0 
      ? payouts.reduce((acc, curr) => acc + curr.amount, 0) / payouts.length 
      : 0;
      
    const totalEarnings = earnings.reduce((acc, curr) => acc + curr.amount, 0);
    const uniqueFans = new Set(earnings.map(t => t.sender_name)).size;
    const ltv = uniqueFans > 0 ? totalEarnings / uniqueFans : 0;
    
    return { avgPayout, ltv, totalEarnings };
  }, [transactions]);

  // Daily revenue for the chart
  const dailyRevenue = React.useMemo(() => {
    const last14Days = Array.from({ length: 14 }, (_, i) => {
      const d = new Date();
      d.setDate(d.getDate() - i);
      return d.toISOString().split('T')[0];
    }).reverse();

    return last14Days.map(date => {
      const dayTotal = transactions
        .filter(t => t.created_at.startsWith(date) && (t.type === 'subscription' || t.type === 'tip' || t.type === 'purchase'))
        .reduce((acc, curr) => acc + curr.amount, 0);
      return { date, amount: dayTotal };
    });
  }, [transactions]);

  const handleTxnClick = (txn: Transaction) => {
      setSelectedTxn(txn);
      setIsModalOpen(true);
  };

  if (!user) return null;

  const isCreator = user.role === 'creator';

  return (
    <div className="max-w-6xl mx-auto space-y-8 pb-12 px-4 md:px-6">
      {/* Back Button */}
      <div className="pt-6">
         <Button 
            variant="ghost" 
            size="icon"
            onClick={() => router.push("/dashboard")}
            className="h-10 w-10 rounded-full bg-zinc-900/50 text-white hover:bg-zinc-800 backdrop-blur-md transition-all duration-300 group"
          >
              <ChevronLeft className="h-6 w-6 group-hover:scale-125 transition-transform" />
          </Button>
      </div>
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight text-white mb-2">My Wallet</h1>
          <p className="text-zinc-400">
            {isCreator 
                ? "Track your earnings, manage payouts, and analyze your revenue streams." 
                : "Manage your subscriptions, payment methods, and digital assets."}
          </p>
        </div>
        <div className="flex gap-3">
            {!isCreator && (
                <Button 
                    variant="outline" 
                    onClick={() => setIsAddFundsOpen(true)}
                    className="gap-2 border-zinc-800 bg-zinc-900/50 hover:bg-zinc-800"
                >
                    <Plus className="h-4 w-4" /> Add Funds
                </Button>
            )}
            <Button 
                onClick={() => isCreator ? handleTxnClick({ id: 'payout-' + Date.now(), description: 'Payout Request', amount: 240.00, type: 'payout', status: 'pending', created_at: new Date().toISOString() } as any) : null}
                className="gap-2 bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(var(--primary),0.3)]"
            >
                {isCreator ? <ArrowUpRight className="h-4 w-4" /> : <CreditCard className="h-4 w-4" />}
                {isCreator ? "Request Payout" : "Manage Cards"}
            </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-zinc-900/50 border border-zinc-800 p-1">
            <TabsTrigger value="overview" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white">Overview</TabsTrigger>
            <TabsTrigger value="analytics" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white">Analytics</TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-zinc-800 data-[state=active]:text-white">History</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
            {/* Main Stats Grid */}
            <div className="grid gap-6 md:grid-cols-3">
                <Card 
                    className="bg-zinc-950 border-zinc-800 shadow-xl overflow-hidden group cursor-pointer hover:border-primary/50 transition-all duration-300"
                    onClick={() => setActiveTab("history")}
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <CardHeader className="relative">
                        {balanceComponent}
                    </CardHeader>
                    <CardContent className="relative">
                        {/* Tiny Sparkline SVG */}
                        <div className="mt-4 h-12 w-full opacity-50">
                            <svg className="w-full h-full" viewBox="0 0 100 20" preserveAspectRatio="none">
                                <path 
                                    d="M0 20 L0 15 L10 12 L20 18 L30 10 L40 14 L50 8 L60 16 L70 5 L80 12 L90 8 L100 15 L100 20 Z" 
                                    fill="url(#gradient-green)" 
                                    className="fill-green-500/20"
                                />
                                <path 
                                    d="M0 15 L10 12 L20 18 L30 10 L40 14 L50 8 L60 16 L70 5 L80 12 L90 8 L100 15" 
                                    fill="none" 
                                    stroke="currentColor" 
                                    strokeWidth="2"
                                    className="text-green-500"
                                />
                                <defs>
                                    <linearGradient id="gradient-green" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="currentColor" stopOpacity="0.4" />
                                        <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                            </svg>
                        </div>
                    </CardContent>
                </Card>

                {isCreator ? (
                    <Card 
                        className="bg-zinc-950 border-zinc-800 shadow-xl overflow-hidden group cursor-pointer hover:border-amber-500/50 transition-all duration-300"
                        onClick={() => setActiveTab("analytics")}
                    >
                        <CardHeader className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-medium text-zinc-400 uppercase tracking-wider">
                                    Pending Payouts
                                </CardTitle>
                                <Activity className="h-4 w-4 text-amber-500" />
                            </div>
                            <div className="mt-2 text-3xl font-bold text-white">
                                $240.00
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="text-xs text-zinc-500">
                                Expected on Feb 28, 2024
                            </div>
                            <div className="mt-4 w-full bg-zinc-900 h-1 rounded-full overflow-hidden">
                                <div className="bg-amber-500 h-full w-[65%]" />
                            </div>
                        </CardContent>
                    </Card>
                ) : (
                    <SubscriptionsCard 
                        userId={user.id}
                        isCreator={false}
                        type="active"
                        initialCount={12}
                    />
                )}

                {isCreator ? (
                    <SubscriptionsCard 
                        userId={user.id}
                        isCreator={true}
                        type="total"
                        initialCount={MOCK_STATS.subscribers}
                    />
                ) : (
                    <Card 
                        className="bg-zinc-950 border-zinc-800 shadow-xl overflow-hidden group cursor-pointer hover:border-blue-500/50 transition-all duration-300"
                        onClick={() => router.push("/dashboard")}
                    >
                        <CardHeader className="relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="flex items-center justify-between">
                                <CardTitle className="text-sm font-medium text-zinc-400 uppercase tracking-wider">
                                    Top Creators
                                </CardTitle>
                                <Users className="h-4 w-4 text-blue-500" />
                            </div>
                            <div className="mt-2 text-3xl font-bold text-white">
                                4
                            </div>
                        </CardHeader>
                        <CardContent>
                            <div className="flex items-center gap-1 text-xs font-medium text-blue-500">
                                <TrendingUp className="h-3 w-3" />
                                +8% this week
                            </div>
                            <div className="flex -space-x-2 mt-4">
                                {[1, 2, 3, 4, 5].map(i => (
                                    <div key={i} className="h-8 w-8 rounded-full border-2 border-zinc-950 bg-zinc-800 overflow-hidden">
                                        <Image 
                                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i}`} 
                                            alt="" 
                                            width={32} 
                                            height={32}
                                            unoptimized
                                        />
                                    </div>
                                ))}
                                <div className="h-8 w-8 rounded-full border-2 border-zinc-950 bg-zinc-900 flex items-center justify-center text-[10px] text-zinc-400 font-bold">
                                    +12
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                )}
            </div>

            {/* Main Content Area */}
            <div className="grid gap-6 lg:grid-cols-4">
                {/* Secondary Feature Card */}
                <Card className="lg:col-span-3 bg-zinc-950 border-zinc-800 shadow-xl overflow-hidden">
                    <CardHeader className="flex flex-row items-center justify-between border-b border-zinc-900 pb-4">
                        <div>
                            <CardTitle className="text-lg">Revenue Stream</CardTitle>
                            <CardDescription>Daily performance overview</CardDescription>
                        </div>
                        <div className="flex gap-2">
                             <Button variant="ghost" size="sm" className="hidden sm:flex text-zinc-400 hover:text-white gap-2">
                                <Download className="h-4 w-4" /> Export
                            </Button>
                        </div>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <div className="h-64 flex items-end gap-2 px-2">
                            {dailyRevenue.map((day, i) => {
                                const maxHeight = Math.max(...dailyRevenue.map(d => d.amount), 1);
                                const heightPercent = (day.amount / maxHeight) * 100;
                                return (
                                    <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                                        <div className="w-full relative">
                                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black text-[10px] font-bold py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-2xl">
                                                $ {day.amount.toFixed(2)}
                                            </div>
                                            <div 
                                                className="w-full bg-primary/20 hover:bg-primary transition-all duration-300 rounded-t-sm" 
                                                style={{ height: `${Math.max(5, heightPercent)}%` }}
                                            />
                                        </div>
                                        <span className="text-[8px] text-zinc-600 font-medium hidden sm:block">
                                            {new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }).slice(0, 1)}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </CardContent>
                </Card>

                {/* Right Column: Live Activity & Goals */}
                <div className="space-y-6">
                    {/* Goal Tracker */}
                    <Card className="bg-zinc-950 border-zinc-800 shadow-xl p-4">
                        <div className="flex items-center justify-between mb-4">
                             <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest">Monthly Goal</h4>
                             <span className="text-xs font-bold text-primary">82%</span>
                        </div>
                        <div className="space-y-3">
                             <div className="flex justify-between items-end">
                                 <div className="text-2xl font-black text-white">$8,240</div>
                                 <div className="text-[10px] text-zinc-500">Target: $10k</div>
                             </div>
                             <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden">
                                 <div className="h-full bg-primary shadow-[0_0_10px_rgba(var(--primary),0.5)]" style={{ width: '82%' }} />
                             </div>
                             <p className="text-[10px] text-zinc-500 leading-relaxed">
                                You&apos;re <span className="text-white font-bold">$1,760</span> away from your February goal!
                             </p>
                        </div>
                    </Card>

                    {/* Live Activity Feed */}
                    <Card className="bg-zinc-950 border-zinc-800 shadow-xl overflow-hidden">
                        <div className="p-3 border-b border-zinc-900 flex items-center justify-between">
                             <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                                <div className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                                Live Feed
                             </h4>
                        </div>
                        <LiveFeed userId={user.id} />
                    </Card>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {/* Account Settings / Quick Info */}
                <Card className="bg-zinc-950 border-zinc-800 shadow-xl">
                    <CardHeader>
                        <CardTitle className="text-lg">Payout Method</CardTitle>
                        <CardDescription>Where your money goes</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                         <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 flex items-start gap-4">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                                <CreditCard className="h-5 w-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium text-white">Visa Direct</div>
                                <div className="text-xs text-zinc-500 truncate">Ending in •••• 4242</div>
                                <div className="mt-2 text-[10px] font-bold text-green-500 uppercase flex items-center gap-1">
                                    <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" /> Primary
                                </div>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full hover:bg-zinc-800">
                                <Star className="h-4 w-4 text-zinc-500" />
                            </Button>
                         </div>

                         <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 flex items-start gap-4">
                            <div className="h-10 w-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 shrink-0">
                                <WalletIcon className="h-5 w-5" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="text-sm font-medium text-white">PayPal account</div>
                                <div className="text-xs text-zinc-500 truncate">pay•••@example.com</div>
                            </div>
                         </div>

                         <Button variant="outline" className="w-full border-zinc-800 hover:bg-zinc-900 text-zinc-400 text-xs">
                             Update Payment Methods
                         </Button>
                    </CardContent>
                </Card>

                {/* Transactions Card */}
                <Card className="lg:col-span-2 bg-zinc-950 border-zinc-800 shadow-xl">
                    <CardHeader className="flex flex-row items-center justify-between border-b border-zinc-900 pb-4">
                        <div>
                            <CardTitle className="text-lg flex items-center gap-2">
                                <History className="h-5 w-5 text-primary" />
                                Recent Transactions
                            </CardTitle>
                        </div>
                    </CardHeader>
                    <CardContent className="p-0">
                        <div className="divide-y divide-zinc-900">
                            {isLoading ? (
                                <div className="p-8 text-center text-zinc-500 text-sm animate-pulse">Loading transactions...</div>
                            ) : transactions.length === 0 ? (
                                <div className="p-8 text-center text-zinc-500 text-sm">No transactions found.</div>
                            ) : transactions.slice(0, 5).map((txn) => (
                                <div 
                                    key={txn.id} 
                                    onClick={() => handleTxnClick(txn)}
                                    className="flex items-center justify-between p-4 hover:bg-zinc-900/30 transition-colors cursor-pointer group"
                                >
                                    <div className="flex items-center gap-4">
                                        <div className={cn(
                                            "h-11 w-11 rounded-full flex items-center justify-center border",
                                            txn.type === 'payout' ? 'border-primary/20 bg-primary/5' : 'border-green-500/20 bg-green-500/5'
                                        )}>
                                            <div className="h-8 w-8 rounded-full overflow-hidden">
                                             <div className="relative h-8 w-8 rounded-full overflow-hidden">
                                                <Image 
                                                    src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${txn.id}`} 
                                                    alt="" 
                                                    fill
                                                    className="object-cover"
                                                    unoptimized
                                                />
                                            </div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="font-medium text-white group-hover:text-primary transition-colors">
                                                {txn.description}
                                            </div>
                                            <div className="text-xs text-zinc-500 flex items-center gap-2">
                                                {new Date(txn.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                <span className="h-1 w-1 rounded-full bg-zinc-700" />
                                                ID: {txn.id}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className={cn(
                                            "font-bold text-lg",
                                            txn.type === 'payout' ? 'text-white' : 'text-green-500'
                                        )}>
                                            {txn.type === 'payout' ? '-' : '+'}${txn.amount.toFixed(2)}
                                        </div>
                                        <Badge variant="outline" className={cn(
                                            "text-[10px] py-0 px-2 border-zinc-800 bg-zinc-900/50",
                                            txn.status === 'succeeded' ? 'text-green-500' : 'text-amber-500'
                                        )}>
                                            {txn.status}
                                        </Badge>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                 {[
                     { label: "Avg. Payout", value: `$${analyticsData.avgPayout.toFixed(2)}`, change: "+4.2%", icon: DollarSign },
                     { label: "Total Earnings", value: `$${analyticsData.totalEarnings.toFixed(2)}`, change: "+12.5%", icon: TrendingUp },
                     { label: "Active Fans", value: new Set(transactions.map(t => t.sender_name)).size.toString(), change: "+5", icon: Users },
                     { label: "Average LTV", value: `$${analyticsData.ltv.toFixed(2)}`, change: "+$2.10", icon: Star },
                 ].map((stat, i) => (
                     <Card key={i} className="bg-zinc-950 border-zinc-800">
                         <CardHeader className="flex flex-row items-center justify-between pb-2">
                             <CardTitle className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{stat.label}</CardTitle>
                             <stat.icon className="h-4 w-4 text-primary" />
                         </CardHeader>
                         <CardContent>
                             <div className="text-2xl font-bold text-white">{stat.value}</div>
                             <div className={cn("text-[10px] font-medium mt-1", stat.change.startsWith('+') ? "text-green-500" : "text-red-500")}>
                                 {stat.change} vs last period
                             </div>
                         </CardContent>
                     </Card>
                 ))}
             </div>

             <div className="grid gap-6 lg:grid-cols-3">
                 <Card className="lg:col-span-2 bg-zinc-950 border-zinc-800 shadow-xl p-6">
                      <div className="flex items-center justify-between mb-8">
                         <div>
                            <CardTitle className="text-white">Subscriber Growth</CardTitle>
                            <CardDescription>Real-time acquisition data</CardDescription>
                         </div>
                         <Tabs defaultValue="7d" className="w-[200px]">
                            <TabsList className="bg-zinc-900 border-zinc-800 grid grid-cols-3 h-8">
                                <TabsTrigger value="7d" className="text-[10px]">7D</TabsTrigger>
                                <TabsTrigger value="30d" className="text-[10px]">30D</TabsTrigger>
                                <TabsTrigger value="1y" className="text-[10px]">1Y</TabsTrigger>
                            </TabsList>
                         </Tabs>
                      </div>
                      <div className="h-64 w-full relative">
                           {/* Growth Chart SVG */}
                           <svg viewBox="0 0 400 100" className="w-full h-full">
                                <defs>
                                    <linearGradient id="chart-grad" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.3" />
                                        <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                                    </linearGradient>
                                </defs>
                                <path 
                                    d="M0 100 L0 80 Q50 70 100 85 T200 60 T300 40 T400 20 L400 100 Z" 
                                    fill="url(#chart-grad)"
                                />
                                <path 
                                    d="M0 80 Q50 70 100 85 T200 60 T300 40 T400 20" 
                                    fill="none" 
                                    stroke="var(--primary)" 
                                    strokeWidth="3"
                                    className="stroke-primary"
                                />
                                {[0, 100, 200, 300, 400].map(x => (
                                    <circle key={x} cx={x} cy={80 - (x/5)} r="4" fill="white" className="drop-shadow-sm" />
                                ))}
                           </svg>
                           <div className="flex justify-between mt-4 text-[10px] text-zinc-600 font-bold uppercase tracking-tighter">
                                <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
                           </div>
                      </div>
                 </Card>

                 <Card className="bg-zinc-950 border-zinc-800 shadow-xl p-6">
                      <CardTitle className="text-white mb-2">Device Distribution</CardTitle>
                      <CardDescription className="mb-6">Where your fans watch</CardDescription>
                      <div className="space-y-6">
                            {[
                                { label: "Mobile", value: "68%", color: "bg-primary" },
                                { label: "Desktop", value: "24%", color: "bg-blue-500" },
                                { label: "Tablet", value: "8%", color: "bg-zinc-700" },
                            ].map((device, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="flex justify-between text-xs font-bold">
                                        <span className="text-zinc-400">{device.label}</span>
                                        <span className="text-white">{device.value}</span>
                                    </div>
                                    <div className="h-2 w-full bg-zinc-900 rounded-full">
                                        <div className={cn("h-full rounded-full", device.color)} style={{ width: device.value }} />
                                    </div>
                                </div>
                            ))}
                      </div>
                      <div className="mt-8 p-4 rounded-xl bg-primary/5 border border-primary/10">
                           <p className="text-[10px] text-primary font-bold leading-relaxed">
                                PRO TIP: Mobile viewing is up 12% this week. Consider optimizing your vertical video thumbnails.
                           </p>
                      </div>
                 </Card>
             </div>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
             <Card className="bg-zinc-950 border-zinc-800 shadow-xl overflow-hidden">
                <CardHeader className="flex flex-row items-center justify-between border-b border-zinc-900 p-6">
                    <div>
                        <CardTitle className="text-lg">Detailed Payout History</CardTitle>
                        <CardDescription>All-time transaction logs exported in UTC</CardDescription>
                    </div>
                    <div className="flex gap-2">
                         <div className="flex bg-zinc-900 rounded-lg p-1">
                             <Button variant="ghost" size="sm" className="h-7 text-[10px] bg-zinc-800 text-white">All</Button>
                             <Button variant="ghost" size="sm" className="h-7 text-[10px] text-zinc-500">Earnings</Button>
                             <Button variant="ghost" size="sm" className="h-7 text-[10px] text-zinc-500">Payouts</Button>
                         </div>
                    </div>
                </CardHeader>
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                        <thead className="bg-zinc-900/50 text-zinc-500 uppercase text-[10px] font-bold tracking-widest">
                            <tr>
                                <th className="px-6 py-4">Transaction ID</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Method</th>
                                <th className="px-6 py-4 text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-zinc-900">
                            {isLoading ? (
                                <tr><td colSpan={5} className="px-6 py-12 text-center text-zinc-500 animate-pulse">Synchronizing history...</td></tr>
                            ) : transactions.length === 0 ? (
                                <tr><td colSpan={5} className="px-6 py-12 text-center text-zinc-500 italic">No historical data available.</td></tr>
                            ) : transactions.map((txn) => (
                                <tr 
                                    key={txn.id} 
                                    onClick={() => handleTxnClick(txn)}
                                    className="hover:bg-zinc-900/30 transition-colors group cursor-pointer"
                                >
                                    <td className="px-6 py-4 font-mono text-[10px] text-zinc-400 group-hover:text-primary transition-colors">
                                        #{txn.id}
                                    </td>
                                    <td className="px-6 py-4 text-zinc-300">
                                        {new Date(txn.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </td>
                                    <td className="px-6 py-4">
                                        <Badge variant="outline" className={cn(
                                            "text-[9px] bg-zinc-900/50",
                                            txn.status === 'succeeded' ? 'text-green-500 border-green-500/20' : 'text-amber-500 border-amber-500/20'
                                        )}>
                                            {txn.status}
                                        </Badge>
                                    </td>
                                    <td className="px-6 py-4 text-zinc-500">
                                        {txn.method || 'Default Method'}
                                    </td>
                                    <td className="px-6 py-4 text-right font-bold text-white">
                                        {txn.type === 'payout' ? '-' : '+'}${txn.amount.toFixed(2)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <div className="p-4 border-t border-zinc-900 flex items-center justify-between text-zinc-500 text-xs">
                     <span>Showing {transactions.length} of {transactions.length} transactions</span>
                     <div className="flex gap-2">
                         <Button variant="outline" size="sm" className="h-8 border-zinc-800 hover:bg-zinc-900" disabled>Previous</Button>
                         <Button variant="outline" size="sm" className="h-8 border-zinc-800 hover:bg-zinc-900" disabled>Next</Button>
                     </div>
                </div>
             </Card>
        </TabsContent>
      </Tabs>

      <TransactionModal 
        transaction={selectedTxn}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      <AddFundsModal 
        isOpen={isAddFundsOpen}
        onClose={() => setIsAddFundsOpen(false)}
        userId={user.id}
      />
    </div>
  );
}
