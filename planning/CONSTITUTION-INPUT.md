# Constitution Input — Personal Website

> Feed this to `/speckit-constitution`. It captures the **non-negotiable governing
> principles** for the project, derived from `planning/SPEC.md`. Content details
> (name, tagline, email, profile URLs, domain) are deliberately excluded — those
> are content inputs, not constitution material.

## Project metadata

- **Project name:** Personal Website — Teije Koolenbrander
- **Constitution version:** 1.1.1 (amended — design direction + music dropped; token
  location wording clarified for Tailwind v4)
- **Ratification date:** 2026-07-08
- **Last amended:** 2026-07-08
- **Source of truth:** `planning/SPEC.md` (Draft v3)

> This mirrors the ratified constitution at `.specify/memory/constitution.md`
> (v1.1.0): black & white base, single **blue** accent, **Times New Roman**; music
> was dropped, so the `Release` type and platform-embed guidance were removed.

---

## Core principles

### 1. Content is data, not code
All content MUST live in typed data files (TS/JSON) or MDX files, never hardcoded
in layout/components. Adding a project, link, or diary post MUST be a matter of
adding **one data entry or one file** — no layout code changes required. Identity,
socials, and email MUST be defined once in `SiteConfig` and reused by nav, footer,
`/links`, and `/contact` (single source of truth). Projects and links are
structured data; diary posts and the Now page are MDX.

*Rationale:* The owner must be able to publish and update indefinitely without a
developer. Publishing a diary post = adding one file, with no redeploy friction.

### 2. Static-first delivery
Every page MUST be statically generated (SSG). Diary and portfolio routes MUST use
`generateStaticParams`. No server runtime, databases, content API routes, or
authenticated areas. If something cannot be delivered statically, it MUST be
reconsidered rather than added.

*Rationale:* The site is content, not an app. Static delivery maximizes speed,
resilience, privacy, and hosting simplicity.

### 3. Privacy by default
The site MUST NOT track visitors. No analytics, no third-party trackers, and no
third-party scripts beyond the platform **embeds a visitor explicitly chooses to
play**. Fonts MUST NOT be loaded from a third-party font CDN — use system fonts or
self-host via `next/font`. No accounts, logins, or cookies for tracking. Nothing
phones home.

*Rationale:* Explicit non-goal in the SPEC; trust and privacy are a feature, not a
setting.

### 4. Restrained, typographic design with light/dark parity
The design MUST stay minimal and type-driven: generous whitespace, type-led
hierarchy, a **black-and-white base**, and a **single blue accent** used sparingly.
Typography uses a classic serif — **Times New Roman** (with a `Times, Georgia,
serif` fallback). Design tokens (type scale, black-and-white palette, blue accent)
MUST be defined once in the central Tailwind token definition (`tailwind.config`, or
the Tailwind v4 `@theme` block) and reused. Light is the default; the
site MUST respect the system dark/light preference AND offer a manual toggle. Both
themes MUST be legible and the blue accent MUST work in both. Motion MUST stay
subtle and respect `prefers-reduced-motion`. No single section (work, writing,
contact) may visually dominate — they sit on equal footing.

*Rationale:* The site should feel like a person, not a product; a professional
black-and-white serif look with a single blue accent keeps the UI quiet so the
writing and work carry it.

### 5. Lean scope, guarded by amendment
The following v1 non-goals are **off-limits** and MUST NOT be introduced without a
formal constitution amendment (version bump): e-commerce/selling, accounts or
authenticated areas, comments/guestbook, newsletter, photography gallery, CV page,
RSS, and analytics. New work that would add any of these requires amending this
document first — not an ad-hoc change.

*Rationale:* Keeps the site lean and prevents quiet feature creep; every excluded
feature was a deliberate SPEC decision.

### 6. Type-safe, simple stack
The stack MUST be Next.js (App Router) + Tailwind CSS + TypeScript in strict mode,
deployed to Vercel via git-based deploys on push to `main`. The content model MUST
be typed (`Project`, `DiaryPost`, `Link`, `Now`, `SiteConfig`). The interactive
surface MUST be kept minimal — small client components only where genuinely needed
(e.g. the theme toggle).

*Rationale:* A small, boring, typed stack is the most maintainable choice for a
long-lived personal site maintained by one person.

### 7. Quality gate: build must be clean
Before any merge to `main` or deploy, the following MUST pass: **ESLint**,
**TypeScript type-check (strict)**, and a **clean production build**. A change that
breaks any of these MUST NOT ship.

*Rationale:* Proportionate to a mostly-static content site — catches real breakage
without the overhead of a full test suite.

---

## Performance & accessibility standards (measured targets)

These are strong, designed-in **targets** — the team measures them each build
phase and strives to meet them, but they are **not hard release-blocking gates**
(a phase may ship while iterating toward them). They MUST be revisited before
launch (Phase 5).

- **Performance:** Fast first load; Lighthouse **90+** across all categories as the
  target. Images lazy-loaded; any heavy third-party iframe embedded in content MUST
  be lazy / click-to-load and MUST NOT block first paint.
- **Accessibility:** WCAG **AA** as the target — semantic HTML, keyboard
  navigable, sufficient contrast (including the blue accent in both themes), alt
  text on images, `prefers-reduced-motion` respected.
- **Responsive:** Mobile-first; clean from ~360px up to wide desktop.
- **SEO / sharing:** Per-page titles + meta descriptions, Open Graph / Twitter
  cards (especially diary posts), `sitemap.xml`, canonical URLs.
- **Browser support:** Current evergreen browsers.

---

## Governance

- This constitution supersedes ad-hoc practice. All plans, specs, and PRs MUST
  comply with it; deviations MUST be justified in writing.
- **Amendments** require: (a) editing this document, (b) a version bump per the
  policy below, and (c) updating `Last amended`. Adding anything from the guarded
  non-goals list (Principle 5) always requires an amendment.
- **Versioning policy (semantic):**
  - **MAJOR** — remove/redefine a principle or make an incompatible governance
    change.
  - **MINOR** — add a new principle or materially expand guidance.
  - **PATCH** — clarifications and wording that don't change meaning.
- Dependent Spec Kit templates (spec / plan / tasks) MUST be kept in sync when a
  principle changes.
