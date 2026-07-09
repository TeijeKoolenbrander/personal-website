# Phase 1 Data Model: Global Navigation & Footer

**Feature**: `002-global-nav-footer` | **Date**: 2026-07-09

This feature has **no persistent data of its own**. It (a) consumes the `SiteConfig`
singleton from Feature 001 for identity + social URLs, and (b) defines small typed
configuration constants for the site's information architecture in `lib/nav.ts`.

## Consumed from Feature 001 (`lib/content`)

`siteConfig` — the single source of truth (see `specs/001-content-model-data-layer/data-model.md §5`).
Fields used here:

| Field | Type | Use in this feature |
|---|---|---|
| `name` | string | Header wordmark and footer name, both linking `/` (FR-011, FR-013) |
| `socials.github` | string? | Footer icon → GitHub, rendered only if present (FR-005/010) |
| `socials.linkedin` | string? | Footer icon → LinkedIn, if present |
| `socials.instagram` | string? | Footer icon → Instagram, if present |
| `socials.spotify` | string? | Footer icon → Spotify, if present |
| `socials.netease` | string? | Footer icon → NetEase, if present |

`shortBio` is intentionally **not** consumed (clarified: footer shows name only).

## Configuration entities (defined in `lib/nav.ts`)

### NavItem — a primary navigation destination

| Field | Type | Rules |
|---|---|---|
| `label` | string | Visible text (e.g. "Portfolio") |
| `href` | string | Absolute route (e.g. `/portfolio`) |

**`NAV_ITEMS`**: ordered list of exactly the five primary items — Home (`/`),
About (`/about`), Portfolio (`/portfolio`), Diary (`/diary`), Contact (`/contact`)
(FR-001). Rendered on equal footing (FR-003).

**Active rule** (applied by `site-nav.tsx`, not stored): Home active iff
`pathname === '/'`; other items active iff `pathname === href || pathname.startsWith(href + '/')`
→ marks Diary active on `/diary/[slug]` (FR-002). At most one item active.

### FooterLink — a secondary destination

| Field | Type | Rules |
|---|---|---|
| `label` | string | "Now" / "Links" |
| `href` | string | `/now` / `/links` |

**`FOOTER_LINKS`**: ordered list — Now (`/now`), Links (`/links`) (FR-004). Intentionally
excluded from the primary nav.

### SocialPlatform — registry entry mapping a `SiteConfig.socials` key to display

| Field | Type | Rules |
|---|---|---|
| `key` | `'github' \| 'linkedin' \| 'instagram' \| 'spotify' \| 'netease'` | Matches a `SiteConfig.socials` key |
| `label` | string | Accessible/display name (e.g. "GitHub") |
| `Icon` | component | Inline SVG glyph (from `social-icons.tsx`) |

**`SOCIAL_PLATFORMS`**: ordered registry giving the footer socials a stable, intentional
render order. The footer maps over this registry and emits an icon-link **only** when
`siteConfig.socials[key]` is defined (FR-010) — omitted platforms produce nothing (no
empty slot). Order comes from the registry, not object-key order.

## Derived at render (not stored)

- **Rendered social set** = `SOCIAL_PLATFORMS.filter(p => siteConfig.socials[p.key])`,
  each yielding `{ label, href: siteConfig.socials[p.key]!, Icon }`, linked in a new tab
  with `rel="noopener noreferrer"` (FR-012). Exactly matches the configured profiles,
  and no others (FR-005, SC-003).

## Validation → requirements traceability

| Rule | Requirement |
|---|---|
| Exactly five primary items, equal footing | FR-001, FR-003, SC-001, SC-006 |
| One active item incl. nested routes | FR-002, SC-002 |
| Now/Links in footer | FR-004 |
| Socials = present `SiteConfig` entries only, no others | FR-005, FR-010, SC-003 |
| No hardcoded identity/social URLs | FR-006, FR-011, SC-007 |
| New-tab social links with safe `rel` | FR-012 |
| Wordmark (name) links Home, distinct from items | FR-013, US1-AC5 |
