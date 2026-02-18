"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";

interface DashboardHeaderProps {
    currentCategory?: string;
}

export function DashboardHeader({ currentCategory = "all" }: DashboardHeaderProps) {
    const categories = [
        { label: "Home", slug: "all", href: "/dashboard" },
        { label: "Video", slug: "video", href: "/dashboard/video" },
        { label: "Audio", slug: "audio", href: "/dashboard/audio" },
        { label: "Images", slug: "image", href: "/dashboard/image" },
    ];

    return (
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between mb-8">
            <div className="hidden md:block">
                {/* Title hidden on desktop if we want cleaner look, or show it */}
                 <h1 className="text-3xl font-bold tracking-tight capitalize text-white">
                    {currentCategory === 'all' ? 'Browse' : currentCategory}
                </h1>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
                {categories.map((cat) => (
                    <Link key={cat.slug} href={cat.href}>
                        <Button
                            variant={
                                (currentCategory === cat.slug) || (currentCategory === 'all' && cat.slug === 'all')
                                    ? "default"
                                    : "outline"
                            }
                            size="sm"
                            className="rounded-full bg-zinc-900 border-zinc-700 text-zinc-300 hover:bg-zinc-800 hover:text-white data-[variant=default]:bg-white data-[variant=default]:text-black"
                        >
                            {cat.label}
                        </Button>
                    </Link>
                ))}
            </div>
        </div>
    );
}
