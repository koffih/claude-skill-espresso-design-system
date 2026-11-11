import Link from "next/link";
import { cn } from "@/lib/utils";
import { TONES, type Tone } from "./status-pill";

// Key figure tile: big tabular number, tinted icon, label and one line of detail.
// Several separate figures, never one made-up global score.
export function StatTile({ value, label, detail, icon: Icon, tone = "gray", href }: {
  value: React.ReactNode;
  label: string;
  detail?: string;
  icon: React.ComponentType<{ className?: string }>;
  tone?: Tone;
  href?: string;
}) {
  const body = (
    <>
      <div className="flex items-start justify-between">
        <p className="tabular text-3xl font-semibold tracking-tight">{value}</p>
        <span className={cn("grid size-8 place-items-center rounded-lg", TONES[tone])}><Icon className="size-4" /></span>
      </div>
      <p className="mt-1 text-sm font-medium">{label}</p>
      {detail && <p className="text-xs text-muted-foreground">{detail}</p>}
    </>
  );
  const cls = "rounded-xl border bg-card p-4";
  return href ? <Link href={href} className={cn(cls, "transition-colors hover:border-ink-gray-4")}>{body}</Link> : <div className={cls}>{body}</div>;
}

// Progress ring for one ratio (0 to 100), green on a light gray track.
export function ProgressRing({ value, label }: { value: number; label: string }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 64 64" className="size-16 shrink-0 -rotate-90" role="img" aria-label={label}>
      <circle cx="32" cy="32" r={r} fill="none" strokeWidth="7" className="stroke-surface-gray-3" />
      <circle cx="32" cy="32" r={r} fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-surface-green-6 transition-[stroke-dashoffset] duration-700"
        strokeDasharray={c} strokeDashoffset={c - (c * value) / 100} />
      <text x="32" y="32" textAnchor="middle" dominantBaseline="central" className="rotate-90 fill-foreground text-[15px] font-semibold" style={{ transformOrigin: "32px 32px" }}>{value}%</text>
    </svg>
  );
}
