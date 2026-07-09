# Feature 006 — Portfolio

**Project:** Personal Website — Teije Koolenbrander
**Sources:** SPEC §4.3 (Portfolio), §7 (Project schema)
**Constitution:** I (data-driven), II (static, `generateStaticParams`), VI (typed)
**Status:** Draft
**Depends on:** 000, 001

## Summary
Present professional / dev work credibly enough to land opportunities: a grid or
list of projects, each with the facts an employer/client needs.

## In scope
- Grid or list of projects; each project shows:
  - Title, short description, role, year.
  - Tech/tools used (tags).
  - Links: live site, repo (GitHub), and/or case-study detail.
  - Optional thumbnail/screenshot.
- A **featured** subset surfaced on Home (via `Project.featured`; consumed by Feature 003).
- Optional per-project detail / case-study pages (`Project.slug`), statically
  generated via `generateStaticParams`.
- Data-driven via the `Project` schema.

## Out of scope
- A CV page (explicit non-goal, SPEC §1).
- Any backend/auth for project data.

## User stories
- As an employer, I can quickly judge the work: what it is, the role, the stack, links.
- As a visitor, I can open a live site or repo directly.
- As the owner, adding a project is a single typed entry.

## Requirements
- Each project renders role, year, and tech tags.
- Links open correctly (live/repo/case-study) when present; absent links are omitted.
- Thumbnails have alt text and are lazy-loaded.
- Detail pages (if used) are statically generated per slug.

## Acceptance criteria
- [ ] Projects render in a grid/list with title, description, role, year, tech tags.
- [ ] Featured projects are flagged and available to Home.
- [ ] Live/repo/case-study links work; missing ones don't render empty slots.

## Content location
- Projects → `planning/CONTENT.md` §4. Currently: **Live Chess Analysis** and
  **CS-UY 6613 — Artificial Intelligence** (both 2026, repo links given). Role,
  tech tags, and "feature on Home?" still marked TODO there.
