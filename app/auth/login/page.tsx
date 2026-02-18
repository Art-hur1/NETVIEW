"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { loginAsFan, loginAsCreator } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock login logic
    setTimeout(() => {
      // In a real app, we would validate credentials here.
      // For MVP, we'll just check the email or default to Fan.
      if (email.includes("creator")) {
        loginAsCreator();
        router.push("/dashboard/creator");
      } else {
        loginAsFan();
        router.push("/dashboard");
      }
      setIsLoading(false);
    }, 1000);
  };

  const handleDemoLogin = (role: 'fan' | 'creator') => {
      setIsLoading(true);
      setTimeout(() => {
          if (role === 'creator') {
              loginAsCreator();
              router.push("/dashboard/creator");
          } else {
              loginAsFan();
              router.push("/dashboard");
          }
          setIsLoading(false);
      }, 500);
  }

  return (
    <Card className="border-border/50 bg-card/50 backdrop-blur-xl">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl">Sign in</CardTitle>
        <CardDescription>
          Enter your email and password to access your account
        </CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <form onSubmit={handleLogin} className="space-y-4">
            <div className="grid gap-2">
            <label htmlFor="email" className="text-sm font-medium">Email</label>
            <Input 
                id="email" 
                type="email" 
                placeholder="m@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
            />
            </div>
            <div className="grid gap-2">
            <label htmlFor="password" className="text-sm font-medium">Password</label>
            <Input id="password" type="password" required />
            </div>
            <Button className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Sign In
            </Button>
        </form>

        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-background px-2 text-muted-foreground">
              Or continue with demo accounts
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" onClick={() => handleDemoLogin('fan')} disabled={isLoading}>
                Demo Fan
            </Button>
            <Button variant="outline" onClick={() => handleDemoLogin('creator')} disabled={isLoading}>
                Demo Creator
            </Button>
        </div>
      </CardContent>
      <CardFooter className="flex flex-col gap-2">
          <div className="text-sm text-muted-foreground text-center">
             Don&apos;t have an account?{" "}
            <Link href="/auth/signup" className="text-primary underline-offset-4 hover:underline">
              Sign up
            </Link>
          </div>
           <div className="text-xs text-muted-foreground text-center">
            <Link href="#" className="hover:underline">Forgot password?</Link>
          </div>
      </CardFooter>
    </Card>
  );
}
