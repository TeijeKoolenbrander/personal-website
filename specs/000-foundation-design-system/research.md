# Phase 0 Research: Foundation & Design System

All Technical Context unknowns are resolved below. No `NEEDS CLARIFICATION` remain.

---

## R1. Framework & rendering

- **Decision**: Next.js 15 (App Router, React 19), fully static (SSG). No server
  actions, route handlers, or middleware in this feature.
- **Rationale**: Mandated by constitution Principle II/VI; App Router is the current
  default and supports static generation for all routes.
- **Alternatives considered**: Astro (great for content sites, but the constitution
  fixes the stack to Next.js); plain Vite + React (loses file-based routing, MDX
  pipeline, and Vercel integration the later features rely on).

## R2. Tailwind version & token location

- **Decision**: Tailwind CSS **v4**, with design tokens defined once in the `@theme`
  block of `app/globals.css`.
- **Rationale**: v4 is the current `create-next-app` default; `@theme` is its single,
  central place for tokens and directly satisfies Principle IV ("defined once and
  reused"). CSS variables generated from `@theme` are consumable by later features and
  by raw CSS.
- **Constitution note**: Principle IV was amended in v1.1.1 to permit "the central
  Tailwind token definition (`tailwind.config`, or the Tailwind v4 `@theme` block)",
  so defining tokens in `@theme` is explicitly compliant.
- **Alternatives considered**: Tailwind v3 + `tailwind.config.ts` (matches the literal
  wording but moves off the current default for no functional gain).

## R3. Typography — Times New Roman without a font CDN

- **Decision**: A CSS variable `--font-serif: "Times New Roman", Times, Georgia,
  serif` applied to `<body>`. **No** `next/font` web-font download and **no** font CDN.
- **Rationale**: Times New Roman is a system serif on Windows/macOS/iOS; `Times` and
  `Georgia` cover platforms without it; a generic `serif` is the final fallback. This
  is the fastest and most private option (zero font bytes over the wire) and satisfies
  Principle III.
- **Base sizing**: base `1.125rem` (18px) with `line-height: 1.6` for comfortable serif
  reading; a small modular type scale as tokens (see data-model.md).
- **Alternatives considered**: Self-hosting a Times-like web font via `next/font`
  (adds payload and complexity for a marginal consistency gain — deferred unless a
  specific Times cut is ever required, per FR-002/spec assumption).

## R4. Theme system — system-aware + persisted + no-flash

- **Decision**: `next-themes` with `attribute="class"`, `defaultTheme="light"`,
  `enableSystem`. It injects a pre-hydration inline script that sets the theme class
  before first paint (prevents FOUC), syncs with `prefers-color-scheme`, and persists
  the manual choice in `localStorage`.
- **Rationale**: Directly satisfies FR-003 (system preference), FR-004/FR-005 (manual
  toggle + persistence, precedence over system), and FR-006 (no flash). ~2kB, no
  network calls — privacy-safe (Principle III) and a minimal interactive surface
  (Principle VI).
- **`localStorage` vs cookie**: `localStorage` chosen — it is functional state, not a
  tracking cookie, and avoids sending anything to the server (site is static anyway).
- **Alternatives considered**: Hand-rolled provider (re-implements the same blocking
  script; easy to get wrong — hydration mismatch, flash). CSS-only `prefers-color-scheme`
  (cannot support a manual override that persists, failing FR-004/FR-005).

## R5. Color palette — softened black & white + theme-aware blue accent

- **Decision** (clarified 2026-07-08 — softened both modes):

  | Token | Light | Dark |
  |-------|-------|------|
  | `--color-bg` | `#FAFAF9` (near-white) | `#171717` (near-black) |
  | `--color-fg` | `#1A1A1A` (near-black) | `#F5F5F4` (near-white) |
  | `--color-muted` | `#57534E` | `#A8A29E` |
  | `--color-accent` | `#2563EB` (blue-600) | `#60A5FA` (blue-400) |

- **Rationale**: Softened tones avoid halation while still reading as black & white.
  The accent **flips per theme** so it passes WCAG AA (normal-text ≥ 4.5:1) against the
  background in both modes — verified: `#2563EB` on `#FAFAF9` ≈ 5.7:1; `#60A5FA` on
  `#171717` ≈ 7:1. A single fixed blue would fail AA in one mode.
- **Alternatives considered**: Pure `#000/#FFF` (rejected in clarification — harsher,
  halation); one fixed accent for both modes (fails AA in dark or light).
- **Note**: Values are the starting tokens; exact hex may be nudged during the a11y
  pass (Feature 011) as long as AA holds and the "softened B/W + blue" character is
  preserved.

## R6. Responsive & layout

- **Decision**: Mobile-first Tailwind utilities. Body text constrained to a single
  readable column (`max-width` ≈ `65ch`) centered with responsive gutter padding.
  Verified usable from 360px to ≥1920px.
- **Rationale**: Satisfies FR-008 / SC-004; single readable column matches the design
  direction (SPEC §6). No horizontal scroll at any width.
- **Alternatives considered**: Full-width fluid text (rejected — poor readability on
  wide desktops for serif body copy).

## R7. Motion & reduced-motion

- **Decision**: Only subtle transitions (e.g., theme color transition, small fades). A
  global `@media (prefers-reduced-motion: reduce)` rule zeroes out transitions/animations.
- **Rationale**: Satisfies FR-010 / SC-005 and Principle IV.
- **Alternatives considered**: Per-component motion guards (more error-prone than one
  global rule).

## R8. Quality gate & tooling

- **Decision**: ESLint (`next/core-web-vitals` + TS), `tsc --noEmit` with
  `strict: true`, and `next build` as the pre-merge/pre-deploy gate. No test framework
  installed in this feature (tests optional per Principle VII).
- **Rationale**: Matches Principle VII exactly; proportionate for a static site.
- **Alternatives considered**: Adding Vitest/Playwright now (deferred — not mandated;
  would add scope without clear value at the foundation stage).

## R9. Hosting & deployment

- **Decision**: Vercel project connected to the git repo; production deploys on push to
  `main`. Canonical domain `teijekoolenbrander.com` is wired in Feature 011 (out of
  scope here) but the Vercel project + auto-deploy are set up now.
- **Rationale**: Principle VI / SPEC §8; establishes the deploy pipeline early (FR-012).
- **Prerequisite flagged**: the working directory is **not yet a git repository**. A
  setup task must `git init`, create the repo/remote, and connect Vercel before FR-012
  can be validated.
- **Alternatives considered**: Netlify / Cloudflare Pages (constitution fixes Vercel).
