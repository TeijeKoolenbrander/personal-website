<!--
SYNC IMPACT REPORT
==================
Version change: 1.1.0 → 1.1.1
Bump rationale (v1.1.1, 2026-07-08): PATCH clarification — Principle IV's token
  location reworded from "`tailwind.config`" to "the central Tailwind token
  definition (`tailwind.config`, or the Tailwind v4 `@theme` block)". Intent (tokens
  defined once and reused) is unchanged; this resolves a /speckit-analyze CRITICAL
  where the plan defines tokens in Tailwind v4's `@theme`. No other principle affected.
Prior rationale (v1.1.0, 2026-07-08): Design-direction amendment — the single accent
  changed from a warm hue to BLUE; base palette fixed to black & white; typography
  set to a classic serif (Times New Roman). Music was dropped from the project, so
  music-specific mandates were removed: the `Release` content type (Principles I & VI),
  the optional player-wrapper component (VI), platform-embed guidance and the NetEase
  caveat (Performance & Accessibility Standards). Principle names, count, and intent
  are unchanged → treated as MINOR, not a redefinition. SPEC.md and planning/features/*
  updated in the same pass; feature 005 (Music) removed.
Prior: 1.0.0 (2026-07-08) — initial ratification from the placeholder template.

Principles (0 → 7; template shipped 5 empty slots, expanded to 7):
  I.   Content is Data, Not Code
  II.  Static-First Delivery
  III. Privacy by Default
  IV.  Restrained, Typographic Design (Light/Dark Parity)
  V.   Lean Scope, Guarded by Amendment
  VI.  Type-Safe, Simple Stack
  VII. Clean-Build Quality Gate

Added sections:
  - Performance & Accessibility Standards (measured targets, non-blocking)
  - Development Workflow & Quality Gates
  - Governance (amendment procedure + semantic versioning policy)

Removed sections: none (template placeholders fully replaced).

Templates / artifacts reviewed for consistency:
  ✅ .specify/templates/plan-template.md   — Constitution Check is dynamic
       ("[Gates determined based on constitution file]"); no hardcoded
       principle names; no edit required.
  ✅ .specify/templates/tasks-template.md  — tests already OPTIONAL ("only if
       explicitly requested"); aligns with Principle VII (no test-suite
       mandate); no edit required.
  ✅ .specify/templates/spec-template.md   — scope/requirements structure
       compatible with Principle V; no edit required.
  ✅ .specify/templates/checklist-template.md — generic; no edit required.

Deferred / TODO items: none. All placeholders resolved.
Source: planning/SPEC.md (Draft v2) + planning/CONSTITUTION-INPUT.md.
-->

# Personal Website — Teije Koolenbrander Constitution

## Core Principles

### I. Content is Data, Not Code

All content MUST live in typed data files (TS/JSON) or MDX files, never hardcoded
in layout or components. Adding a project, link, or diary post MUST be a matter of
adding **one data entry or one file** — no layout code changes required. Projects
and links are structured typed data; diary posts and the Now page are MDX.
Identity, socials, and email MUST be defined once in `SiteConfig` and reused by
nav, footer, `/links`, and `/contact` — a single source of truth.

**Rationale:** The owner must be able to publish and update the site indefinitely
without a developer; publishing a diary post is adding one file, with no redeploy
friction.

### II. Static-First Delivery

Every page MUST be statically generated (SSG). Diary and portfolio routes MUST use
`generateStaticParams`. The project MUST NOT introduce a server runtime, database,
content API route, or authenticated area. If something cannot be delivered
statically, it MUST be reconsidered rather than added.

**Rationale:** The site is content, not an app. Static delivery maximizes speed,
resilience, privacy, and hosting simplicity.

### III. Privacy by Default

The site MUST NOT track visitors. No analytics, no third-party trackers, and no
third-party scripts beyond the platform embeds a visitor **explicitly chooses to
play**. Fonts MUST NOT be loaded from a third-party font CDN — use system fonts or
self-host via `next/font`. The site MUST NOT use accounts, logins, or tracking
cookies. Nothing phones home.

**Rationale:** Explicit non-goal in the specification; trust and privacy are a
feature, not a configurable setting.

### IV. Restrained, Typographic Design (Light/Dark Parity)

The design MUST stay minimal and type-driven: generous whitespace, type-led
hierarchy, a **black-and-white base**, and a **single blue accent** used sparingly
for links, highlights, and small marks. Typography uses a classic serif —
**Times New Roman**, with a `Times, Georgia, serif` fallback so it renders
consistently across platforms. Design tokens (type scale, black-and-white palette,
blue accent) MUST be defined once in the central Tailwind token definition
(`tailwind.config`, or the Tailwind v4 `@theme` block) and reused. Light is the
default; the site MUST respect the system dark/light preference AND offer a manual
toggle. Both themes MUST be legible and the blue accent MUST work in both. Motion
MUST stay subtle and MUST respect `prefers-reduced-motion`. No single section
(work, writing, contact) may visually dominate — they sit on equal footing.

**Rationale:** The site should feel like a person, not a product; a professional
black-and-white serif look with a single blue accent keeps the UI quiet so the
writing and work carry it.

### V. Lean Scope, Guarded by Amendment

The following v1 non-goals are OFF-LIMITS and MUST NOT be introduced without a
formal amendment to this constitution (a version bump): e-commerce/selling,
accounts or authenticated areas, comments/guestbook, newsletter, photography
gallery, CV page, RSS, and analytics. Work that would add any of these MUST amend
this document first — never via an ad-hoc change.

**Rationale:** Keeps the site lean and prevents quiet feature creep; every excluded
feature was a deliberate specification decision.

### VI. Type-Safe, Simple Stack

The stack MUST be Next.js (App Router) + Tailwind CSS + TypeScript in strict mode,
deployed to Vercel via git-based deploys on push to `main`. The content model MUST
be typed (`Project`, `DiaryPost`, `Link`, `Now`, `SiteConfig`). The interactive
surface MUST be kept minimal — small client components only where genuinely needed
(e.g. the theme toggle).

**Rationale:** A small, boring, typed stack is the most maintainable choice for a
long-lived personal site maintained by one person.

### VII. Clean-Build Quality Gate

Before any merge to `main` or deploy, all of the following MUST pass: **ESLint**,
**TypeScript type-checking (strict)**, and a **clean production build**. A change
that breaks any of these MUST NOT ship. An automated test suite is NOT mandated;
tests are optional and added only where a maintainer judges them worthwhile (e.g.
interactive components).

**Rationale:** Proportionate to a mostly-static content site — catches real
breakage without the overhead and ceremony of enforced TDD.

## Performance & Accessibility Standards

These are strong, designed-in **targets**. The team measures them each build phase
and strives to meet them, but they are **not hard, release-blocking gates** — a
phase MAY ship while iterating toward them. They MUST be revisited and satisfied as
far as practical before launch (Phase 5 in the specification).

- **Performance:** Fast first load; Lighthouse **90+** across all categories as the
  target. Images are lazy-loaded; any heavy third-party iframe embedded in content
  MUST be lazy / click-to-load and MUST NOT block first paint.
- **Accessibility:** WCAG **AA** as the target — semantic HTML, keyboard
  navigable, sufficient contrast (including the blue accent in both themes), alt
  text on images, and `prefers-reduced-motion` respected.
- **Responsive:** Mobile-first; clean from ~360px up to wide desktop.
- **SEO / sharing:** Per-page titles and meta descriptions, Open Graph / Twitter
  cards (especially diary posts), `sitemap.xml`, and canonical URLs.
- **Browser support:** Current evergreen browsers.

## Development Workflow & Quality Gates

- Deploys are git-based on push to `main` (Vercel); `main` MUST always be
  deployable.
- The Clean-Build Quality Gate (Principle VII) MUST pass before any merge or
  deploy.
- Content updates (projects, links, diary posts, Now) SHOULD be possible
  as data/MDX-only changes per Principle I; a content change that forces a layout
  edit signals a design smell to fix.
- Plans and specs produced by Spec Kit commands MUST include a Constitution Check
  and MUST justify any deviation in that plan's Complexity Tracking table.

## Governance

This constitution supersedes ad-hoc practice. All plans, specifications, and pull
requests MUST comply with it; any deviation MUST be justified in writing within the
relevant plan.

**Amendment procedure:** Amendments require (a) editing this document, (b) a
version bump per the policy below, and (c) updating the **Last Amended** date.
Adding anything from the guarded non-goals list (Principle V) always requires an
amendment. When a principle changes, dependent Spec Kit templates (plan, spec,
tasks, checklist) MUST be reviewed and kept in sync.

**Versioning policy (semantic):**

- **MAJOR** — remove or redefine a principle, or make a backward-incompatible
  governance change.
- **MINOR** — add a new principle or section, or materially expand guidance.
- **PATCH** — clarifications, wording, and non-semantic refinements.

**Compliance review:** Every PR/review verifies compliance with these principles;
unjustified complexity or scope expansion MUST be rejected or amended.

**Version**: 1.1.1 | **Ratified**: 2026-07-08 | **Last Amended**: 2026-07-08
