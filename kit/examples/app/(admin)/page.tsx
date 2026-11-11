import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, CircleDashedIcon, FileWarningIcon, ShieldAlertIcon } from "lucide-react";
import { PageHeader } from "@/components/shell/page-header";
import { StatTile, ProgressRing } from "@/components/shell/stat-tile";
import { SectionCard, EmptyRow } from "@/components/shell/section-card";
import { StatusPill, type Tone } from "@/components/shell/status-pill";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Dashboard" };

// Demo data, to be replaced by real queries.
const ROWS: { id: string; title: string; state: string; tone: Tone; risk: "high" | "medium" | "low" }[] = [
  { id: "C-104", title: "Name a person in charge of personal data", state: "To review", tone: "red", risk: "high" },
  { id: "C-112", title: "Keep a register of incidents", state: "To do", tone: "amber", risk: "medium" },
  { id: "C-131", title: "Publish the privacy policy", state: "In progress", tone: "blue", risk: "medium" },
  { id: "C-140", title: "Write the retention schedule", state: "To qualify", tone: "violet", risk: "low" },
];
const ACTIVITY = ["Policy v3 uploaded", "C-131 moved to In progress", "Two members invited"];

export default function Dashboard() {
  return (
    <>
      <PageHeader title="Good morning" description="Acme Inc. · demo data" actions={<Button variant="outline" size="sm">Export</Button>} />
      <div className="px-5 py-5 lg:px-6">
        <section aria-label="Key figures" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-xl border bg-card p-4">
            <div className="flex items-center gap-4">
              <ProgressRing value={62} label="62 percent of applicable items documented" />
              <div>
                <p className="text-sm font-medium">Items documented</p>
                <p className="tabular text-sm text-muted-foreground">31 of 50 applicable</p>
              </div>
            </div>
          </div>
          <StatTile icon={CircleDashedIcon} value={4} label="To qualify" detail="An answer is still unknown" tone="violet" href="/" />
          <StatTile icon={ShieldAlertIcon} value={2} label="High risks open" detail="High risk, not documented" tone="red" href="/" />
          <StatTile icon={FileWarningIcon} value={1} label="Expired evidence" detail="Freshness of evidence" tone="amber" href="/" />
        </section>

        <div className="mt-5 grid gap-5 xl:grid-cols-[1fr_380px]">
          <SectionCard title="Priority actions" more={{ label: "All items", href: "/" }}>
            <ul className="divide-y">
              {ROWS.map((r) => (
                <li key={r.id}>
                  <Link href="/" className="flex items-center gap-3 px-4 py-3 hover:bg-surface-gray-1">
                    <span aria-hidden className={r.risk === "high" ? "size-2 shrink-0 rounded-full bg-surface-red-6" : r.risk === "medium" ? "size-2 shrink-0 rounded-full bg-surface-amber-6" : "size-2 shrink-0 rounded-full bg-surface-gray-5"} />
                    <span className="tabular w-14 shrink-0 text-xs text-muted-foreground">{r.id}</span>
                    <span className="min-w-0 flex-1 truncate text-sm">{r.title}</span>
                    <StatusPill tone={r.tone}>{r.state}</StatusPill>
                    <ArrowRightIcon className="size-4 shrink-0 text-ink-gray-4" />
                  </Link>
                </li>
              ))}
            </ul>
          </SectionCard>
          <div className="grid min-w-0 content-start gap-5">
            <SectionCard title="Recent activity">
              <ol className="grid gap-3 px-4 py-3">
                {ACTIVITY.map((a) => (
                  <li key={a} className="flex gap-3 text-sm">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-ink-gray-4" aria-hidden />
                    <span className="min-w-0 flex-1 truncate">{a}</span>
                  </li>
                ))}
              </ol>
            </SectionCard>
            <SectionCard title="Deadlines"><EmptyRow>No deadline coming up.</EmptyRow></SectionCard>
          </div>
        </div>
      </div>
    </>
  );
}
