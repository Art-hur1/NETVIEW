"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { UploadCloud, CheckCircle2, ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function NewContentPage() {
  const router = useRouter();
  const [isUploading, setIsUploading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploading(true);
    // Simulate upload delay
    setTimeout(() => {
      setIsUploading(false);
      setIsSuccess(true);
      setTimeout(() => {
          router.push('/dashboard/creator');
      }, 1500);
    }, 2000);
  };

  if (isSuccess) {
      return (
          <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4 animate-in fade-in zoom-in duration-500">
              <div className="rounded-full bg-green-500/20 p-6 text-green-500">
                  <CheckCircle2 className="h-12 w-12" />
              </div>
              <h2 className="text-2xl font-bold">Content Published!</h2>
              <p className="text-muted-foreground">Redirecting to dashboard...</p>
          </div>
      )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-8 px-4 py-8">
      {/* Back Button */}
      <div className="mb-6">
         <Button 
            variant="ghost" 
            size="icon" 
            onClick={() => router.back()}
            className="h-10 w-10 rounded-full bg-zinc-900 text-white hover:bg-zinc-800 border border-zinc-800 transition-all duration-300 group"
          >
              <ChevronLeft className="h-6 w-6 group-hover:scale-125 transition-transform" />
          </Button>
      </div>
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Create Post</h1>
        <p className="text-muted-foreground">
          Upload video, audio, or images for your fans.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Content Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="bg-muted/50 border-2 border-dashed border-muted-foreground/25 rounded-2xl h-64 flex flex-col items-center justify-center gap-4 text-muted-foreground hover:bg-muted/80 hover:border-primary/50 transition-colors cursor-pointer">
              <UploadCloud className="h-12 w-12" />
              <div className="text-center">
                <p className="font-medium">Drag and drop or click to upload</p>
                <p className="text-xs">MP4, MP3, PNG, JPG up to 1GB</p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Title</label>
              <Input placeholder="Give your post a title" required />
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium">Description</label>
              <textarea 
                className="flex w-full rounded-xl border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 min-h-[100px]"
                placeholder="What's this content about?"
              />
            </div>

            <div className="grid grid-cols-3 gap-4">
                <div className="space-y-2">
                    <label className="text-sm font-medium">Visibility</label>
                    <select className="flex h-9 w-full rounded-xl border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
                        <option value="subscriber">Subscriber Only</option>
                        <option value="free">Public (Free)</option>
                        <option value="paid">Pay Per View</option>
                    </select>
                </div>
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button type="button" variant="ghost" onClick={() => router.back()}>Cancel</Button>
              <Button type="submit" disabled={isUploading}>
                {isUploading ? "Uploading..." : "Publish Post"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
