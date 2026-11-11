import type { Metadata } from "next";
import { Loader2Icon, PlusIcon, Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { PageHeader } from "@/components/shell/page-header";
import { StatusPill, type Tone } from "@/components/shell/status-pill";

export const metadata: Metadata = { title: "Style guide" };

const GRAYS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const HUES = ["blue", "green", "amber", "red", "violet", "teal"];
const SIZES = [
  { name: "2xs", px: 11, use: "Mentions, badges" },
  { name: "xs", px: 12, use: "Help text, column headers" },
  { name: "sm", px: 13, use: "Interface text, tables" },
  { name: "base", px: 14, use: "Body text" },
  { name: "lg", px: 16, use: "Section titles" },
  { name: "xl", px: 18, use: "Page titles" },
  { name: "2xl", px: 20, use: "Key figures" },
];
const ELEVATIONS = ["sm", "base", "md", "lg", "xl"];
const PILLS: [Tone, string][] = [["green", "Active"], ["blue", "Trial"], ["amber", "Paused"], ["red", "Overdue"], ["violet", "To qualify"], ["gray", "Archived"]];

function Part({ title, help, children }: { title: string; help: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-4 border-b py-8 first:pt-0 last:border-0 lg:grid-cols-[240px_1fr] lg:gap-10">
      <div>
        <h2 className="text-base font-semibold">{title}</h2>
        <p className="mt-1 text-sm text-muted-foreground">{help}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

export default function StyleGuide() {
  return (
    <>
      <PageHeader title="Style guide" description="Espresso, the frappe-ui design system (MIT), ported to React. Every new page starts from here." />
      <div className="px-5 py-6 lg:px-6">
        <Part title="Principles" help="Decided once for the whole app.">
          <ul className="grid max-w-2xl gap-2 text-sm">
            <li><strong className="font-medium">Neutral first.</strong> <span className="text-muted-foreground">Untinted grays, one primary button per screen. Color carries state, never decoration.</span></li>
            <li><strong className="font-medium">Dense and readable.</strong> <span className="text-muted-foreground">13 and 14 px text, Inter, tabular figures, 44 px table rows.</span></li>
            <li><strong className="font-medium">Lines rather than cards.</strong> <span className="text-muted-foreground">One-pixel borders in the lightest gray, shadows only for what floats (menus, dialogs).</span></li>
            <li><strong className="font-medium">No decorative motion.</strong> <span className="text-muted-foreground">A tool used all day never makes people wait.</span></li>
          </ul>
        </Part>

        <Part title="Grays" help="Surfaces 1 to 10. Help text uses ink-gray-6 (7:1), not the original gray 5.">
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
            {GRAYS.map((n) => (
              <div key={n} className="grid gap-1">
                <div className="h-12 rounded-md border" style={{ background: `var(--surface-gray-${n})` }} />
                <span className="tabular text-xs text-muted-foreground">gray-{n}</span>
              </div>
            ))}
          </div>
        </Part>

        <Part title="State colors" help="Background level 2, text level 8 (4.5:1 or more). For states, pills and charts only.">
          <div className="grid gap-2 sm:grid-cols-3">
            {HUES.map((t) => (
              <div key={t} className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium"
                style={{ background: `var(--surface-${t}-2)`, color: `var(--ink-${t}-8)` }}>
                {t}<span className="size-3 rounded-full" style={{ background: `var(--surface-${t}-6)` }} />
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-2">{PILLS.map(([tone, label]) => <StatusPill key={label} tone={tone}>{label}</StatusPill>)}</div>
        </Part>

        <Part title="Type" help="One family, Inter Variable, weight 420 for text. Fixed scale.">
          <div className="grid gap-3">
            {SIZES.map((t) => (
              <div key={t.name} className="grid grid-cols-[64px_1fr] items-baseline gap-4 sm:grid-cols-[64px_1fr_200px]">
                <span className="tabular text-xs text-muted-foreground">{t.px} px</span>
                <span style={{ fontSize: t.px }} className="truncate">Quarterly review, 24 of 26 items documented</span>
                <span className="hidden text-xs text-muted-foreground sm:block">{t.use}</span>
              </div>
            ))}
          </div>
        </Part>

        <Part title="Buttons" help="A button names its action. One primary button per area.">
          <div className="grid gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Button><PlusIcon />Add a record</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive"><Trash2Icon />Delete</Button>
              <Button variant="link">Link</Button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button disabled>Disabled</Button>
              <Button disabled><Loader2Icon className="animate-spin" />Saving…</Button>
              <Button size="sm" variant="outline">Small</Button>
              <Button size="lg">Large</Button>
            </div>
          </div>
        </Part>

        <Part title="Fields" help="Label above, help below, the error replaces the help.">
          <div className="grid max-w-xl gap-4 sm:grid-cols-2">
            <div className="grid gap-1.5"><Label htmlFor="f1">At rest</Label><Input id="f1" placeholder="Last name" /><p className="text-xs text-muted-foreground">As it appears on receipts.</p></div>
            <div className="grid gap-1.5"><Label htmlFor="f2">With an error</Label><Input id="f2" defaultValue="name@" aria-invalid /><p className="text-xs text-ink-red-8">This email address is not valid.</p></div>
            <div className="grid gap-1.5"><Label htmlFor="f3">Disabled</Label><Input id="f3" defaultValue="R-01042" disabled /></div>
            <div className="flex items-center gap-2 self-end pb-1"><Switch id="f4" defaultChecked /><Label htmlFor="f4">Reminders on</Label></div>
          </div>
        </Part>

        <Part title="Elevation and radii" help="Espresso shadows, lightest to highest. Radii from 6 to 12 px.">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
            {ELEVATIONS.map((e) => (
              <div key={e} className="grid h-20 place-items-center rounded-lg bg-card text-xs text-muted-foreground" style={{ boxShadow: `var(--elevation-${e})` }}>
                {e}
              </div>
            ))}
          </div>
        </Part>
      </div>
    </>
  );
}
