# Implementation Plan: Global Navigation & Footer

**Branch**: `002-global-nav-footer` | **Date**: 2026-07-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/002-global-nav-footer/spec.md`

## Summary

Populate the persistent chrome inside the Feature 000 shell: a global primary
navigation in the header (Home · About · Portfolio · Diary · Contact) plus a name
wordmark linking Home and the existing theme toggle; and a footer with the owner's
name (linking Home), the secondary nav (Now · Links), and social icons. All identity
and social values come from `SiteConfig` (Feature 001) — no hardcoded URLs. The nav
indicates the active section (including nested routes like `/diary/[slug]`), collapses
to a no-JS-resilient disclosure menu on narrow viewports, is fully keyboard operable,
and exposes semantic landmarks. Social links open in a new tab with safe `rel`.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode), Node.js 20 LTS

**Primary Dependencies**: Next.js 15 (App Router, React 19) — `next/link` for
navigation and `usePathname` (`next/navigation`) for active-route detection; Tailwind
CSS v4 (tokens from Feature 000); consumes the existing `components/theme-toggle.tsx`
(Feature 000) and the `siteConfig` singleton from `lib/content` (Feature 001). **No new
runtime dependency** — social icons are hand-authored inline SVGs (no icon library, no
icon CDN).

**Storage**: N/A (statically generated). No new persisted state (the theme toggle's
`localStorage` state is owned by Feature 000).

**Testing**: Constitution Quality Gate (Principle VII) — ESLint + `tsc --noEmit`
(strict) + `next build` must all pass. No automated test suite mandated; an optional
light test of the active-route rule and mobile-menu toggle is permitted, not required.

**Target Platform**: Static export served by Vercel; current evergreen browsers,
mobile-first from ~360px.

**Project Type**: Web application — single Next.js project at the repo root (same
project as Features 000/001).

**Performance Goals**: Lighthouse 90+; negligible added JS (one small client nav
component); no layout shift from the chrome on load.

**Constraints**: WCAG AA; full keyboard operability including the mobile menu; semantic
`<header>`/`<nav>`/`<footer>` landmarks with distinct accessible names; responsive from
~360px to wide desktop with no horizontal scroll/overlap; `prefers-reduced-motion`
respected for any menu transition; **no third-party icon or font CDN**; social/identity
values sourced only from `SiteConfig`; no primary item visually emphasized (equal
footing); social links open in a new tab with `rel="noopener noreferrer"`.

**Scale/Scope**: Single-maintainer personal site; this chrome renders on every route
(~8 routes across all features). Five primary nav items, two secondary links, up to
five social icons — all data-driven.

## Constitution Check

*GATE: evaluated before Phase 0 and re-evaluated after Phase 1 design. Constitution
v1.1.1.*

| Principle | Assessment | Status |
|-----------|-----------|--------|
| I. Content is Data, Not Code | Identity (name) and social URLs read from `SiteConfig` — the single source of truth (FR-005/006/011). The five primary routes and two secondary links are **information architecture**, not editorial content; they live in one typed `lib/nav.ts` constant, so adding/renaming is a one-line change. No content string is hardcoded in a component. | Pass |
| II. Static-First Delivery | Chrome is statically rendered; the one client component (`site-nav`) hydrates for active state + menu only — no server runtime, DB, API route, or auth. | Pass |
| III. Privacy by Default | Social icons are inline SVGs (no icon CDN); no analytics/trackers; external links use `rel="noopener noreferrer"`; nothing phones home. | Pass |
| IV. Restrained Typographic Design | Uses Feature 000 tokens only (no new colors/type); primary items sit on equal footing (FR-003); menu motion is subtle and reduced-motion-aware; light/dark inherited. | Pass |
| V. Lean Scope, Guarded | Introduces none of the guarded non-goals. | Pass |
| VI. Type-Safe, Simple Stack | TS strict; interactive surface limited to one small client nav component (active route + disclosure) — justified in Complexity Tracking; footer is a server component. | Pass |
| VII. Clean-Build Quality Gate | Lint + type-check + production build enforced before merge/deploy. | Pass |
| Performance & Accessibility Standards | WCAG AA, keyboard incl. mobile menu, landmarks, responsive 360→wide, reduced-motion — all designed in. | Pass |

**Initial gate: PASS** (no violations). **Post-Phase-1 re-check: PASS** — the design in
`data-model.md` / `contracts/` adds no server state, no tracking, and only the single
justified client nav component.

## Project Structure

### Documentation (this feature)

```text
specs/002-global-nav-footer/
├── plan.md              # This file
├── research.md          # Phase 0 output (decisions: active-route rule, mobile
│                        #   disclosure, inline icons, new-tab, header/footer wiring)
├── data-model.md        # Phase 1 output (nav/footer config + SiteConfig consumption)
├── quickstart.md        # Phase 1 output (validation guide)
├── contracts/           # Phase 1 output
│   ├── navigation.md    # Header composition, primary nav, active-route, mobile menu
│   └── footer.md        # Footer composition, secondary nav, socials derivation
└── checklists/
    └── requirements.md  # From /speckit-specify + /speckit-clarify
```

### Source Code (repository root)

```text
lib/
└── nav.ts               # NAV_ITEMS (5 primary), FOOTER_LINKS (Now, Links),
                         #   SOCIAL_PLATFORMS registry (order + label per platform)

components/
├── site-header.tsx      # Server: header layout — wordmark (name → /), <SiteNav/>,
│                        #   <ThemeToggle/> (existing, Feature 000)
├── site-nav.tsx         # Client: <nav aria-label="Primary"> — desktop inline links +
│                        #   mobile <details> disclosure; active-route via usePathname
├── site-footer.tsx      # Server: <footer> — name → /, secondary <nav>, social icons
└── social-icons.tsx     # Inline SVG glyph per platform (github/linkedin/instagram/
                         #   spotify/netease), accessible labels

app/
└── layout.tsx           # Wire <SiteHeader/> into the header region and <SiteFooter/>
                         #   into the footer region of the Feature 000 shell
```

**Structure Decision**: Single Next.js App-Router project at the repo root. The chrome
is composed of small components in `components/`, with routing/identity configuration in
`lib/nav.ts` and identity/social values imported from `lib/content` (`siteConfig`,
Feature 001). Only `site-nav.tsx` is a client component; the header shell and footer are
server components. This feature edits the Feature 000 shell (`app/layout.tsx` /
`components/site-shell.tsx`) only to mount the header/footer content — design tokens are
untouched (honors 000's guarantee FR-011).

## Complexity Tracking

No constitution violations. One deliberate choice worth recording (compliant):

| Choice | Why | Simpler alternative rejected because |
|--------|-----|--------------------------------------|
| `site-nav.tsx` is a client component | Active-route indication needs the current path (`usePathname`), and the mobile menu needs a disclosure; both require the client boundary. Kept to one small component; the footer stays server-rendered. | A fully server-rendered nav can't know the active route without middleware/header plumbing, and a CSS-only mobile menu can't reflect the active section or manage focus/Escape. The `<details>` base keeps it usable even before hydration. |
