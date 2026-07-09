# Implementation Plan: Foundation & Design System

**Branch**: `000-foundation-design-system` | **Date**: 2026-07-08 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/000-foundation-design-system/spec.md`

## Summary

Scaffold the Next.js application and establish the design system so every later
feature drops into a consistent, themed, accessible shell. Deliverables: the project
scaffold; centralized design tokens (softened black-and-white palette, single blue
accent, Times New Roman type scale); a system-aware light/dark theme with a persisted
manual toggle and no flash of the wrong theme; and a responsive, keyboard-accessible,
reduced-motion-respecting page shell with a header region that hosts the toggle now
and the global nav later. No page content or data schemas in this feature.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode), Node.js 20 LTS

**Primary Dependencies**: Next.js 15 (App Router, React 19), Tailwind CSS v4,
`next-themes` (system-aware theme + persistence + no-flash). No web-font package —
Times New Roman is a system serif.

**Storage**: N/A (statically generated). The only persisted state is the visitor's
theme choice, stored client-side in `localStorage` by `next-themes` (functional, not
tracking).

**Testing**: Constitution Quality Gate (Principle VII) — ESLint + `tsc --noEmit`
(strict) + `next build` must all pass. No automated test suite is mandated; a light
component test for the theme toggle is optional (not required to ship).

**Target Platform**: Static export served by Vercel; current evergreen browsers,
mobile-first from ~360px.

**Project Type**: Web application — single Next.js project at the repo root.

**Performance Goals**: Lighthouse 90+ across categories; first meaningful paint
under ~1.5s on typical broadband; zero flash of incorrect theme.

**Constraints**: Softened black & white in both modes (near-black/near-white, not
pure #000/#FFF) + single blue accent (theme-aware so it passes AA in both); Times New
Roman via a system serif stack with **no** third-party font CDN; WCAG AA; responsive
360px→wide; `prefers-reduced-motion` respected; no analytics/trackers; design tokens
defined once and reused.

**Scale/Scope**: Single-maintainer personal site (~8 routes total across all features).
This feature = scaffold + tokens + theme + shell only.

## Constitution Check

*GATE: evaluated before Phase 0 and re-evaluated after Phase 1 design. Constitution
v1.1.1.*

| Principle | Assessment | Status |
|-----------|-----------|--------|
| I. Content is Data, Not Code | Foundation has no content; tokens are configuration, not content. `SiteConfig`/schemas arrive in Feature 001. | Pass (N/A) |
| II. Static-First Delivery | All pages statically generated; no server runtime/DB/API routes/auth. | Pass |
| III. Privacy by Default | No analytics/trackers; system serif (no font CDN); theme in `localStorage` (functional, not a tracking cookie); nothing phones home. | Pass |
| IV. Restrained Typographic Design | Softened B/W + single blue accent + Times New Roman; tokens centralized in Tailwind v4's `@theme` block — explicitly permitted by Principle IV as amended in v1.1.1 ("the central Tailwind token definition"); light/dark parity; subtle motion + reduced-motion. | Pass |
| V. Lean Scope, Guarded | Introduces none of the guarded non-goals. | Pass |
| VI. Type-Safe, Simple Stack | Next.js + Tailwind + TS strict; interactive surface limited to the theme toggle; `next-themes` is a tiny, justified dependency for correct no-flash theming — see Complexity note. | Pass |
| VII. Clean-Build Quality Gate | Lint + type-check + production build enforced before merge/deploy. | Pass |
| Performance & Accessibility Standards | Lighthouse 90+ and WCAG AA are the measured targets; content embeds N/A for this feature. | Pass |

**Initial gate: PASS** (no violations). **Post-Phase-1 re-check: PASS** — the design in
`data-model.md` / `contracts/` introduces no server state, no new tracking, and no new
interactive surface beyond the theme toggle.

## Project Structure

### Documentation (this feature)

```text
specs/000-foundation-design-system/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output (design tokens + theme state)
├── quickstart.md        # Phase 1 output (validation guide)
├── contracts/           # Phase 1 output
│   ├── design-tokens.md # Token names/CSS vars later features consume
│   └── theme-and-shell.md # Theme behavior + shell layout-region contract
└── checklists/
    └── requirements.md  # From /speckit-specify
```

### Source Code (repository root)

```text
app/
├── layout.tsx           # Root layout: <html> lang, ThemeProvider, header region,
│                        #   <main> container; applies token + serif font var
├── page.tsx             # Placeholder home page exercising the shell + tokens
└── globals.css          # Tailwind v4 import + @theme tokens (palette, type scale,
                         #   spacing, accent) + serif font var + reduced-motion rule

components/
├── theme-provider.tsx   # Client wrapper around next-themes (attribute="class")
├── theme-toggle.tsx     # Client toggle button (light/dark), placed in header region
└── site-shell.tsx       # Header region + main content container primitives

Config (repo root):
├── package.json         # Next 15, React 19, Tailwind v4, next-themes, TS, ESLint
├── tsconfig.json        # strict: true
├── next.config.ts       # static-friendly config
├── postcss.config.mjs   # Tailwind v4 plugin
├── eslint.config.mjs    # next/core-web-vitals + TS
└── .gitignore
```

**Structure Decision**: Single Next.js App-Router project at the repo root (web app,
single project). Tokens centralized in `app/globals.css` `@theme`; theme machinery in
`components/`; the reusable shell (header region + main container) in `app/layout.tsx`
+ `components/site-shell.tsx`.

## Complexity Tracking

No constitution violations. One deliberate dependency choice worth recording
(compliant, not a violation):

| Choice | Why | Simpler alternative rejected because |
|--------|-----|--------------------------------------|
| `next-themes` dependency | Correct no-flash theming under SSG needs a pre-hydration inline script + system-preference sync + persistence; `next-themes` is ~2kB and the community standard. | A hand-rolled version re-implements the same blocking script and is easy to get subtly wrong (FOUC, hydration mismatch) for no real benefit. |

*(The earlier note about tokens in Tailwind v4 `@theme` vs `tailwind.config` is resolved:
Principle IV, as amended in constitution v1.1.1, explicitly permits the `@theme` block
as the central token definition.)*
