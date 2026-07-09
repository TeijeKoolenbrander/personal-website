# Quickstart: Global Navigation & Footer

**Feature**: `002-global-nav-footer` | **Date**: 2026-07-09

A validation guide proving the chrome works end-to-end. Details live in
[`data-model.md`](./data-model.md), [`contracts/navigation.md`](./contracts/navigation.md),
and [`contracts/footer.md`](./contracts/footer.md).

## Prerequisites

- Features 000 (shell, tokens, `theme-toggle`) and 001 (`siteConfig` in `lib/content`)
  are in place.
- Dependencies installed (`npm install`); no new package is required by this feature.

## Setup

```bash
npm run dev      # local dev server
# Quality gate (must pass before merge/deploy — Principle VII):
npm run lint && npx tsc --noEmit && npm run build
```

## Validation scenarios

### 1. Primary nav — reach every section (FR-001, FR-003, SC-001)
- Visit several routes (`/`, `/about`, `/portfolio`, `/diary`, `/contact`).
- **Expect**: the header shows exactly five primary items, each linking to its section;
  every section is reachable in one click from any page; no item is visually emphasized
  above the others.

### 2. Active route, including nested (FR-002, SC-002)
- On `/portfolio`, confirm **Portfolio** is marked active (and carries `aria-current`).
- Open a post at `/diary/<slug>`; confirm **Diary** is still the (only) active item.
- On `/` confirm only **Home** is active.
- **Expect**: exactly one active item per page, correct on nested routes.

### 3. Wordmark (FR-013, US1-AC5)
- **Expect**: the header shows `siteConfig.name` as a wordmark that links to `/`, styled
  distinctly from the five nav items (not counted among them).

### 4. Toggle placement (FR-007)
- **Expect**: the Feature 000 theme toggle appears in the header (right-aligned) and
  still switches light/dark — this feature only positions it.

### 5. Footer secondary nav + name (FR-004, FR-011)
- **Expect**: every page ends in a footer showing `siteConfig.name` (linking `/`) and the
  secondary links **Now** (`/now`) and **Links** (`/links`); no short bio is shown.

### 6. Socials from SiteConfig (FR-005, FR-010, SC-003)
- **Expect**: footer social icons match exactly the profiles defined in
  `content/site.ts` (`socials`), in registry order (GitHub, LinkedIn, Instagram,
  Spotify, NetEase), and no others.
- Remove one social (e.g. `instagram`) from `content/site.ts` and rebuild → its icon
  disappears with no empty slot and no other edits; re-add it → it returns. (FR-006)

### 7. New-tab external links (FR-012)
- Activate a social icon.
- **Expect**: it opens the profile in a **new tab**; the markup uses
  `rel="noopener noreferrer"`; the accessible name says "(opens in new tab)".

### 8. No hardcoded URLs (FR-006, SC-007)
- Grep the chrome components for literal `http`/profile URLs.
- **Expect**: none — all identity/social values come from `siteConfig`; routes come from
  `lib/nav.ts`.

### 9. Responsive & mobile menu (FR-008, SC-004)
- Resize from ~360px to a wide desktop.
- **Expect**: below the threshold the primary nav collapses into the `<details>` menu and
  remains fully usable; above it, links show inline. No horizontal scroll or overlap at
  any width up to ≥1920px.
- With **JavaScript disabled**, open the `<details>` menu on mobile → all links still
  reachable (edge case).

### 10. Keyboard & landmarks (FR-009, SC-005)
- Using only the keyboard, tab through the header and footer: reach the wordmark, every
  nav item, the toggle, the mobile menu (open/close via keyboard, `Escape` closes with
  JS on), and every footer link — each with a visible focus state.
- Inspect landmarks: `<header>` with `<nav aria-label="Primary">`, `<footer>` with
  `<nav aria-label="Secondary">` and a labelled socials group.

### 11. Reduced motion (design standard)
- Enable `prefers-reduced-motion`.
- **Expect**: any menu open/close transition is suppressed; the menu still functions.

## Done when

All scenarios pass and the quality gate (lint + `tsc --noEmit` + `build`) is green.
