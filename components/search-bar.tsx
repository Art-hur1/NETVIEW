"use client";

import * as React from "react";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "cmdk";
import { MOCK_CREATORS } from "@/lib/mock-data";
import { DialogTitle } from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function SearchBar() {
  const [open, setOpen] = React.useState(false);
  const router = useRouter();

  React.useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((open) => !open);
      }
    };

    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, []);

  const runCommand = React.useCallback((command: () => unknown) => {
    setOpen(false);
    command();
  }, []);

  return (
    <>
      <Button
        variant="outline"
        className={cn(
          "relative h-9 w-full justify-start rounded-[0.5rem] bg-zinc-900/50 text-sm text-muted-foreground sm:pr-12 md:w-64 lg:w-80 shadow-none border-zinc-800"
        )}
        onClick={() => setOpen(true)}
      >
        <Search className="mr-2 h-4 w-4" />
        <span className="hidden lg:inline-flex">Search creators...</span>
        <span className="inline-flex lg:hidden">Search...</span>
        <kbd className="pointer-events-none absolute right-1.5 top-1.5 hidden h-6 select-none items-center gap-1 rounded border bg-zinc-900 px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-100 sm:flex">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
         <DialogTitle className="sr-only">Search</DialogTitle>
         <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 flex items-start justify-center pt-[20vh]">
            <div className="w-full max-w-lg overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 text-zinc-50 shadow-2xl animate-in zoom-in-95 data-[state=closed]:zoom-out-95 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-top-[48%]">
                <CommandInput 
                    placeholder="Type a command or search..." 
                    className="flex h-12 w-full rounded-md bg-transparent py-3 px-4 text-sm outline-none placeholder:text-zinc-500 disabled:cursor-not-allowed disabled:opacity-50 border-b border-zinc-800"
                />
                <CommandList className="max-h-[300px] overflow-y-auto overflow-x-hidden p-2">
                    <CommandEmpty className="py-6 text-center text-sm text-zinc-500">No results found.</CommandEmpty>
                    <CommandGroup heading="Creators" className="text-zinc-400 text-xs font-bold px-2 py-1.5">
                        {MOCK_CREATORS.map((creator) => (
                            <CommandItem
                                key={creator.id}
                                onSelect={() => {
                                    runCommand(() => router.push(`/creator/${creator.username}`));
                                }}
                                className="relative flex cursor-default select-none items-center rounded-sm px-2 py-2.5 text-sm outline-none aria-selected:bg-zinc-800 aria-selected:text-zinc-50 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 gap-3"
                            >
                                <img src={creator.avatar_url} className="h-6 w-6 rounded-full" alt={creator.username} />
                                <div className="flex flex-col">
                                    <span className="font-medium text-zinc-200">{creator.username}</span>
                                    {creator.bio && <span className="text-xs text-zinc-500 truncate max-w-[200px]">{creator.bio}</span>}
                                </div>
                            </CommandItem>
                        ))}
                    </CommandGroup>
                </CommandList>
            </div>
         </div>
      </CommandDialog>
    </>
  );
}
