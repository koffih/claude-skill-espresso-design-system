import { ChevronUp, Flame, type LucideIcon, Minus } from "lucide-react";

import type { TaskPriority } from "./types";

export const priorityBadgeConfig: Record<
  TaskPriority,
  { icon: LucideIcon; variant: "destructive" | "secondary"; className: string }
> = {
  High: {
    icon: Flame,
    variant: "destructive",
    className: "border-transparent",
  },
  Low: {
    icon: Minus,
    variant: "secondary",
    className: "bg-surface-gray-6/10 text-ink-gray-8  ",
  },
  Medium: {
    icon: ChevronUp,
    variant: "secondary",
    className: "bg-surface-amber-6/10 text-ink-amber-8  ",
  },
};
