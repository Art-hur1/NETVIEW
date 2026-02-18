"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2, User, Mic2 } from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const { loginAsFan, loginAsCreator } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [role, setRole] = useState<'fan' | 'creator'>('fan');

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock signup logic
    setTimeout(() => {
      if (role === 'creator') {
        loginAsCreator();
        router.push("/dashboard/creator");
      } else {
        loginAsFan();
        router.push("/dashboard");
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-xl">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Create an account</CardTitle>
        <CardDescription>
          Choose your role and get started
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSignup} className="space-y-4">
            
            <div className="grid grid-cols-2 gap-4">
                <div 
                    className={`cursor-pointer rounded-xl border-2 p-4 hover:bg-accent transition-all ${role === 'fan' ? 'border-primary bg-accent' : 'border-muted'}`}
                    onClick={() => setRole('fan')}
                >
                    <div className="mb-2 h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                        <User className="h-4 w-4" />
                    </div>
                    <div className="font-semibold">Fan</div>
                    <div className="text-xs text-muted-foreground">Support creators & view content</div>
                </div>

                 <div 
                    className={`cursor-pointer rounded-xl border-2 p-4 hover:bg-accent transition-all ${role === 'creator' ? 'border-primary bg-accent' : 'border-muted'}`}
                    onClick={() => setRole('creator')}
                >
                    <div className="mb-2 h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center text-primary">
                        <Mic2 className="h-4 w-4" />
                    </div>
                    <div className="font-semibold">Creator</div>
                    <div className="text-xs text-muted-foreground">Share content & earn money</div>
                </div>
            </div>

            <div className="grid gap-2">
                <label className="text-sm font-medium">Username</label>
                <Input placeholder="johndoe" required />
            </div>

            <div className="grid gap-2">
                <label className="text-sm font-medium">Email</label>
                <Input type="email" placeholder="m@example.com" required />
            </div>

            <div className="grid gap-2">
                <label className="text-sm font-medium">Password</label>
                <Input type="password" required />
            </div>
            
            <Button className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Create Account
            </Button>
        </form>
      </CardContent>
      <CardFooter className="flex justify-center">
          <div className="text-sm text-muted-foreground">
             Already have an account?{" "}
            <Link href="/auth/login" className="text-primary underline-offset-4 hover:underline">
              Sign in
            </Link>
          </div>
      </CardFooter>
    </Card>
  );
}
