# Feature 001 — Content Model & Data Layer

**Project:** Personal Website — Teije Koolenbrander
**Sources:** SPEC §7 (Content model), §8 (Content tooling)
**Constitution:** I (Content is data, not code), VI (Type-safe stack)
**Status:** Draft
**Depends on:** 000

## Summary
Define the typed content model and the data/MDX loading layer so that, thereafter,
adding a project/link/post is a data-only change and never a layout change.
Establish `SiteConfig` as the single source of truth for identity and contact.

## In scope
- Typed schemas:
  - `Project      { title, slug, description, role, year, tech[], links{live,repo}, image?, featured? }`
  - `DiaryPost    { title, slug, date, excerpt, tags[], body(MDX), coverImage? }`
  - `Link         { label, url, category }`
  - `Now          { updated, body(MDX) }`
  - `SiteConfig   { name, tagline, shortBio, socials{...}, email }`
- Projects and links stored as typed structured data (TS/JSON or frontmatter).
- Diary posts and Now authored as MDX files (one file per post).
- MDX pipeline (`@next/mdx` or a content lib such as Contentlayer / `next-mdx-remote`).
- Loader/query helpers: `featured` project filter, diary index sort (newest-first),
  slug lookups — all statically evaluated at build.
- `SiteConfig` consumed by nav, footer, `/links`, and `/contact` (single source of truth).

## Out of scope
- Rendering any of these on a page (that lives in Features 003–010).
- Actual content values (owner-provided; collected in `planning/CONTENT.md`).

## User stories
- As the owner, adding a project/link is adding one typed entry.
- As the owner, publishing a diary post is adding one MDX file, no redeploy friction.
- As a developer, types catch a malformed entry at build time.

## Requirements
- Schemas are the authoritative types imported by all consuming components.
- Invalid/missing required fields fail the build rather than rendering broken UI.
- No content string is hardcoded in a component if it belongs to a schema above.

## Acceptance criteria
- [ ] Each schema has a TypeScript type and at least one sample entry validating against it.
- [ ] A malformed entry fails `tsc`/build.
- [ ] `SiteConfig` values render identically wherever reused (proven by later features).

## Open questions / TODOs (from SPEC)
- **MDX tooling** — choose `@next/mdx` vs Contentlayer vs `next-mdx-remote`.
  `‹decide at build›` (SPEC §8)
- Content values for `SiteConfig` (name, tagline, shortBio, socials, email) are
  owner-provided — collected in `planning/CONTENT.md` (§1–§2).
