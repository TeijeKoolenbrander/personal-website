# Feature 002 — Global Navigation & Footer

**Project:** Personal Website — Teije Koolenbrander
**Sources:** SPEC §3 (Information architecture — global & footer nav)
**Constitution:** I (SiteConfig single source of truth), IV (restrained design),
plus accessibility standards
**Status:** Draft
**Depends on:** 000, 001

## Summary
The persistent chrome present on every page: a global primary nav and a footer with
secondary links and social icons, all driven by `SiteConfig`.

## In scope
- **Global nav** (persistent): Home · About · Portfolio · Diary · Contact.
- **Footer / secondary nav:** Now · Links · social icons.
- Social icons and the theme toggle placement (toggle component from Feature 000).
- Active-route indication; responsive behavior (compact/menu on mobile).
- Socials/links sourced from `SiteConfig` / `Link` data (no hardcoded URLs).

## Out of scope
- The destination pages themselves (Features 003–010).
- The theme toggle implementation (owned by Feature 000; only placed here).

## User stories
- As a visitor, I can reach any primary section from anywhere in one click.
- As a visitor on mobile, the nav collapses cleanly and is fully usable.
- As the owner, adding a social link in `SiteConfig` updates the footer automatically.

## Requirements
- Keyboard navigable; visible focus states; semantic `<nav>`/landmarks.
- No single section emphasized over others in the nav (equal footing — SPEC §1).
- Works at ~360px through wide desktop.

## Acceptance criteria
- [ ] All five primary items link correctly and mark the active route.
- [ ] Footer shows Now, Links, and social icons from `SiteConfig`.
- [ ] Full keyboard operability, including any mobile menu.

## Content location
- Socials shown in the footer + their URLs → `planning/CONTENT.md` §2, read from
  `SiteConfig`. Currently: GitHub, LinkedIn, Instagram, Spotify, NetEase.
