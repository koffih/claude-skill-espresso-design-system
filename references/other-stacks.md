# Espresso outside Next.js + Tailwind 4

The components are React and Tailwind 4. On another stack, carry the tokens and the rules; the look follows.

## Any stack: plain CSS variables

1. Copy `kit/src/styles/espresso.css` as is. It defines `--surface-*`, `--ink-*`, `--outline-*`, `--elevation-*`, `--focus-*` on `:root` and `.dark`.
2. Add the role layer by hand, from the `:root` block of `kit/src/app/globals.css`:
   ```css
   :root {
     --brand: oklch(0.36 0.1 262);
     --background: var(--surface-base);
     --foreground: var(--ink-gray-8);
     --muted-foreground: var(--ink-gray-6);
     --border: var(--outline-gray-1);
     --input: var(--outline-gray-2);
     --radius: 0.5rem;
   }
   html { font-family: "Inter Variable", ui-sans-serif, system-ui, sans-serif; font-size: 14px; }
   body { background: var(--background); color: var(--foreground); font-weight: 420; letter-spacing: 0.01em; }
   ```
3. Style components with these variables, following `rules.md` (pill = surface level 2 + ink level 8, card = 1 px border and no shadow, and so on).
4. oklch is supported by every current browser. For an old target, convert with a build step (Lightning CSS, PostCSS preset-env).

## Tailwind 3

Tailwind 3 has no `@theme`. Load `espresso.css`, then extend the config:

```js
theme: { extend: { colors: {
  surface: { gray: { 1: "var(--surface-gray-1)", 2: "var(--surface-gray-2)" /* ... */ } },
  ink: { gray: { 6: "var(--ink-gray-6)", 8: "var(--ink-gray-8)" } /* ... */ },
  primary: "var(--brand)",
}, fontSize: { "2xs": "11px", xs: "12px", sm: "13px", base: "14px", lg: "16px", xl: "18px", "2xl": "20px" } } }
```

Generate the color map with a short script over `espresso.css` rather than by hand.

## Vue

Use frappe-ui itself (`npm install frappe-ui`): it is the original Espresso in Vue, with its own components. Set the brand color through its theme and keep `rules.md` for layout.

## Svelte, Angular, server templates (Django, Rails, PHP)

Path "any stack" above. For components, pick a headless library of the stack (Bits UI, Angular CDK, or plain HTML) and give it Espresso classes. Rebuild the style guide page from `kit/examples/app/(admin)/style-guide/page.tsx` in the target stack first: it is the quickest way to see that the tokens are right in both modes.

## Check

Same as path A: build, then screenshots of the style guide and one real page in light, dark and 390 px wide, looked at.
