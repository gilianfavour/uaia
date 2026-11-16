# BWAT.md

This file provides guidance to Bwat when working with code in this repository.

## Tech Stack

- **Framework**: Next.js 16.2.10 (has breaking changes — see AGENTS.md note below)
- **Language**: TypeScript 5 (strict mode)
- **UI Library**: React 19.2.4
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`)
- **Linting**: ESLint v9 with `eslint-config-next`
- **Routing**: Root `app/` directory (no `srcDir` in next.config.ts)
- **Module alias**: `@/*` maps to `./src/*`

## Brand Identity

**Colors** (use existing tokens; never invent new palette values):
- Primary brand green: `#2a7a3b` — logo-matched brighter green — use `bg-brand-green` / `text-brand-green`
- Brand green light: `#e6f4ea` — pale mint for subtle chip/pill backgrounds — use `bg-brand-green-light` / `text-brand-green-light`
- Brand sky: `#5bacd4` — logo oval sky blue, used for icons and text accents — use `bg-brand-sky` / `text-brand-sky`
- Brand sky light: `#cce9f7` — pale sky for badge backgrounds — use `bg-brand-sky-light` / `text-brand-sky-light`
- **Yellow (`brand-yellow`) has been retired** — do not use it; use sky blue tokens for all secondary accents
- Background: `#f7f9fb` (CSS var `--background`) — cool-tinted off-white
- Surface: `#ffffff` (CSS var `--surface`)
- Surface secondary: `#eef4f8` (CSS var `--surface-secondary`) — sky-tinted panel
- Foreground / text: `#111827` (CSS var `--foreground`)
- Border: `#dde6ed` (CSS var `--border`)

**Typography**:
- Display / heading: `"Inter", "Segoe UI", Arial, sans-serif` (CSS var `--font-sans`)
- Body: same sans-serif stack
- Serif: `"Georgia", serif` (unused in current codebase)

**Geometry**:
- Border radius: custom — typically `rounded-xl` (0.75rem), `rounded-2xl` (1rem), or `rounded-full` for pills
- Spacing scale: default Tailwind (px-4, px-6, px-8, py-16, etc.)
- Shadows: `shadow-sm`, `shadow-md` for cards; `shadow-lg` / `shadow-2xl` for modals and CTAs

**Visual language**: Clean and modern — bright forest green paired with logo sky blue, cool-tinted off-white surfaces, generous whitespace, large border radii, subtle shadow depth, and staggered motion reveal animations. Hero sections use a two-tone green gradient with sky-blue accents. Primary CTAs on dark/green backgrounds use a white pill with green text (or outlined pill). Yellow is not used anywhere.

## Motion Utility Classes

Defined in `app/globals.css` and available on any element:
- `motion-reveal` — fade-up on render
- `motion-reveal-delay-1` — staggered delay (0.08s)
- `motion-reveal-delay-2` — staggered delay (0.12s)
- `motion-float` — continuous gentle floating
- `motion-hover` — smooth translateY + shadow on hover
- All respect `prefers-reduced-motion: reduce`

## Coding Conventions

- Routing: all page files go in root `app/` directory. No `srcDir` config — `src/app/` is stale/dead code and not served.
- All existing pages use `export default function` with PascalCase component name.
- `"use client"` directive only when client-side hooks are needed (useState, onClick, etc.). Server components by default.
- Use `import Link from "next/link"` for internal navigation — not plain `<a>` tags for app-internal routes.
- Tailwind v4 syntax: `@import "tailwindcss"` in CSS, `@theme inline { ... }` for custom tokens. No `@tailwind base/components/utilities` directives.
- CSS custom properties go in `:root`, then mapped in `@theme inline` block. Both the CSS var and the `@theme` name work as Tailwind classes.
- Brand token classes: `bg-brand-green`, `bg-brand-sky`, `text-brand-green`, `text-brand-sky`, `bg-brand-sky-light`, `bg-brand-green-light` are all available and preferred for brand-specific elements.
- Page structure pattern: `<main className="min-h-screen bg-background text-foreground">` as root wrapper, with header `<section>` and content `<section>`s inside.

## Architecture Notes

**Pure static frontend prototype.** No backend, no API routes, no database, no Prisma, no server actions. All form submissions are UI-only with simulated success feedback.

**Two parallel directory trees:** `app/` (active — Next.js serves from here) and `src/app/` (stale — not served because `srcDir` is not set). Any old route files in `src/app/(public)/` are dead code. Always create new pages in `app/`.

**Component location:** Components live in `src/components/` and are imported via `@/components/` alias (tsconfig `paths`). Shared components: `Navbar.tsx`, `Footer.tsx`.

**Navigation model:** Navbar items are defined as a `navItems` array. When adding new top-level routes, add an entry to that array AND update the Footer's `quickLinks` array if appropriate. The Footer also has a `resources` section for secondary links.

**Routing flow:**
- `/application-guide` explains membership criteria to prospective members
- `/application` is a 5-step multi-step form (Details → Academic → Referees → Documents → Payment)
- Hero "Apply for Membership" CTA routes to `/application-guide` (guide first, then proceed to form)
- All CTAs use Next.js `<Link>` for client-side navigation

## Commands

- `npm run dev` — start development server
- `npm run build` — production build (type-checks via Next.js)
- `npm run start` — serve production build
- `npm run lint` — ESLint (config uses `eslint-config-next/core-web-vitals` + `eslint-config-next/typescript`)

## Gotchas

- **Tailwind v4, not v3.** Uses `@import "tailwindcss"` with PostCSS (`@tailwindcss/postcss` plugin). The `tailwind.config.ts` content paths reference `./src/app/` (stale) and are mostly ignored by v4 — class scanning happens automatically from the compiled output.
- **`tsconfig.json` has no `baseUrl`.** It was removed to fix a TS 5.5+ build error (`baseUrl` deprecated, `ignoreDeprecations: "6.0"` no longer accepted). The `paths` alias `@/*` → `./src/*` still works via Next.js's bundler.
- **AGENTS.md warning:** This is Next.js 16 which has breaking changes from earlier versions. Consult `node_modules/next/dist/docs/` before writing code if unfamiliar with the latest API conventions.
- **Application form submit** is currently a frontend-only simulation — clicking "Submit Application" on the last step shows a success screen. No data is sent anywhere.
- **No `actions.ts` or `route.ts` files exist** anywhere in the project. Attempting to use server actions or route handlers will fail.
