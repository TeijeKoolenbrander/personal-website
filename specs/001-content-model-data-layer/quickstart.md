# Quickstart & Validation Guide: Content Model & Data Layer

**Feature**: `001-content-model-data-layer` | **Date**: 2026-07-09

How to validate this feature end-to-end. Detailed shapes live in `data-model.md`;
function signatures in `contracts/data-access.md`; authoring rules in
`contracts/authoring-format.md`. This guide is run-instructions + expected outcomes only.

## Prerequisites

- Feature 000 scaffold present (Next.js 15 App Router project at repo root).
- Dependencies installed: `zod`, `gray-matter`, `next-mdx-remote`, and dev `tsx`.
- At least one valid sample per content type present in `content/` (SC-003):
  `content/site.ts`, `content/projects.ts`, `content/links.ts`,
  `content/diary/<slug>.mdx`, `content/now.mdx`.

## Setup commands

```bash
# from repo root
pnpm add zod gray-matter next-mdx-remote
pnpm add -D tsx
```

`package.json` scripts (added by this feature):

```jsonc
{
  "scripts": {
    "content:check": "tsx scripts/check-content.ts",  // eager-validate all collections + slug uniqueness
    "prebuild": "pnpm content:check"                    // make `next build` fail on invalid content
  }
}
```

## Validation scenarios

Each maps to acceptance scenarios / success criteria in `spec.md`.

### 1. Every type has a valid sample and the build passes (US1, SC-003)

```bash
pnpm content:check      # validates site, projects, links, diary, now
pnpm tsc --noEmit       # structural type check of TS data
pnpm build              # runs prebuild (content:check) then next build
```

**Expected**: all three succeed; no errors. Confirms the model exists and accepts one
well-formed entry per type.

### 2. Malformed entry fails the build (US2, SC-004)

Introduce a defect, then re-run the gate:

- Remove a required field (e.g. delete `role` from a project), **or**
- Wrong type (e.g. `year: "2026"`), **or**
- Break a diary file's frontmatter (delete `date`).

```bash
pnpm content:check      # OR: pnpm build
```

**Expected**: **non-zero exit**; the error names the offending entry/field. Revert the
defect → the gate passes again. (Wrong-type-in-`.ts` cases also fail `pnpm tsc --noEmit`.)

### 3. Duplicate slug is rejected (Edge case, FR-006)

Give two projects the same `slug` (or create two diary files with the same basename).

```bash
pnpm content:check
```

**Expected**: build-time error reporting the duplicated slug; not silently deduped.

### 4. Queries return the right subset / order (US3, SC-006)

Run the loaders (via `content:check` assertions or a scratch `tsx` snippet):

- `getFeaturedProjects()` → exactly the entries with `featured: true`.
- `getDiaryIndex()` → posts strictly **newest-first** by `date`.
- `getProjectBySlug('<known>')` → that project; `getProjectBySlug('nope')` → `undefined`.
- `getDiaryPostBySlug('nope')` → `undefined` (no throw).

**Expected**: subset, ordering, and not-found behavior as above.

### 5. Empty collection is clean (Edge case)

Temporarily remove all diary files.

```bash
pnpm content:check
```

**Expected**: `getDiaryIndex()` returns `[]`; no error. Restore the files afterward.

### 6. Single source of truth (US3, SC-005 — provable now, fully demonstrated later)

Change `siteConfig.email` in `content/site.ts`.

**Expected**: every reader of `siteConfig.email` sees the new value with no other edit.
Full cross-page proof arrives once nav/footer/`/links`/`/contact` consume it (later
features); here, confirm there is exactly one definition and no hardcoded duplicate.

## Definition of done (this feature)

- [ ] `content:check`, `tsc --noEmit`, and `next build` all pass with valid samples.
- [ ] A deliberately malformed entry fails the build with a field-level message.
- [ ] A duplicate slug fails the build.
- [ ] Featured filter, newest-first diary index, and slug lookups behave per contract;
      unknown slug → `undefined`.
- [ ] All five types importable from `lib/content/index.ts`; no content string that
      belongs to a schema is hardcoded in a component.
