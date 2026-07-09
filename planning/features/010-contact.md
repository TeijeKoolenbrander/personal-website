# Feature 010 — Contact

**Project:** Personal Website — Teije Koolenbrander
**Sources:** SPEC §4.7 (Contact)
**Constitution:** II (no backend), III (privacy — no form/backend), I (SiteConfig)
**Status:** Draft
**Depends on:** 000, 001

## Summary
A simple contact page: email plus social/platform links. No form, no backend.

## In scope
- **Method:** email + social links only (no form, no backend).
- Public contact email as a `mailto:` link.
- Dev / professional: GitHub, LinkedIn.
- Personal profiles: Instagram, and Spotify / NetEase (listening profiles).
- All sourced from `SiteConfig` (shared with nav/footer/Links).

## Out of scope
- Contact form and any server/email backend (explicit method decision, SPEC §4.8).

## User stories
- As an employer/client, I can email the right address in one click.
- As a visitor, I can reach my profiles and socials from here.

## Requirements
- Email is the dedicated public address — **NOT** `teije.koolenbrander@hirvo.net`.
- Links reuse the single source of truth; no divergence from `/links`.

## Acceptance criteria
- [ ] Page shows a working `mailto:` to the public address.
- [ ] Dev, personal, and social links present and correct.
- [ ] No form or backend exists.

## Content location
- Public email + all profile/social URLs → `planning/CONTENT.md` §1–§2
  (email `teijekool@gmail.com`; GitHub, LinkedIn, Instagram, Spotify, NetEase). The
  Contact page, `/links`, and the footer all read from `SiteConfig`.
