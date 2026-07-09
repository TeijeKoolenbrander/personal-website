# Implementation Plan: Content Model & Data Layer

**Branch**: `001-content-model-data-layer` | **Date**: 2026-07-09 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `specs/001-content-model-data-layer/spec.md`

## Summary

Define the typed content model and the data/MDX loading layer so that adding a
project, link, or diary post is a **data-only** change and never a layout change, and
establish `SiteConfig` as the single source of truth for identity and contact. Five
content types — `Project`, `DiaryPost`, `Link`, `Now`, `SiteConfig` — are defined once
as **Zod schemas** whose inferred TypeScript types are the authoritative shapes every
later feature imports. Structured data (projects, links, site config) lives in typed TS
modules; diary posts and Now live as MDX files. All entries are validated at build:
`tsc --noEmit` catches structural type errors, and Zod parsing (run by loaders and a
`content:check` gate) makes any missing/wrong/duplicate-slug entry **fail the build**
instead of rendering broken UI. Loaders expose ready-made queries (featured projects,
newest-first diary index, slug lookups) that resolve entirely at build time with no
server, database, or content API. No pages are rendered in this feature.

## Technical Context

**Language/Version**: TypeScript 5.x (strict mode), Node.js 20 LTS

**Primary Dependencies**: Next.js 15 (App Router, React 19) — already present from
Feature 000. New in this feature: `zod` (schema definition + build-time validation),
`gray-matter` (parse MDX frontmatter), `next-mdx-remote` (compile MDX body in RSC at
build, consumed by later rendering features), and `tsx` (dev-only, to run the TS
content-check script). No content framework (Contentlayer/Velite) — see Complexity
Tracking and `research.md`.

**Storage**: Files in the repository, resolved at build time. Structured data in
`content/*.ts`; prose in `content/diary/*.mdx` and `content/now.mdx`. No database, no
runtime store, no CMS. (Constitution II.)

**Testing**: Constitution Quality Gate (Principle VII) — ESLint + `tsc --noEmit`
(strict) + `next build` must all pass, plus a `content:check` script that eagerly
validates every collection (used as `prebuild` and in the gate). No automated test
suite is mandated; the malformed-entry acceptance check is exercised via `content:check`
and `tsc`.

**Target Platform**: Static build served by Vercel; all content compiled at build.

**Project Type**: Web application — the existing single Next.js project at the repo
root (Feature 000). This feature adds a `content/` tree and a `lib/content/` data layer;
it renders nothing.

**Performance Goals**: N/A at runtime (no rendered UI in this feature). Build-time
concern only: validation and queries over a small corpus (single-maintainer site,
low tens of entries) must add negligible build time.

**Constraints**: Content is data, not code (Constitution I) — no content string that
belongs to a schema may be hardcoded in a component. Malformed/duplicate-slug entries
MUST fail the build (FR-005, FR-006). Loaders MUST resolve at build with no server/DB
(FR-010). Schemas are the single authoritative definition later features import (FR-011).
Unknown-slug lookups return `undefined`, never throw (FR-009).

**Scale/Scope**: ~2+ projects, a handful of links, 1–3 starter diary posts, one Now
page, one site config (per `planning/CONTENT.md`). The model must scale to more entries
purely by adding data/files.

## Constitution Check

*GATE: evaluated before Phase 0 and re-evaluated after Phase 1 design. Constitution
v1.1.1.*

| Principle | Assessment | Status |
|-----------|-----------|--------|
| I. Content is Data, Not Code | This feature **is** the mechanism for Principle I: typed data files + MDX, one-entry/one-file additions, `SiteConfig` as the single source of truth for identity/contact reused by nav/footer/`/links`/`/contact`. | Pass (upholds) |
| II. Static-First Delivery | Loaders read repo files and resolve at build; no server runtime, database, content API route, or auth introduced. | Pass |
| III. Privacy by Default | No third-party scripts or trackers; MDX is compiled at build, not fetched at runtime; nothing phones home. | Pass |
| IV. Restrained Typographic Design | No UI is rendered in this feature; design tokens/components are untouched. | Pass (N/A) |
| V. Lean Scope, Guarded | Introduces none of the guarded non-goals (no accounts, comments, newsletter, RSS, analytics, etc.). Three small, focused dependencies — see Complexity Tracking. | Pass |
| VI. Type-Safe, Simple Stack | Zod schemas with inferred TS types = one typed source of truth; `strict` mode; boring, well-maintained deps; deliberately **no** unmaintained content framework (Contentlayer rejected). | Pass |
| VII. Clean-Build Quality Gate | Malformed/duplicate content fails `tsc` and/or `content:check`, which is wired into the build gate; lint + type-check + production build enforced. | Pass |
| Performance & Accessibility Standards | No rendered surface this feature; build-time validation only. Targets re-applied when consumers render (Features 003+). | Pass (N/A) |

