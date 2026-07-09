# Contract: Data-Access API

**Feature**: `001-content-model-data-layer`

The internal interface this feature exposes to later features. All functions resolve at
**build time** (no server/DB/fetch). Types are those defined in `data-model.md`. Import
surface: `lib/content/index.ts`. Lookups by unknown slug return `undefined` (never throw);
malformed/duplicate data throws at load (build fails).

## Identity

| Symbol | Signature | Behavior |
|---|---|---|
| `siteConfig` | `SiteConfig` | Validated singleton. Single source of truth for name, tagline, shortBio, email, socials (FR-007). |

## Projects

| Function | Signature | Behavior |
|---|---|---|
| `getAllProjects` | `() => Project[]` | All projects, validated. Order = authoring order in `content/projects.ts`. |
| `getFeaturedProjects` | `() => Project[]` | Exactly the projects with `featured === true` (FR-008, SC-006). |
| `getProjectBySlug` | `(slug: string) => Project \| undefined` | Match by `slug`; `undefined` if none (FR-009). |

## Links

| Function | Signature | Behavior |
|---|---|---|
| `getAllLinks` | `() => Link[]` | All links, validated. |
| `getLinksByCategory` | `(category: 'dev' \| 'social' \| 'listening') => Link[]` | Links in that category. |

## Diary

| Function | Signature | Behavior |
|---|---|---|
| `getDiaryIndex` | `() => (DiaryPostMeta & { slug: string })[]` | All posts **newest-first** by `date` (slug tiebreak). No body (FR-008, SC-006). |
| `getDiaryPostBySlug` | `(slug: string) => DiaryPost \| undefined` | Full post incl. raw MDX `body`; `undefined` if none (FR-009). |
| `getDiarySlugs` | `() => string[]` | All diary slugs (for later `generateStaticParams`). |

## Now

| Function | Signature | Behavior |
|---|---|---|
| `getNow` | `() => Now` | The Now page: `{ updated, body }`. Throws at build if frontmatter invalid/missing. |

## MDX compile seam (consumed by rendering features)

| Symbol | Signature | Behavior |
|---|---|---|
| `compileMdx` (in `lib/content/mdx.ts`) | `(source: string) => Promise<ReactElement>` | Thin wrapper over `next-mdx-remote/rsc` `compileMDX`, run in a Server Component at build. This feature exposes the seam; rendering features choose components/plugins. |

## Contract guarantees (for consumers)

1. Every returned entry has already passed schema validation — consumers may treat all
   required fields as present and correctly typed.
2. Slug lookups are total: a miss is `undefined`, not an exception (enables clean
   `notFound()` handling later).
3. `getDiaryIndex()` ordering is stable and strictly newest-first.
4. No function performs network or filesystem access at request time — all data is fixed
   at build (FR-010, SC-007).
5. These signatures are the authoritative shapes; consumers MUST import them rather than
   re-declaring (FR-011).
