# Feature 004 — About

**Project:** Personal Website — Teije Koolenbrander
**Sources:** SPEC §4.2 (About)
**Constitution:** IV (restrained, single readable column), I (content-driven)
**Status:** Draft
**Depends on:** 000, 001, 002

## Summary
A longer-form page telling the computer-engineering (and swimming) story in Teije's
own voice.

## In scope
- Longer-form bio (the developer / computer-engineer, and swimming, narrative).
- Optional portrait / photo.
- Short "what I'm about" — values or interests.
- Outbound links to Now, Links, and Contact.

## Out of scope
- A CV page (explicit non-goal, SPEC §1).
- Contact form (Contact is Feature 010; email + socials only).

## User stories
- As a curious visitor, I get a genuine sense of the person, not a résumé.
- As a visitor, I can move onward to Now, Links, or Contact.

## Requirements
- Single readable text column (SPEC §6 layout).
- Portrait (if used) has alt text and is lazy-loaded.

## Acceptance criteria
- [ ] Bio renders in a readable single column.
- [ ] Links to Now, Links, and Contact are present.
- [ ] Portrait, if present, has meaningful alt text.

## Content location
- Long bio + "what I'm about" → `planning/CONTENT.md` §3 (currently placeholder
  lorem ipsum — replace before launch).
- Short bio (Home/footer) → `planning/CONTENT.md` §1.
- Portrait → `planning/CONTENT.md` §3/§8 (marked TBD).
