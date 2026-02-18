"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Compass,
  CreditCard,
  Settings,
  LogOut,
  Menu,
  X,
  PlusCircle,
  User,
  Wallet,
  Loader2,
  Play,
  Music,
  Image,
} from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/search-bar";

interface NavItem {
  label: string;
  href: string;
  icon: React.ElementType;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const { user, logout, isLoading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) {
      router.push("/auth/login");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
      return (
          <div className="flex h-screen w-full items-center justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
          </div>
      )
  }

  // If we are still redirecting, return null to avoid flash
  if (!user) return null;

  // Define navigation based on role
  const fanNav: NavItem[] = [
    { label: "Home", href: "/dashboard", icon: LayoutDashboard },
    { label: "Videos", href: "/dashboard/video", icon: Play }, // TikTok/Netflix
    { label: "Audio", href: "/dashboard/audio", icon: Music }, // Spotify
    { label: "Gallery", href: "/dashboard/image", icon: Image }, // Instagram/Pinterest
    { label: "Wallet", href: "/wallet", icon: Wallet },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  const creatorNav: NavItem[] = [
    { label: "Dashboard", href: "/dashboard/creator", icon: LayoutDashboard },
    { label: "My Content", href: "/creator/" + user?.username, icon: User },
    { label: "Create", href: "/dashboard/content/new", icon: PlusCircle },
    { label: "Wallet", href: "/wallet", icon: Wallet },
    { label: "Settings", href: "/settings", icon: Settings },
  ];

  const navItems = user?.role === "creator" ? creatorNav : fanNav;

  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar (Desktop) */}
      <aside className="hidden w-64 flex-col bg-black px-4 py-6 md:flex">
        <div className="mb-10 flex items-center gap-2 px-2">
          <div className="h-8 w-8 rounded bg-primary flex items-center justify-center text-white font-bold">N</div>
          <span className="text-xl font-bold tracking-tighter text-white">NETVIEW</span>
        </div>

        <nav className="flex flex-1 flex-col gap-2">
            <div className="px-3 mb-2 text-xs font-semibold text-zinc-500 tracking-wider">MENU</div>
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-4 rounded-md px-3 py-3 text-sm font-medium transition-colors hover:text-white",
                pathname === item.href
                  ? "bg-zinc-900 text-white border-l-4 border-primary"
                  : "text-zinc-400"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto pt-4 border-t border-zinc-900">
          <div className="mb-4 flex items-center gap-3 px-2 rounded-xl p-2 bg-zinc-900/50">
             <div className="h-10 w-10 rounded-full bg-zinc-800 overflow-hidden">
                {user.avatar_url && <img src={user.avatar_url} alt="avatar" className="h-full w-full object-cover"/>}
             </div>
             <div className="flex flex-col overflow-hidden">
                 <span className="truncate text-sm font-medium text-white">{user.username}</span>
                 <span className="truncate text-xs text-zinc-500 capitalize">{user.role} Plan</span>
             </div>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start gap-3 text-zinc-400 hover:text-white hover:bg-zinc-900"
            onClick={logout}
          >
            <LogOut className="h-5 w-5" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Mobile Header */}
        <header className="flex h-16 items-center justify-between border-b border-zinc-800 bg-black/95 backdrop-blur px-4 md:hidden sticky top-0 z-40">
          <span className="font-bold text-white">NETVIEW</span>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-white hover:bg-zinc-800"
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </header>

        {/* Desktop Header with Search */}
        <header className="hidden md:flex h-16 items-center justify-between border-b border-zinc-800 bg-black/95 backdrop-blur px-6 sticky top-0 z-40">
             <div className="flex items-center gap-4 w-full">
                 <SearchBar />
             </div>
             <div className="flex items-center gap-4">
                 {/* Notification bell or other icons can go here */}
             </div>
        </header>

        {/* Mobile Nav Overlay */}
        {isMobileMenuOpen && (
          <div className="absolute inset-x-0 top-16 z-50 border-b bg-background p-4 md:hidden">
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium hover:bg-accent",
                    pathname === item.href && "bg-accent"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              ))}
              <Button
                variant="ghost"
                className="mt-4 justify-start gap-3"
                onClick={logout}
              >
                <LogOut className="h-4 w-4" />
                Logout
              </Button>
            </nav>
          </div>
        )}

        {/* Page Content */}
        <main className="flex-1 p-4 md:p-8 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
