# Feature 007 — Diary (public blog)

**Project:** Personal Website — Teije Koolenbrander
**Sources:** SPEC §4.4 (Diary), §7 (DiaryPost schema), §8 (MDX, SSG)
**Constitution:** I (one file per post), II (static, `generateStaticParams`)
**Status:** Draft
**Depends on:** 000, 001

## Summary
A public "diary" blog Teije can grow over time: a chronological index and rich
individual post pages, authored in Markdown/MDX — one file per post.

## In scope
- **Index** (`/diary`): chronological list of posts — title, date, excerpt;
  reading time optional.
- **Post page** (`/diary/[slug]`): rich content — headings, images, code, embeds.
- Authored in MDX, one file per post; statically generated via `generateStaticParams`.
- Tags / categories optional.

## Out of scope (v1, explicit non-goals — SPEC §1, §4.4)
- **RSS** — no.
- **Comments / guestbook** — no.
- Newsletter — no.

## User stories
- As the owner, I publish a post by adding one MDX file — no redeploy friction.
- As a reader, I browse posts newest-first and open one to read full content.
- As a reader, code blocks, images, and embeds render properly in a post.

## Requirements
- Index sorted by `date`, newest first, with excerpts.
- Each post statically generated from its MDX file at build.
- Rich MDX (headings/images/code/embeds) renders and is styled per the design system.
- At least the launch posts exist so the section isn't empty.

## Acceptance criteria
- [ ] `/diary` lists posts with title, date, excerpt (reading time optional).
- [ ] `/diary/[slug]` renders full MDX content correctly.
- [ ] Adding a new MDX file produces a new post with no layout changes.
- [ ] No RSS feed and no comments are present.

## Content location
- Starter post(s) → `planning/CONTENT.md` §5 (currently one placeholder lorem-ipsum
  post — replace or delete before launch).

## Build decisions (resolved at build — not content)
- **MDX tooling** decision inherited from Feature 001 (`‹decide at build›`).
