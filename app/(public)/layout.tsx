import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="flex h-16 items-center justify-between border-b px-6">
        <div className="flex items-center gap-2">
           <div className="h-8 w-8 rounded-full bg-primary" />
           <span className="text-lg font-bold">CreatorApp</span>
        </div>
        <nav className="flex items-center gap-4">
          <Link href="/auth/login" className="text-sm font-medium hover:underline">
            Login
          </Link>
          <Link href="/auth/signup">
            <Button size="sm">Get Started</Button>
          </Link>
        </nav>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="border-t py-6 text-center text-sm text-muted-foreground">
        © 2024 CreatorApp. All rights reserved.
      </footer>
    </div>
  );
}
