---
name: espresso-design-system
description: Apply the Espresso design system (frappe-ui, the look of ERPNext and Frappe CRM, used for the Confordia admin) to a web app or back-office - neutral grays, Inter, dense 13 and 14 px type, status pills, key-figure tiles, a collapsible sidebar shell, light and dark modes. Ships a drop-in kit for Next.js + Tailwind 4 + shadcn on Base UI (tokens, 40 components, app shell, style guide page), an apply script that never overwrites silently, a brand-color contrast check and a build self-test, and explains how to carry the tokens to other stacks. Use when asked to give an app the Confordia look, to apply Espresso, to restyle an admin, dashboard or CRM cleanly, or to start a new admin interface. French triggers (applique le design système de Confordia, design système Espresso, habillage Espresso, même design que Confordia, design d'ERPNext, refais l'interface avec ce design, applique la charte Espresso sur ce serveur, donne-lui le look de Confordia).
---

# Espresso design system

Espresso is the design system of frappe-ui (MIT), the library behind ERPNext, Frappe CRM and Helpdesk. frappe-ui is written in Vue, so this skill keeps its **tokens** (colors, shadows, focus rings, type scale) and puts them under **shadcn/ui components on Base UI** in React. The result is the look of the Confordia admin: quiet untinted grays, one brand color, dense readable text, thin lines instead of heavy cards, color reserved for state.

Everything needed is in this folder:

| Path | What |
|---|---|
| `kit/src/styles/espresso.css` | the tokens, light (`:root`) and dark (`.dark`), generated, never edited by hand |
| `kit/src/app/globals.css` | Tailwind 4 entry: maps every shadcn role to a token, the type scale, `--brand`, base styles |
| `kit/src/components/ui/` | 40 shadcn components (style base-nova, Base UI), plus `link-button` |
| `kit/src/components/shell/` | app frame: `AppShell`, `AppSidebar`, `CommandSearch`, `AccountMenu`, `PageHeader`, `StatusPill`, `StatTile`, `ProgressRing`, `SectionCard`, `Providers`, `navigation.ts` |
| `kit/examples/app/` | root layout, admin layout, demo dashboard, `/style-guide` page |
| `kit/gallery/` | 38 ready screens ported from next-shadcn-admin-dashboard: dashboards, mail, chat, calendar, kanban, invoice, point of sale, users, sign-in |
| `kit/dependencies.txt` | npm packages the kit needs |
| `scripts/apply.sh` | copies the kit into a project, keeps existing files unless `--force` |
| `scripts/contrast.py` | WCAG contrast of a brand color against its text |
| `scripts/espresso-tokens.py` | regenerates `espresso.css` from a frappe-ui checkout |
| `scripts/selftest.sh` | fresh Next.js app + kit + build + check that the CSS really holds the utilities |
| `references/` | `rules.md` (the look), `integration.md` (merging into a real project), `other-stacks.md` |

`SKILL_DIR` below is this folder (usually `~/.claude/skills/espresso-design-system`).

## Step 0: look at the target first

Before writing anything, read the project:

- `package.json`: framework and version, `tailwindcss` major version, existing UI library (shadcn, MUI, Mantine, Bootstrap...).
- Tailwind entry CSS (`globals.css`, `app.css`), `components.json` if shadcn is there, `tsconfig.json` path alias (`@/*`), `src/` or root layout.
- `next.config.*` and `postcss.config.*`: which bundler compiles CSS (see `references/integration.md`).
- Whether the app is in production on this server. Never restyle a live app in place: work on a branch or a copy, build, look, then let the owner decide.

Then pick the path:

- **A. Next.js (App Router) + Tailwind 4**: use the kit as is. Steps below.
- **B. Other React + Tailwind 4** (Vite, Remix, TanStack Start): the kit works too; only `link-button.tsx` and the shell use `next/link` and `next/navigation`, swap them for the router's `Link` and location hook.
- **C. Anything else** (Tailwind 3, Vue, Svelte, server-rendered templates, plain CSS): carry the tokens and the rules, not the components. Follow `references/other-stacks.md`.

Tell the owner which path and why in one sentence, then go on.

## Path A, step by step

1. **Dry run.** `"$SKILL_DIR/scripts/apply.sh" <project> --dry-run` lists what would be added and what already exists and differs.
2. **Apply.** Same command without `--dry-run`. Add `--examples` for a new admin (frame, dashboard, style guide). Existing files are **kept** and listed: merge those by hand, never with `--force` on a project that has its own work (see `references/integration.md`, "Merging globals.css" and "Existing shadcn components").
3. **Packages.** Install what `apply.sh` prints, then `react-is` at the exact React version with the override (`"overrides": { "react-is": "$react-is" }`), or Recharts crashes in production.
   **The gallery** (`--gallery`, implies `--examples`): use it when the owner wants ready screens to start from, or ask for one screen and copy its folder from `kit/gallery/src/app/(gallery)/` with the components it imports. Also install `kit/gallery/dependencies.txt` and set `cacheComponents: false`. All data is made up and lives beside each screen; sign-in forms authenticate nothing. On an existing app, copy screen by screen rather than the whole gallery. Map of the screens: `references/gallery.md`.
