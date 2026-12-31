"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { SearchIcon, FileTextIcon } from "lucide-react";
import { Command, CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Button } from "@/components/ui/button";
import { NAV } from "./navigation";

export interface SearchItem {
  id: string;
  title: string;
  detail?: string;
  href: string;
}

// Search field in the top bar, opens a command palette (Ctrl K / Cmd K): pages, then records.
export function CommandSearch({ items = [], itemsHeading = "Records", placeholder = "Search a record, a page…" }: {
  items?: SearchItem[];
  itemsHeading?: string;
  placeholder?: string;
}) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}
        className="h-8 w-full min-w-0 max-w-72 justify-start gap-2 bg-surface-gray-1 px-2.5 font-normal text-muted-foreground sm:w-72">
        <SearchIcon />
        <span className="truncate">{placeholder}</span>
        <kbd className="ml-auto hidden rounded border bg-background px-1.5 text-[11px] text-muted-foreground sm:inline">Ctrl K</kbd>
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen} title="Search" description={placeholder}>
        <Command>
          <CommandInput placeholder={placeholder} />
          <CommandList>
            <CommandEmpty>No result.</CommandEmpty>
            <CommandGroup heading="Pages">
              {NAV.flatMap((g) => g.links).filter((l) => !l.soon).map(({ title, href, icon: Icon }) => (
                <CommandItem key={href} onSelect={() => go(href)}>
                  <Icon />{title}
                </CommandItem>
              ))}
            </CommandGroup>
            {items.length > 0 && (
              <CommandGroup heading={itemsHeading}>
                {items.map((e) => (
                  <CommandItem key={e.id} value={`${e.title} ${e.id}`} onSelect={() => go(e.href)}>
                    <FileTextIcon />
                    <span className="truncate">{e.title}</span>
                    {e.detail && <span className="ml-auto text-xs text-muted-foreground">{e.detail}</span>}
                  </CommandItem>
                ))}
              </CommandGroup>
            )}
          </CommandList>
        </Command>
      </CommandDialog>
    </>
  );
}
