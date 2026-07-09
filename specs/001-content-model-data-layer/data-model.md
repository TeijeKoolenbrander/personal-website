# Phase 1 Data Model: Content Model & Data Layer

**Feature**: `001-content-model-data-layer` | **Date**: 2026-07-09

The five content types, each defined once as a Zod schema in `lib/content/schemas.ts`.
The inferred TypeScript type (`z.infer<...>`) is the authoritative shape every later
feature imports (FR-011). Field values shown are illustrative (from `planning/CONTENT.md`);
this feature ships the schemas + at least one valid sample per type, not final content.

**Shared conventions**

- **Slug**: `slug` regex `^[a-z0-9]+(?:-[a-z0-9]+)*$` (kebab-case, URL-safe).
- **URL**: validated with Zod `.url()`.
- **Non-empty text**: required strings use `.min(1)` (a present-but-empty field is a
  malformed entry and fails the build).
- **Optional fields**: modeled with `.optional()`; consumers treat absent as "not shown"
  (Edge case: optional-field omitted).

---

## 1. Project

A portfolio work item. Structured data (`content/projects.ts`), validated on load.

| Field | Type | Required | Rules |
|---|---|---|---|
| `title` | string | yes | non-empty |
| `slug` | string | yes | kebab-case; unique across all projects |
| `description` | string | yes | non-empty (short summary) |
| `role` | string | yes | non-empty |
| `year` | number | yes | integer, 2000–2100 |
| `tech` | string[] | yes | each non-empty; may be empty array `[]` |
| `links` | object | yes | `{ live?: url, repo?: url }` — both optional; object itself present |
| `image` | string | no | asset path/URL when present |
| `featured` | boolean | no | defaults to `false` when absent |

**Relationships**: `getFeaturedProjects()` returns the subset where `featured === true`.
Consumed later by Portfolio (006) and the Home featured preview (003).

**Validation / uniqueness**: duplicate `slug` across projects → throw on load (FR-006).

---

## 2. DiaryPost

A blog entry authored as one MDX file (`content/diary/<slug>.mdx`). Split into
frontmatter metadata (`DiaryPostMeta`) and the MDX body.

**Frontmatter (`DiaryPostMeta`)**

| Field | Type | Required | Rules |
|---|---|---|---|
| `title` | string | yes | non-empty |
| `date` | string | yes | `YYYY-MM-DD`, refined to a real calendar date |
| `excerpt` | string | yes | non-empty (one-line index summary) |
| `tags` | string[] | yes | each non-empty; may be `[]` |
| `coverImage` | string | no | asset path/URL when present |

**Derived / body**

| Field | Type | Source |
|---|---|---|
| `slug` | string | the file's basename (kebab-case validated); unique by filesystem |
| `body` | string | raw MDX source after frontmatter; compiled by consumers via the `compileMDX` seam |

**Type**: `DiaryPost = DiaryPostMeta & { slug: string; body: string }`.

**Relationships / ordering**: `getDiaryIndex()` returns `DiaryPostMeta & { slug }`
(no body) sorted **newest-first** by `date`, slug tiebreak (FR-008/SC-006).
`getDiaryPostBySlug(slug)` returns the full `DiaryPost` (incl. body) or `undefined`.

**Validation**: missing/malformed frontmatter → build fail (FR-005); duplicate filename
slug is impossible on one filesystem but is still asserted defensively.

---

## 3. Link

An outbound link for the `/links` hub, `/contact`, and footer. Structured data
(`content/links.ts`).

| Field | Type | Required | Rules |
|---|---|---|---|
| `label` | string | yes | non-empty |
| `url` | string | yes | valid URL |
| `category` | enum | yes | one of `'dev' | 'social' | 'listening'` |

**Notes**: Categories mirror `planning/CONTENT.md §2` groupings (dev = GitHub/LinkedIn,
social = Instagram, listening = Spotify/NetEase). `getLinksByCategory(cat)` filters by
`category`. Links that duplicate `SiteConfig.socials` are allowed (Links page may list
the same profiles); the canonical *identity* values still live in `SiteConfig` (FR-007).

---

## 4. Now

The single "what I'm doing now" statement (`content/now.mdx`). One file, no slug.

**Frontmatter**

| Field | Type | Required | Rules |
|---|---|---|---|
| `updated` | string | yes | `YYYY-MM-DD`, refined to a real date ("last updated" marker) |

**Body**

| Field | Type | Source |
|---|---|---|
| `body` | string | raw MDX source; compiled by the Now-consuming feature |

**Type**: `Now = { updated: string; body: string }`. `getNow()` returns it (throws on
invalid/missing frontmatter → build fail).

---

## 5. SiteConfig

The one definition of identity and contact (`content/site.ts`), the single source of
truth reused by nav, footer, `/links`, `/contact` (FR-007).

| Field | Type | Required | Rules |
|---|---|---|---|
| `name` | string | yes | non-empty |
| `tagline` | string | yes | non-empty (Home hero identity line) |
| `shortBio` | string | yes | non-empty (Home + footer) |
| `email` | string | yes | valid email |
| `socials` | object | yes | see below; each entry optional |

**`socials`** (all optional URLs; omit any not used):

| Key | Type | Rules |
|---|---|---|
| `github` | string? | valid URL |
| `linkedin` | string? | valid URL |
| `instagram` | string? | valid URL |
| `spotify` | string? | valid URL |
| `netease` | string? | valid URL |

**Cardinality**: exactly one `SiteConfig` (a validated singleton export `siteConfig`),
not a collection.

---

## Type export surface (FR-011)

`lib/content/schemas.ts` exports both schemas and inferred types; `lib/content/index.ts`
re-exports the types and all query helpers as the public import surface:

```
export type { Project, DiaryPost, DiaryPostMeta, Link, Now, SiteConfig }
export { siteConfig,
         getAllProjects, getFeaturedProjects, getProjectBySlug,
         getAllLinks, getLinksByCategory,
         getDiaryIndex, getDiaryPostBySlug, getDiarySlugs,
         getNow }
```

Later features import from this one place and MUST NOT redefine these shapes.

## Validation rules → requirements traceability

| Rule | Requirement |
|---|---|
| Required fields non-empty; wrong type rejected | FR-004, FR-005, SC-004 |
| Duplicate slug (project/diary) throws on load | FR-006 |
| Unknown-slug lookup returns `undefined` | FR-009, SC-006 |
| Featured filter returns exactly `featured === true` | FR-008, SC-006 |
| Diary index strictly newest-first | FR-008, SC-006 |
| Everything resolves at build, no server/DB | FR-010, SC-007 |
| Schemas are the one authoritative type source | FR-001, FR-011 |
| Identity defined once in `SiteConfig` | FR-007, SC-005 |
