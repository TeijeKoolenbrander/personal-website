# Feature 011 — SEO, Sharing, Performance, Accessibility & Launch

**Project:** Personal Website — Teije Koolenbrander
**Sources:** SPEC §9 (Non-functional requirements), §8 (Hosting & deploy), §10 Phase 5
**Constitution:** Performance & Accessibility Standards (measured targets),
III (Privacy — no analytics), II (static)
**Status:** Draft
**Depends on:** 000–010 (cross-cutting; finalized last, before launch)

## Summary
The cross-cutting quality and launch feature: metadata & sharing, performance,
accessibility, and taking the site live on a custom domain. Per the constitution,
Lighthouse 90+ and WCAG AA are **measured targets**, not release-blocking gates,
but MUST be revisited and satisfied as far as practical before launch.

## In scope
- **SEO / sharing:** per-page titles + meta descriptions; Open Graph / Twitter cards
  (especially diary posts); `sitemap.xml`; canonical URLs.
- **Performance:** fast first load; Lighthouse 90+ target across the board; lazy-load
  images; any heavy third-party iframe embedded in diary content should be
  click-to-load / deferred and must not block first paint.
- **Accessibility pass (WCAG AA target):** semantic HTML, keyboard navigability,
  sufficient contrast (including the blue accent in both themes), alt text on images,
  `prefers-reduced-motion` respected.
- **Analytics:** none — nothing tracked (privacy by default).
- **Launch:** point the owned custom domain at Vercel; git-based deploys on push to
  `main`; verify current evergreen-browser support.

## Out of scope
- Any analytics/tracking integration (explicit non-goal, SPEC §9).
- RSS (explicit non-goal, SPEC §4.4).

## User stories
- As a link-sharer, pasting a diary post URL yields a rich preview card.
- As a search user, pages have proper titles/descriptions and a sitemap.
- As any visitor, the site loads fast and is fully keyboard-accessible.
- As the owner, the site is live on my own domain and redeploys on push to `main`.

## Requirements
- Every page has a unique title + meta description; canonical URL set.
- OG/Twitter card metadata present, prioritizing diary posts.
- `sitemap.xml` generated at build.
- No third-party scripts beyond embeds the visitor chooses to play; fonts from a
  system serif stack (no third-party CDN).
- Custom domain resolves to the Vercel deployment over HTTPS.

## Acceptance criteria
- [ ] Sharing a diary post URL shows a correct preview card.
- [ ] `sitemap.xml` and canonical URLs are present and correct.
- [ ] Lighthouse measured 90+ across categories (target; deviations noted, not blocking).
- [ ] Keyboard-only navigation works across the site; contrast checked in both themes.
- [ ] No analytics/tracking requests fire.
- [ ] Custom domain is live on Vercel with `main`-push deploys.

## Content location
- **Domain:** `teijekoolenbrander.com` (CONTENT.md §1) → set as `SiteConfig.url`,
  used for canonical URLs, sitemap, and OG tags; point its DNS at Vercel.
- **Favicon / logo mark:** none provided (CONTENT.md §8) — optional.
