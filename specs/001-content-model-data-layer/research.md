# Phase 0 Research: Content Model & Data Layer

**Feature**: `001-content-model-data-layer` | **Date**: 2026-07-09

This resolves the one open decision the spec deferred to planning — the MDX/content
tooling (`@next/mdx` vs. Contentlayer vs. `next-mdx-remote`, SPEC §8 `‹decide at build›`)
— plus the supporting decisions needed to guarantee "malformed content fails the build."

---

## Decision 1 — Content tooling: hand-rolled data layer (Zod + gray-matter + next-mdx-remote), not a content framework

**Decision**: Do **not** adopt a content framework. Instead:

- **Structured data** (`Project`, `Link`, `SiteConfig`) → plain typed TypeScript modules
  under `content/`, each validated by a Zod schema at module evaluation.
- **Prose** (`DiaryPost`, `Now`) → MDX files under `content/`; frontmatter parsed with
  `gray-matter` and validated with Zod; the MDX **body** compiled with
  `next-mdx-remote/rsc` (`compileMDX`) in a server component at build — wired here,
  rendered by later features.
- **Types** come from `z.infer<typeof schema>`, so the schema is the single source of
  truth for both runtime validation and the compile-time type (FR-011).

**Rationale**:

- **Build-time failure is a hard requirement** (FR-005, FR-006). `tsc` validates the
  *shape* of `.ts` data files but cannot validate MDX frontmatter, URL/date/slug
  *formats*, or *cross-entry* rules like slug uniqueness. Zod covers exactly that gap and
  throws on violation; a loader/`content:check` run during the build turns that throw
  into a failed build. Types-only would silently pass malformed frontmatter.
- **Constitution VI (small, boring, typed stack)** favors a handful of tiny, well-known
  libraries over a framework. `zod` + `gray-matter` + `next-mdx-remote` are ~small,
  ubiquitous, and independently maintained; none introduces a server runtime (II) or a
  tracker (III).
- **Decoupling content from routing.** Keeping content in a `content/` collection with
  query helpers (featured filter, newest-first index, slug lookup — FR-008) is natural
  when we read files ourselves and compile bodies on demand. It keeps `content/` free of
  framework code, so a content change is never a code change (Principle I).
- **Longevity.** The corpus is tiny and single-maintained; the cheapest thing to maintain
  for years is a few explicit loader functions, not a content-build framework.

**Alternatives considered**:

- **Contentlayer** — great DX and type-safety, but the original project is effectively
  unmaintained (the community `contentlayer2` fork carries uncertain longevity). Adding a
  content-build framework whose upstream is stalled contradicts Constitution VI's
  "long-lived, maintainable" intent. Rejected.
- **Velite** — modern, actively maintained, Zod-based content layer; a legitimate choice
  and the closest "framework" contender. Rejected only because it adds a build tool and
  config for a corpus small enough that ~150 lines of explicit loaders are simpler,
  fully transparent, and framework-lock-in-free. (Reconsider if the content set grows
  large or needs image processing / search indexing.)
- **`@next/mdx`** — official and simple, but couples MDX to the route/module system,
  provides no frontmatter typing or validation, and does not give a queryable collection
  with helpers. It fights the data-layer design rather than serving it. Rejected as the
  primary mechanism (its remark/rehype ecosystem is still usable under `next-mdx-remote`).
- **`next-mdx-remote` for *everything* (including structured data)** — unnecessary;
  projects/links/config are better as typed TS data validated by Zod than as MDX.

---

## Decision 2 — Validation strategy: Zod schemas + eager loaders + a `content:check` build gate

**Decision**: Define all five schemas in `lib/content/schemas.ts`. Each loader
**eagerly** parses its collection through the schema on first evaluation (so importing
the loader validates the data). Add `scripts/check-content.ts` (run via `tsx`) that
imports every loader, forces evaluation of every collection, and asserts slug uniqueness;
wire it as `content:check` and as `prebuild` so `next build` fails on any invalid entry
even before any page consumes the content.