**Initial gate: PASS** (no violations). **Post-Phase-1 re-check: PASS** — the design in
`data-model.md` / `contracts/` adds no server state, no runtime data fetch, and no new
tracking; it only defines schemas, typed data/MDX files, and build-time loader functions.

## Project Structure

### Documentation (this feature)

```text
specs/001-content-model-data-layer/
├── plan.md              # This file
├── research.md          # Phase 0 output (tooling decisions)
├── data-model.md        # Phase 1 output (5 schemas: fields, rules, relationships)
├── quickstart.md        # Phase 1 output (validation guide)
├── contracts/           # Phase 1 output
│   ├── data-access.md   # Loader/query functions later features import
│   └── authoring-format.md # How the owner authors each content type (frontmatter/data)
└── checklists/
    └── requirements.md  # From /speckit-specify
```

### Source Code (repository root)

```text
content/                 # Owner-editable content (the "data, not code" surface)
├── site.ts              # SiteConfig data (identity, socials, email) — single source of truth
├── projects.ts          # Project[] structured data
├── links.ts             # Link[] structured data
├── diary/               # One MDX file per diary post; filename = slug
│   └── *.mdx            # frontmatter (title, date, excerpt, tags, coverImage?) + body
└── now.mdx             # Now page: frontmatter (updated) + body

lib/content/             # The typed data layer consumed by later features
├── schemas.ts           # Zod schemas + inferred types: Project, DiaryPost, Link, Now, SiteConfig
├── site.ts              # `siteConfig` — validated export
├── projects.ts          # getAllProjects, getFeaturedProjects, getProjectBySlug
├── links.ts             # getAllLinks, getLinksByCategory
├── diary.ts             # getDiaryIndex (newest-first), getDiaryPostBySlug, getDiarySlugs
├── now.ts               # getNow
├── mdx.ts               # read-file + gray-matter + frontmatter-validate helper; body compile helper
└── index.ts             # Barrel re-export of types + query helpers (the public import surface)

scripts/
└── check-content.ts     # Eagerly validates every collection; asserts unique slugs (build gate)

Config (repo root, updated):
├── package.json         # + zod, gray-matter, next-mdx-remote, tsx(dev); scripts: content:check, prebuild
└── tsconfig.json        # ensure content/ + lib/ paths included (strict already on)
```

**Structure Decision**: Keep authoring content in a top-level `content/` tree (clean,
owner-facing, obviously "the data") and the typed access layer in `lib/content/`
(schemas + loaders + queries), re-exported through `lib/content/index.ts` as the single
import surface for later features. This cleanly separates *what the owner edits* from
*how the app reads it*, and keeps `content/` free of framework code so a content change
is never a code change (Principle I). Structured types (Project, Link, SiteConfig) are
plain TS modules validated on evaluation; prose types (DiaryPost, Now) are MDX files
loaded via `gray-matter` + Zod, with body compilation deferred to the rendering features.

## Complexity Tracking

No constitution violations. Three deliberate dependency choices worth recording
(all compliant, small, and well-maintained — see `research.md` for full rationale):

| Choice | Why | Simpler alternative rejected because |
|--------|-----|--------------------------------------|
| `zod` | Runtime validation that `tsc` cannot do: required-field/format checks on data, frontmatter validation, and duplicate-slug detection — the mechanism that makes malformed content **fail the build** (FR-005/006). Its inferred types double as the authoritative content types (FR-011), so schema and type never drift. | TS types alone validate `.ts` data structurally but cannot validate MDX frontmatter, URL/date formats, or cross-entry uniqueness at build. |
| `gray-matter` | The de-facto, tiny, dependency-light parser for MDX/Markdown frontmatter; lets diary/Now carry a structured metadata block alongside prose. | Hand-rolling frontmatter parsing is error-prone for edge cases (quoting, arrays, dates) with no upside. |
| `next-mdx-remote` (RSC) | Compiles an MDX **body** to React in a server component at build — decoupled from routing, so content lives in `content/` and query helpers work over the collection. Consumed by later rendering features; this feature only wires the loader seam. | `@next/mdx` couples MDX to the route/module system, offers no frontmatter typing/validation, and fights a `content/`-collection + query-helper design. Contentlayer/Velite add a whole build tool/framework and Contentlayer is effectively unmaintained — disproportionate for a tiny corpus. |
