# espresso-design-system

A [Claude Code](https://claude.com/claude-code) skill that gives a web app the **Espresso** look: the design system of [frappe-ui](https://github.com/frappe/frappe-ui), the library behind ERPNext and Frappe CRM, ported to React on [shadcn/ui](https://ui.shadcn.com) and [Base UI](https://base-ui.com).

Quiet untinted grays, one brand color, Inter at 13 and 14 px, thin lines instead of heavy cards, color reserved for state, light and dark modes from one mapping.

![Dashboard built with the kit, light mode](docs/dashboard-light.png)

## What is inside

- **Tokens**: `kit/src/styles/espresso.css`, generated from frappe-ui (surfaces, inks, outlines, elevation, focus; light and dark).
- **Theme**: `kit/src/app/globals.css` for Tailwind 4, mapping every shadcn role to a token, with a fixed type scale and a single `--brand` to change.
- **40 components** (shadcn, style base-nova, on Base UI) and an **app frame**: collapsible sidebar, top bar with a Ctrl K command palette, account menu with light / dark / system, page header, status pills, key-figure tiles, progress ring, list cards.
- **Examples**: an admin layout, a dashboard and a `/style-guide` page that shows grays, state colors, type, buttons, fields and elevation.
- **Gallery**: 38 screens (dashboards, mail, chat, calendar, kanban, invoice, point of sale, users, roles, sign-in), ported from [next-shadcn-admin-dashboard](https://github.com/arhamkhnz/next-shadcn-admin-dashboard) to Base UI and the Espresso tokens. `apply.sh ./my-app --gallery`, list in [references/gallery.md](references/gallery.md).
- **Scripts**: `apply.sh` (copies the kit into a project, never overwrites without `--force`), `contrast.py` (WCAG check of a brand color), `espresso-tokens.py` (regenerate tokens from a frappe-ui checkout), `selftest.sh` (fresh Next.js app, kit applied, production build, check that the CSS really holds the utilities).
- **Guidance for Claude**: `SKILL.md` and `references/` (the rules of the look, merging into an existing project, other stacks).

## Install

```bash
curl -fsSL https://raw.githubusercontent.com/koffih/claude-skill-espresso-design-system/main/install.sh | bash
```

Or through the catalog: `curl -fsSL https://raw.githubusercontent.com/koffih/claude-skills/main/install.sh | bash -s -- espresso-design-system`.

Then, in a Claude Code session inside your project: `/espresso-design-system`, or just ask to apply the Espresso design.

## Use the kit by hand

```bash
SKILL=~/.claude/skills/espresso-design-system
$SKILL/scripts/apply.sh ./my-app --dry-run      # what would change
$SKILL/scripts/apply.sh ./my-app --examples     # copy, keep existing files
python3 $SKILL/scripts/contrast.py "oklch(0.36 0.1 262)" "#ffffff"   # brand check
```

Install the npm packages it prints, set `--brand`, wrap the root layout in `<Providers>`, and open `/style-guide`.

## Requirements

Path A (full kit): Next.js App Router and Tailwind CSS 4. Other React + Tailwind 4 setups need two router imports swapped. Other stacks get the tokens and the rules (`references/other-stacks.md`).

## License

MIT for this skill. Gallery screens from next-shadcn-admin-dashboard (MIT, Mohammed Arham Khan). Tokens derived from frappe-ui (MIT, Frappe Technologies), components from shadcn/ui (MIT), primitives from Base UI (MIT). See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).
