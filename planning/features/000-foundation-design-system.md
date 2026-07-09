# Feature 000 — Foundation & Design System

**Project:** Personal Website — Teije Koolenbrander
**Sources:** SPEC §6 (Design direction), §8 (Technical approach), §10 Phase 1
**Constitution:** II (Static-First), III (Privacy — no font CDN), IV (Restrained
typographic design, light/dark parity), VI (Type-safe, simple stack)
**Status:** Draft
**Depends on:** — (this is the base for everything else)

## Summary
Scaffold the Next.js application and establish the design system so every later
feature drops into a consistent, themed, responsive shell. No page content yet —
this is the frame, the tokens, and the theme machinery.

## In scope
- Next.js (App Router) + Tailwind CSS + TypeScript (strict mode) project scaffold.
- Vercel project setup with git-based deploys on push to `main` (custom domain is
  deferred to Feature 011).
- Design tokens defined once in `tailwind.config`: typographic scale, black-and-white
  palette, and a single blue accent.
- Typography: **Times New Roman** via a system serif stack (`"Times New Roman", Times,
  Georgia, serif`); self-host a specific cut via `next/font` only if a particular
  Times variant is required. No font-CDN requests.
- Theme system: light default, respect system `prefers-color-scheme`, plus a manual
  toggle (small client component). Both themes legible; blue accent works in both.
- Responsive shell / layout primitives: single readable column for text; mobile-first
  from ~360px up to wide desktop.
- Motion conventions: subtle fades/transitions only; `prefers-reduced-motion` respected.

## Out of scope
- Global nav and footer (Feature 002).
- Any page content or data schemas (Features 001+).
- SEO metadata, sitemap, custom domain (Feature 011).

## User stories
- As a visitor, the site loads fast and looks intentional before any content appears.
- As a visitor, the site follows my system light/dark setting, and I can override it.
- As the owner, I change one token and the whole site's type/color updates.

## Requirements
- Tailwind config exposes tokens; components consume tokens, never hardcoded hex/px.
- Theme toggle persists the user's manual choice and has no flash of wrong theme.
- Blue accent must pass contrast in both themes (see Feature 011 a11y pass).
- Fonts use a system serif stack (no third-party CDN); self-host only if a specific
  Times cut is required.

## Design & UX notes
- Type does the heavy lifting; restraint over decoration. Professional black-and-white
  serif look; UI stays quiet so the writing and work (later features) carry it.

## Acceptance criteria
- [ ] `npm run build` produces a clean static build (Constitution VII gate).
- [ ] Toggling system theme flips the site; manual toggle overrides and persists.
- [ ] Layout is clean at 360px and at wide desktop.
- [ ] Reduced-motion users see no non-essential animation.

## Design decisions (resolved — see planning/CONTENT.md §9)
- **Accent:** blue (used sparingly for links/highlights).
- **Base palette:** black & white.
- **Typeface:** Times New Roman (serif stack) throughout.
- **Feel:** professional.