**Rationale**: Later rendering features will validate implicitly (their pages call the
loaders during `next build`), but *this* feature renders nothing, so a standalone gate is
what makes the malformed-entry acceptance criterion (SC-004) demonstrable now. Running it
as `prebuild` also protects every future build cheaply. `tsc --noEmit` remains the first
line for structural type errors in `.ts` data.

**Alternatives considered**: Relying only on later pages to trigger validation (rejected:
nothing exercises it in this feature); a custom JSON-schema validator (rejected: Zod
already gives us the types for free).

---

## Decision 3 — Slug source & uniqueness

**Decision**: For **diary** posts, the slug is the MDX **filename** (without extension),
constrained to a kebab-case pattern — one file per post, so the filesystem guarantees
one canonical id and later `generateStaticParams` maps cleanly. For **projects**, the
slug is an explicit `slug` field on the entry (kebab-case). On load, each collection with
slugs asserts uniqueness; a duplicate throws a clear error → build fails (FR-006).
Unknown-slug lookups return `undefined` (FR-009), never throw.

**Rationale**: Filename-as-slug is the least-surprising, least-typing convention for
file-per-post prose; explicit slugs suit hand-authored structured data. Kebab-case
(`/^[a-z0-9]+(?:-[a-z0-9]+)*$/`) keeps URLs clean and validated.

**Alternatives considered**: Deriving diary slug from the title (rejected: titles change,
slugs should be stable URLs); allowing duplicate slugs with "last wins" (rejected by
FR-006 — must surface the conflict).

---

## Decision 4 — Dates & newest-first ordering

**Decision**: Diary `date` is a `YYYY-MM-DD` string, validated by pattern **and** refined
to a real calendar date. The diary index sorts strictly by that date, **newest-first**
(FR-008 / SC-006), with a deterministic tiebreak by slug for equal dates.

**Rationale**: An ISO date string is human-friendly in frontmatter and sorts correctly;
refining to a real date rejects `2026-13-40`. A slug tiebreak makes ordering deterministic
for same-day posts.

**Alternatives considered**: Full timestamps (rejected: unnecessary precision for a
diary); trusting file mtime (rejected: not stable across clones/deploys).

---

## Decision 5 — MDX body handling in this feature (loader seam only)

**Decision**: This feature reads MDX files, validates frontmatter, and exposes the body
as **raw MDX source** plus a documented `compileMDX` seam (via `next-mdx-remote/rsc`).
Actual rendering (choosing components, remark/rehype plugins for code/images/embeds) is
owned by the Diary (007) and Now-consuming features. The loader guarantees a valid,
typed frontmatter object and a body string ready to compile.

**Rationale**: Rendering is explicitly out of scope for this feature (spec Assumptions).
Fixing the compile seam now (which library, where it runs) prevents later rework while
keeping this feature to the data layer.

**Alternatives considered**: Compiling bodies to React here (rejected: pulls rendering
concerns and component choices into the data layer prematurely).

---

## Resolved unknowns summary

| Unknown (from spec/brief) | Resolution |
|---|---|
| MDX tooling (`@next/mdx` vs Contentlayer vs `next-mdx-remote`) | Hand-rolled: `next-mdx-remote/rsc` for bodies, `gray-matter` for frontmatter, `zod` for validation. No content framework. |
| How malformed content fails the build | Zod parsing in eager loaders + `content:check` (`prebuild`) + `tsc --noEmit`. |
| Slug source & duplicate handling | Diary = filename; Project = explicit field; uniqueness asserted on load (duplicate → build fail). |
| Newest-first ordering | `YYYY-MM-DD` string, validated + refined; sort desc, slug tiebreak. |
| MDX body rendering | Deferred to rendering features; loader exposes validated frontmatter + raw body + documented compile seam. |

**All NEEDS CLARIFICATION resolved.** No blocking unknowns remain for Phase 1.
