import { cn } from "@/lib/utils";

export type Tone = "gray" | "blue" | "green" | "amber" | "red" | "violet" | "teal";

// Espresso tinted pairs: background level 2, text level 8 (4.5:1 or more), never ink level 3.
export const TONES: Record<Tone, string> = {
  gray: "bg-surface-gray-2 text-ink-gray-6",
  blue: "bg-surface-blue-2 text-ink-blue-8",
  green: "bg-surface-green-2 text-ink-green-8",
  amber: "bg-surface-amber-2 text-ink-amber-8",
  red: "bg-surface-red-2 text-ink-red-8",
  violet: "bg-surface-violet-2 text-ink-violet-8",
  teal: "bg-surface-teal-2 text-ink-teal-8",
};

// Status pill: tinted background, colored dot, one or two words.
export function StatusPill({ tone = "gray", children, className }: { tone?: Tone; children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex h-5 items-center gap-1.5 rounded-full px-2 text-xs font-medium whitespace-nowrap", TONES[tone], className)}>
      <span aria-hidden className="size-1.5 rounded-full bg-current" />
      {children}
    </span>
  );
}
