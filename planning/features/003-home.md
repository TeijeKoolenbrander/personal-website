# Feature 003 — Home

**Project:** Personal Website — Teije Koolenbrander
**Sources:** SPEC §4.1 (Home), §1 (Success looks like)
**Constitution:** I (data-driven previews), IV (typographic, restrained)
**Status:** Draft
**Depends on:** 000, 001, 002 (and pulls previews from 006 Portfolio, 007 Diary)

## Summary
The landing page. Within ~10 seconds a stranger should understand Teije is a
developer / computer engineer and be able to reach his work, writing, and contact
in one click.

## In scope
- **Hero:** name, a one-line identity statement (tagline), and a subtle way in.
- **Compact previews** of each area:
  - a featured project (`Project.featured`),
  - most recent diary post (from `DiaryPost` data),
  - quick links.
- Clear, prominent entry point to Portfolio.
- Typographic and restrained — this page sets the tone.

## Out of scope
- Full listings (those live on the Portfolio/Diary pages).
- Any content authoring (owner-provided tagline/short bio).

## User stories
- As a first-time visitor, I immediately grasp who this is and what they build.
- As an employer, I can jump straight to Portfolio from the hero.
- As a visitor, I can open the latest diary post from the hero.

## Requirements
- Previews are derived from the same data as their source sections (no duplication).
- Degrades gracefully if a section has no entries yet (e.g. no posts → hide block).
- No section visually dominates; work/writing on equal footing.

## Acceptance criteria
- [ ] Hero shows name + tagline + a clear way in.
- [ ] Featured project and most recent post render from data.
- [ ] A one-click path to Portfolio is present above the fold on desktop.

## Content location
- Tagline and short bio → `planning/CONTENT.md` §1 (tagline is
  "Computer Engineer & Ex-Swimmer").
- Preview blocks derive from `Project` (featured) and `DiaryPost` data.
