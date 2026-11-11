# The Espresso look, rule by rule

Each rule comes with the classes that implement it. Every class below exists in the kit's `globals.css`.

## Tokens in one table

| Family | Use | Examples |
|---|---|---|
| `surface-*` | backgrounds | `bg-surface-gray-1` (hover row), `bg-surface-gray-2` (muted block), `bg-surface-red-2` (tinted pill) |
| `ink-*` | text and icons | `text-ink-gray-8` (body, via `text-foreground`), `text-ink-gray-6` (help, via `text-muted-foreground`), `text-ink-red-8` (error) |
| `outline-*` | borders and rings | `border` (outline-gray-1), inputs (outline-gray-2), focus ring (outline-gray-3) |
| `elevation-*` | shadows | `shadow-sm` to `shadow-xl` map to Espresso elevation |
| `--brand` | the one brand color | `bg-primary`, `text-primary`, `bg-brand-soft` for a pale brand tint |

Hues available on every family, levels 1 to 10: gray, blue, green, amber, red, violet, teal, cyan, orange, pink, purple, yellow.

## 1. Neutral first

- Page and card backgrounds stay gray or white. The brand color appears on the primary button, the active brand mark and focus, nowhere else.
- One `<Button>` (default variant) per area. Others are `variant="outline"`, `"secondary"` or `"ghost"`.
- A destructive action in a header can be red (`bg-surface-red-7 text-white hover:bg-surface-red-8`), only when it is the reason the screen exists (declare an incident).

## 2. Type

- Scale: `text-2xs` 11, `text-xs` 12, `text-sm` 13, `text-base` 14, `text-lg` 16, `text-xl` 18, `text-2xl` 20. Key figures may use `text-3xl` in tiles only.
- Page title: `text-xl font-semibold tracking-tight`. Section title in a card: `text-sm font-semibold`.
- Numbers: add `tabular` (tabular figures) to every count, amount, date and identifier column.
- One family: Inter Variable from `@fontsource-variable/inter`, body weight 420.

## 3. Readable grays

- Help, captions, secondary columns: `text-muted-foreground` (ink-gray-6, about 7:1 on white).
- `text-ink-gray-5` only for disabled items and decorative marks (the "soon" badge, chevrons).
- Placeholders are not labels: always a `<Label>` above the field.

## 4. State colors

- Pill: `<StatusPill tone="green">Active</StatusPill>`. Tones: gray, blue, green, amber, red, violet, teal.
- Tinted box: `bg-surface-<hue>-1` or `-2`, border `border-surface-<hue>-3`, text `text-ink-<hue>-8`.
- Dot indicator: `size-2 rounded-full bg-surface-<hue>-6`.
- Bars and rings: track `bg-surface-gray-3`, fill `bg-surface-green-6` (done), `bg-surface-violet-5` (to qualify), `bg-surface-amber-6` (warning).
- Meaning stays stable across the app: green done, blue in progress, amber waiting or due soon, red overdue or high risk, violet unknown or to qualify, gray archived.

## 5. Lines rather than cards

- Card: `rounded-xl border bg-card` with no shadow. Title row: `border-b px-4 py-3`.
- Lists inside a card: `<ul className="divide-y">`, rows `px-4 py-3 hover:bg-surface-gray-1`, the whole row is the link.
- Floating layers (dropdown, popover, dialog, command palette) carry the shadow; nothing else does.

## 6. Density and layout

- Frame: sidebar (collapsible to icons) plus a sticky 48 px top bar with the search and at most two actions.
- Page: `PageHeader` (breadcrumb, title, one-line description, actions), then content in `px-5 py-5 lg:px-6`.
- Dashboard: a row of 3 or 4 `StatTile`s (`grid gap-3 sm:grid-cols-2 xl:grid-cols-4`), then a two-column body (`grid gap-5 xl:grid-cols-[1fr_380px]`): main list on the left, deadlines and activity on the right.
- Several separate figures, never a single invented global score.
- Tables: 44 px rows, left-aligned text, right-aligned numbers, `tabular`.

## 7. Motion

- Only state transitions (`transition-colors` on hover, the ring filling). No entrance animations, no parallax.

## 8. Light, dark, system

- `Providers` sets the class on `<html>`; `AccountMenu` lets each person choose.
- Components use tokens only. A hex value in a component breaks dark mode.

## Words on the screen

- A button names its action with a verb: "Add a record", not "Submit".
- An empty state says what to do next: "No deadline coming up." or "Start with the questionnaire".
- Errors replace the help line under the field, in `text-ink-red-8`, and say how to fix.
