# Contract: Header & Primary Navigation

Defines the header chrome this feature mounts into the Feature 000 shell's `<header>`
region, and the behavior later features can rely on.

## Header composition (`components/site-header.tsx`, server)

Left → right within the shell `<header>`:

| Element | Source | Behavior |
|---|---|---|
| Wordmark | `siteConfig.name` (Feature 001) | `next/link` to `/`; visually distinct from nav items; **not** counted among the equal-footing primary items (FR-013) |
| Primary nav | `<SiteNav/>` (see below) | The five primary links + mobile menu |
| Theme toggle | `components/theme-toggle.tsx` (Feature 000) | Rendered right-aligned; this feature only **places** it (not implemented here, FR-007) |

## Primary nav (`components/site-nav.tsx`, client)

| Aspect | Contract |
|---|---|
| Landmark | `<nav aria-label="Primary">` (distinct name; footer nav uses "Secondary") |
| Items | Exactly `NAV_ITEMS` — Home, About, Portfolio, Diary, Contact — in order, equal footing (FR-001, FR-003) |
| Links | `next/link`, same-tab client navigation |
| Active state | Computed from `usePathname()`; Home exact-match, others prefix-match `href + '/'` → one active item, incl. `/diary/[slug]` (FR-002). Active item marked with a non-size, non-layout cue (e.g. `aria-current="page"` + subtle style) so it does not visually dominate |
| Mobile menu | Native `<details>`/`<summary>` disclosure below a threshold width; links inline above it. `<summary>` has an accessible name ("Menu"), is keyboard operable, shows visible focus (FR-008, FR-009) |
| Enhancement | With JS: menu closes on route change and on `Escape`. Without JS: `<details>` still opens/closes and all links are reachable (edge case: scripting unavailable) |
| Motion | Any open/close transition is subtle and suppressed under `prefers-reduced-motion` |
| Responsiveness | No horizontal scroll or overlap from ~360px to wide desktop (FR-008, SC-004) |

## Guarantees to later features

- The header renders identically on every route; section pages need do nothing to appear
  in the nav.
- Adding a primary route is a one-line change to `NAV_ITEMS` in `lib/nav.ts` — no
  component edits (Principle I spirit).
- The wordmark, nav, and toggle are keyboard-reachable with visible focus and live under
  the shell's `<header>` landmark.

## Acceptance mapping

| Requirement | Where verified |
|---|---|
| FR-001, FR-003, SC-001, SC-006 | quickstart "Primary nav" |
| FR-002, SC-002 | quickstart "Active route" (incl. nested) |
| FR-007 | quickstart "Toggle placement" |
| FR-008, SC-004 | quickstart "Responsive / mobile menu" |
| FR-009, SC-005 | quickstart "Keyboard & landmarks" |
| FR-013, US1-AC5 | quickstart "Wordmark" |
