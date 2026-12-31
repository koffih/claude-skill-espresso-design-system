import Link from "next/link";

import { ExternalLink } from "lucide-react";
import type { Metadata } from "next";

import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  robots: {
    index: false,
    follow: true,
  },
};

export default function Page() {
  return (
    <div className="flex h-[calc(100dvh-6.5rem)] min-h-96 flex-col gap-2">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col gap-0.5">
          <h1 className="text-sm leading-none font-medium">Chat preview</h1>
          <p className="text-muted-foreground text-sm">
            This iframe shows the standalone chat screen. Open it in full screen for a better view.
          </p>
        </div>
        <Button variant="ghost" size="icon-sm" nativeButton={false} render={<Link href="/chat" prefetch={false} target="_blank" rel="noreferrer" aria-label="Open chat in new tab" />}>
            <ExternalLink />
          </Button>
      </div>

      <iframe src="/chat" title="Chat preview" className="bg-background min-h-0 flex-1 rounded-lg border" />
    </div>
  );
}
