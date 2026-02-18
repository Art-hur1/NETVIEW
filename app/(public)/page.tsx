import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <section className="flex w-full flex-col items-center justify-center py-24 text-center">
        <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl max-w-3xl">
          Connect directly with your favorite creators
        </h1>
        <p className="mt-6 text-xl text-muted-foreground max-w-2xl">
          Support creators, unlock exclusive content, and join a community of
          superfans. No algorithms, just connection.
        </p>
        <div className="mt-10 flex gap-4">
          <Link href="/auth/signup">
             <Button size="lg" className="rounded-full px-8">
               Start Exploring <ArrowRight className="ml-2 h-4 w-4" />
             </Button>
          </Link>
          <Link href="/auth/signup">
            <Button variant="outline" size="lg" className="rounded-full px-8">
                Become a Creator
            </Button>
          </Link>
        </div>
      </section>

      {/* Features/Stats */}
      <section className="w-full border-y bg-card/50 py-16">
        <div className="container mx-auto grid grid-cols-1 gap-8 px-4 text-center md:grid-cols-3">
          <div>
            <div className="text-4xl font-bold">100%</div>
            <div className="text-muted-foreground">Creator Control</div>
          </div>
          <div>
            <div className="text-4xl font-bold">$0</div>
            <div className="text-muted-foreground">Monthly Fees</div>
          </div>
          <div>
            <div className="text-4xl font-bold">Direct</div>
            <div className="text-muted-foreground">Fan Connection</div>
          </div>
        </div>
      </section>
    </div>
  );
}
