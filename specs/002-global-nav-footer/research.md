# Phase 0 Research: Global Navigation & Footer

**Feature**: `002-global-nav-footer` | **Date**: 2026-07-09

All Technical Context items are settled by Features 000/001 and the constitution; no
open `NEEDS CLARIFICATION` remained after `/speckit-clarify`. This document records the
design decisions that shape Phase 1.

## 1. Active-route detection

- **Decision**: `site-nav.tsx` is a client component that reads `usePathname()` from
  `next/navigation`. A nav item is **active** when:
  - Home (`/`): `pathname === '/'` (exact match only).
  - Any other section (`/about`, `/portfolio`, `/diary`, `/contact`):
    `pathname === href || pathname.startsWith(href + '/')`.
  This marks `Diary` active on `/diary` **and** on nested `/diary/[slug]` routes
  (FR-002), and guarantees at most one active item.
- **Rationale**: `usePathname` is the App-Router-native, statically-compatible way to
  know the current route on the client; the prefix rule cleanly handles nested routes
  without special-casing.
- **Alternatives considered**: Server-side detection via middleware/headers (more moving
  parts, no benefit for a static site); exact-match-only (would fail to mark `Diary`
  active on a post page).

## 2. Mobile navigation (responsive disclosure)

- **Decision**: Base the mobile menu on a native `<details>`/`<summary>` disclosure. The
  `<summary>` is the menu button (accessible name "Menu", hamburger glyph); `<details>`
  reveals the primary links. On wide viewports the links render inline and the
  `<details>` affordance is hidden via Tailwind responsive classes. Progressive
  enhancement inside the (already client) `site-nav`: a small effect closes the menu on
  route change and on `Escape`.
- **Rationale**: `<details>` works and is keyboard-accessible **without JavaScript**
  (satisfies the "scripting unavailable → links reachable" edge case and FR-009), and it
  keeps the interactive surface minimal (Principle VI). Enhancement adds polish without
  being load-bearing.
- **Alternatives considered**: A pure React `useState` disclosure (breaks with JS off;
  links unreachable on mobile — fails the edge case); a CSS `:target` menu (fragile,
  pollutes history, poor a11y).

## 3. Social icons

- **Decision**: Hand-authored inline SVG glyphs, one per platform
  (`github`, `linkedin`, `instagram`, `spotify`, `netease`), living in
  `components/social-icons.tsx` as a `platform → component` map. Each icon is wrapped in
  an accessible link whose accessible name is "`{Platform}` (opens in new tab)"; the SVG
  itself is `aria-hidden`.
- **Rationale**: Principle III forbids third-party CDNs; bundling a full icon library for
  five glyphs is disproportionate. Inline SVGs are zero-dependency, themeable via
  `currentColor`, and privacy-clean.
- **Alternatives considered**: `react-icons`/`lucide` (extra dependency and bundle for
  five marks); remote icon CDN (violates Principle III).

## 4. External-link behavior

- **Decision**: Social/profile links use `target="_blank"` with
  `rel="noopener noreferrer"`; the accessible name states "(opens in new tab)". Internal
  links (primary nav, wordmark, Now, Links) use `next/link` for same-tab client
  navigation.
- **Rationale**: Clarified 2026-07-09 — new tab keeps the visitor on the site;
  `noopener noreferrer` is the security-standard `rel` for `_blank` (Principle III).
- **Alternatives considered**: Same-tab social links (rejected in clarification);
  `_blank` without `rel` (reverse-tabnabbing risk).

## 5. Header & footer wiring into the Feature 000 shell

- **Decision**: `app/layout.tsx` renders `<SiteHeader/>` into the shell's `<header>`
  region and `<SiteFooter/>` into the `<footer>` region. `SiteHeader` (server) lays out
  the wordmark (`siteConfig.name` → `/`), `<SiteNav/>`, and the existing `<ThemeToggle/>`
  (right-aligned, per the 000 contract). No design tokens are changed (honors 000's
  guarantee that adding nav/footer must not touch tokens — FR-011 of Feature 000).
- **Rationale**: Feature 000's `theme-and-shell` contract explicitly reserves the header
  for "Feature 002 adds the global nav here" and the footer for "Feature 002 adds footer
  nav + socials". This feature only populates those regions.
- **Alternatives considered**: A new independent layout (would duplicate the shell and
  risk token/landmark drift).

## 6. Landmarks & accessible names

- **Decision**: The header contains `<nav aria-label="Primary">`; the footer contains
  `<nav aria-label="Secondary">` for Now/Links and a labelled social-links group. Two
  navigation landmarks on one page each get a distinct accessible name (WCAG /
  landmark-uniqueness best practice).
- **Rationale**: Multiple `<nav>` elements require unique names so assistive tech can
  distinguish them (FR-009, SC-005).
- **Alternatives considered**: Unlabelled `<nav>`s (ambiguous to AT).

## 7. Navigation/identity configuration source

- **Decision**: Route structure lives in `lib/nav.ts`: `NAV_ITEMS` (the five primary
  `{label, href}`), `FOOTER_LINKS` (Now, Links), and `SOCIAL_PLATFORMS` (an ordered
  registry mapping each `SiteConfig.socials` key to a display label + icon). Identity and
  URLs (`name`, `socials.*`) come from `siteConfig` (Feature 001). The footer renders a
  social icon only for platforms whose URL is **present** in `siteConfig.socials`
  (FR-010).
- **Rationale**: Keeps IA in one typed place (Principle I spirit) while the *values*
  stay in the single source of truth `SiteConfig`. The registry gives socials a stable,
  intentional order independent of object-key order.
- **Alternatives considered**: Hardcoding items/URLs in JSX (violates FR-006 / Principle
  I); deriving icon order from object-key iteration (non-deterministic intent).

## Dependencies (must exist before implementation)

- **Feature 000** — the page shell (`app/layout.tsx`, `components/site-shell.tsx`),
  design tokens, and `components/theme-toggle.tsx`.
- **Feature 001** — `siteConfig` singleton and types exported from `lib/content`
  (`name`, `socials{github,linkedin,instagram,spotify,netease}`).
