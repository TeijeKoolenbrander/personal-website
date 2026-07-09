# Feature 009 — Links hub

**Project:** Personal Website — Teije Koolenbrander
**Sources:** SPEC §4.6 (Links hub), §7 (Link / SiteConfig)
**Constitution:** I (SiteConfig single source of truth)
**Status:** Draft
**Depends on:** 000, 001, 002

## Summary
A Linktree-style `/links` page collecting every profile in one canonical place —
the single URL Teije can drop in bios.

## In scope
- One page listing all profiles: GitHub, LinkedIn, Instagram, Spotify / NetEase
  (personal listening profiles), and email.
- Driven by `Link` data / `SiteConfig` (same source reused by nav, footer, Contact).
- Optional grouping by `Link.category`.

## Out of scope
- Any per-click analytics/tracking (explicit non-goal — no analytics, SPEC §9).

## User stories
- As the owner, I share one URL that leads to all my profiles.
- As a visitor, I pick the platform I already use and follow there.

## Requirements
- Links come from the single source of truth; no duplicated URL lists.
- All links open correctly; email is a `mailto:` to the public address.

## Acceptance criteria
- [ ] `/links` lists every configured profile plus email.
- [ ] Links match those used in nav/footer/Contact (shared source).

## Content location
- All profile URLs + email → `planning/CONTENT.md` §1–§2 (single source of truth,
  read from `SiteConfig`). Currently: GitHub, LinkedIn, Instagram, Spotify, NetEase,
  and email `teijekool@gmail.com`.
