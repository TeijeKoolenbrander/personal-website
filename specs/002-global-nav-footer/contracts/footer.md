# Contract: Footer

Defines the footer chrome this feature mounts into the Feature 000 shell's `<footer>`
region (which Feature 000 left as a placeholder).

## Footer composition (`components/site-footer.tsx`, server)

| Element | Source | Behavior |
|---|---|---|
| Name | `siteConfig.name` (Feature 001) | `next/link` to `/`; **no** short bio (clarified) (FR-011) |
| Secondary nav | `FOOTER_LINKS` (`lib/nav.ts`) | `<nav aria-label="Secondary">` with Now (`/now`) and Links (`/links`), `next/link`, same-tab (FR-004) |
| Social icons | `SOCIAL_PLATFORMS` × `siteConfig.socials` | See derivation below |

The footer is a **server component** — no interactivity, fully static at build.

## Social-icon derivation

- Iterate `SOCIAL_PLATFORMS` (stable order: github, linkedin, instagram, spotify,
  netease). For each platform whose `siteConfig.socials[key]` is **defined**, render an
  icon-link; skip platforms with no URL — no empty slot, placeholder, or broken icon
  (FR-005, FR-010).
- The set shown equals exactly the profiles defined in `SiteConfig`, and no others
  (SC-003). Adding/removing a social in `content/site.ts` changes the footer with no
  component edit (FR-006).
- Each icon-link:
  - `href = siteConfig.socials[key]`
  - `target="_blank" rel="noopener noreferrer"` — opens in a new tab (FR-012)
  - Accessible name: "`{label}` (opens in new tab)"; the inline SVG is `aria-hidden`
  - Icon inherits color via `currentColor` (theme-aware, Feature 000 tokens)
- If `SiteConfig` defines **no** socials at all, the socials group is omitted and the
  footer still renders name + secondary nav (edge case).

## Guarantees to later features

- The footer renders identically on every route.
- All footer identity/URLs come from `SiteConfig` / `lib/nav.ts` — zero hardcoded URLs
  in the component (FR-006, SC-007).

## Acceptance mapping

| Requirement | Where verified |
|---|---|
| FR-004 | quickstart "Footer secondary nav" |
| FR-005, FR-010, SC-003 | quickstart "Socials from SiteConfig" (+ add/remove) |
| FR-006, SC-007 | quickstart "No hardcoded URLs" |
| FR-011 | quickstart "Footer name (no bio)" |
| FR-012 | quickstart "New-tab links" |
