# Integrating the kit into a real project

## Merging globals.css

`apply.sh` keeps an existing `globals.css`. Merge by hand, in this order:

1. Imports at the top, before anything else:
   ```css
   @import "tailwindcss";
   @import "tw-animate-css";
   @import "shadcn/tailwind.css";
   @import "@fontsource-variable/inter";
   @import "../styles/espresso.css";   /* path from the CSS file to src/styles */
   @custom-variant dark (&:is(.dark *));
   ```
2. Replace the project's shadcn `:root` and `.dark` role blocks (`--background`, `--primary`...) with the kit's. If both stay, the later one wins and the look is half Espresso.
3. Copy the kit's `@theme inline` block whole (role colors, type scale, shadows, every hue as a class, radii).
4. Copy the `@layer base` block. If the project already sets `html { font-size }` or a body font, the kit's values replace them.
5. Keep the project's own additions (custom utilities, page-specific variables) after the kit's blocks.

## Existing shadcn components

- Same style (`base-nova`, Base UI): keep the project's files, they read the same roles. Add only the missing ones.
- Radix-based style (`new-york`, `default`): the APIs differ (`asChild` vs `render`). Do not mix inside one component tree. Either keep the project's components and take only the tokens and `globals.css` (the look follows, because both read the same roles), or migrate screen by screen.
- The `cn` helper: the kit's `lib/utils.ts` is the standard one; if the project imports `cn` from another path, keep theirs.

## Path alias and layout

- The kit imports `@/components/...`, `@/lib/utils`, `@/hooks/...`. `tsconfig.json` needs `"paths": { "@/*": ["./src/*"] }` (or `["./*"]` without `src/`).
- `apply.sh` copies into `src/` when it exists, else into the project root, and fixes `components.json` accordingly.

## Bundler and Tailwind

- Next 16 + Tailwind 4 from `create-next-app` compiles CSS with Turbopack and `@tailwindcss/turbopack` (a `turbopack.rules` entry in `next.config.ts`, no PostCSS config). Build with `next build`.
- A project that builds with webpack (`next build --webpack`) needs `postcss.config.mjs` with `@tailwindcss/postcss`. Without it the build passes and no utility is generated.
- Always check the output: the built CSS must contain `.flex{` and `surface-gray-1`.

## Sidebar state across reloads

The shadcn sidebar writes a `sidebar_state` cookie. To start collapsed after a reload, read it on the server:

```tsx
import { cookies } from "next/headers";
const open = (await cookies()).get("sidebar_state")?.value !== "false";
<AppShell defaultOpen={open} ...>
```

This makes the layout dynamic. Fine for an authenticated admin (it is dynamic anyway). With `cacheComponents` enabled, wrap the part that reads cookies in `<Suspense>` or the build fails with "uncached or runtime data during prerendering".

## Fonts

Inter Variable comes from `@fontsource-variable/inter`, self-hosted, no request to Google. Do not add `next/font` Inter on top: two copies, two names.

## Charts

`components/ui/chart.tsx` wraps Recharts with the `--chart-1` to `--chart-5` roles (blue, teal, amber, violet, pink at level 6). If a vertical bar chart still crashes in production after the `react-is` override, draw the bars in HTML (`div` with a width in percent): it is lighter and matches the look.

## Live apps

On a server where the app is in production, never apply over the running checkout. Use a branch or a copy, build, screenshot, and hand the result to the owner. Deployment follows the project's own procedure.