4. **Brand color.** Ask for it or take it from the existing logo. Set `--brand` (light) and its `.dark` twin in `globals.css`, then check both:
   `python3 "$SKILL_DIR/scripts/contrast.py" "<brand>" "#ffffff"` and the dark pair against `--primary-foreground`. Both must print 4.5:1 or more; darken or lighten the L of the oklch value until they do.
5. **Wire the frame.** Root layout wraps `{children}` in `<Providers>` and imports `globals.css`; the admin layout uses `<AppShell sidebar={<AppSidebar .../>} search={<CommandSearch .../>}>`. The menu lives in `components/shell/navigation.ts` (icons are functions and cannot be passed from a server layout to a client component). `onSignOut` can be a server action.
6. **Pages.** Start every page with `PageHeader`, then follow `references/rules.md`: several `StatTile`s rather than one score, `SectionCard` with `divide-y` rows, `StatusPill` for every state, empty states that say what to do next.
7. **Check** (do not skip, a passing build is not enough):
   - `next build` with the bundler the project already uses.
   - The built CSS holds utilities and tokens: `grep -c 'surface-gray-1' .next/static/**/*.css` and a utility such as `.flex{`. A build can pass with Tailwind never run: the page then has colors and no layout.
   - Screenshots of the style guide and one real page, light, dark and 390 px wide; open them and look. No horizontal scroll on the phone.

## The look in eight rules

Full version with class names in `references/rules.md`.

1. Neutral first: untinted grays, **one** primary (brand) button per area. Color carries state, never decoration.
2. Fixed type scale 11, 12, 13, 14, 16, 18, 20 px; body 14 px weight 420; interface text 13 px; Inter Variable only; `tabular` on every number.
3. Help text `text-muted-foreground` (ink-gray-6). Never ink-gray-5 for text a person must read: it falls under 4.5:1.
4. Tinted pairs: background level 2, text level 8 (`bg-surface-green-2 text-ink-green-8`). Never ink level 3 for text, it is a light tint in Espresso v2.
5. Lines rather than cards: 1 px `border` in outline-gray-1, `rounded-xl` cards with no shadow; shadows only for what floats (menus, dialogs, popovers).
6. Density: 48 px top bar, 44 px table rows, `px-5 lg:px-6` page gutters, `gap-3` tiles, `gap-5` sections.
7. No decorative motion; `prefers-reduced-motion` is honored globally.
8. Light, dark and system all work from the same mapping; never hard-code a hex color in a component, use a token class.

## Keeping the tokens current

`espresso.css` is generated. To follow a new frappe-ui release:

```bash
git clone --depth 1 https://github.com/frappe/frappe-ui /tmp/frappe-ui
python3 "$SKILL_DIR/scripts/espresso-tokens.py" /tmp/frappe-ui <project>/src/styles/espresso.css
```

Then rebuild and look at `/style-guide` in both modes before keeping the change.

## Pitfalls already paid for

- **Tailwind silently skipped.** Next 16 projects compile CSS with Turbopack and `@tailwindcss/turbopack`; `next build --webpack` without a PostCSS config builds fine and ships a page with no layout. Build with the project's own bundler and check the CSS output.
- **cacheComponents.** New Next 16 apps may enable it; a layout that reads `cookies()` (sidebar state) then fails to prerender. The example layout does not read cookies; see `references/integration.md` to add it safely.
- **Recharts + React 19**: `react-is` must match React exactly (override above).
- **ink-gray-5 and ink-x-3** fail contrast for text (rules 3 and 4).
- **Next's own `role="alert"`** route announcer: in tests, target your message by id, not by role.
- **Grid overflow on phones**: `globals.css` gives an implicit grid one shrinkable column; keep `min-w-0` on flex children that hold truncated text.

## Done means

The project builds with its own bundler, the built CSS holds Espresso utilities, and you have looked at screenshots of the style guide and one real page in light, dark and phone width. Report what you changed (files added, files merged by hand, brand color and its contrast ratios) and what you left for the owner to decide.

## Credits

Gallery screens ported from [next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard) (MIT, Mohammed Arham Khan).
Tokens from [frappe-ui](https://github.com/frappe/frappe-ui) (MIT, Frappe Technologies). Components from [shadcn/ui](https://ui.shadcn.com) (MIT) on [Base UI](https://base-ui.com) (MIT). See `THIRD_PARTY_NOTICES.md`.
