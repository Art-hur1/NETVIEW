"use client";

import { useAuth } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useState } from "react";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
  const { user, loginAsCreator, loginAsFan } = useAuth();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSave = (e: React.FormEvent) => {
      e.preventDefault();
      setLoading(true);
      setTimeout(() => setLoading(false), 1000);
  }

  if (!user) return null;

  return (
    <div className="max-w-2xl mx-auto space-y-8 px-4 py-8">
      {/* Back Button */}
      <div>
         <Button 
            variant="ghost" 
            size="icon"
            onClick={() => router.push("/dashboard")}
            className="h-10 w-10 rounded-full bg-zinc-900/50 text-white hover:bg-zinc-800 backdrop-blur-md transition-all duration-300 group"
          >
              <ChevronLeft className="h-6 w-6 group-hover:scale-125 transition-transform" />
          </Button>
      </div>
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">
          Manage your account preferences
        </p>
      </div>

       <Card>
           <CardHeader>
               <CardTitle>Testing Controls</CardTitle>
               <CardDescription>Switch roles to test the application</CardDescription>
           </CardHeader>
           <CardContent className="flex gap-4">
                <Button variant={user.role === 'fan' ? 'default' : 'outline'} onClick={loginAsFan}>
                    View as Fan
                </Button>
                 <Button variant={user.role === 'creator' ? 'default' : 'outline'} onClick={loginAsCreator}>
                    View as Creator
                </Button>
           </CardContent>
       </Card>

      <Card>
        <CardHeader>
          <CardTitle>Profile</CardTitle>
          <CardDescription>
            Update your public profile information
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Username</label>
              <Input defaultValue={user.username} />
            </div>
            
             <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input defaultValue={user.email} disabled />
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Bio</label>
               <textarea 
                className="flex w-full rounded-xl border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 min-h-[100px]"
                defaultValue={user.bio || ""}
                placeholder="Tell us about yourself"
              />
            </div>
            
            <div className="flex justify-end">
                <Button type="submit" disabled={loading}>{loading ? 'Saving...' : 'Save Changes'}</Button>
            </div>
          </form>
        </CardContent>
      </Card>
      
      <Card>
          <CardHeader>
              <CardTitle>Connected Accounts</CardTitle>
              <CardDescription>Manage third-party connections</CardDescription>
          </CardHeader>
          <CardContent>
              <div className="flex items-center justify-between p-4 border rounded-xl">
                  <div className="flex items-center gap-3">
                      <div className="h-8 w-8 bg-[#635BFF] rounded-md flex items-center justify-center text-white font-bold">S</div>
                      <div>
                          <div className="font-medium">Stripe</div>
                          <div className="text-xs text-muted-foreground">Connected</div>
                      </div>
                  </div>
                  <Button variant="outline" size="sm">Configure</Button>
              </div>
          </CardContent>
      </Card>
    </div>
  );
}
