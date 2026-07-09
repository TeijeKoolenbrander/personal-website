---
description: "Task list for Content Model & Data Layer"
---

# Tasks: Content Model & Data Layer

**Input**: Design documents from `specs/001-content-model-data-layer/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: No automated test suite is requested (Constitution VII — tests optional). The
build-time validation guarantees (US2) are exercised via the `content:check` gate,
`tsc --noEmit`, `next build`, and the scenarios in `quickstart.md` — not a test framework.

**Organization**: Tasks are grouped by user story so each story is independently
implementable and testable.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: US1 / US2 / US3 (Setup, Foundational, Polish carry no story label)
- Paths are repo-root-relative; the app is the single Next.js project from Feature 000.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Dependencies and directory scaffolding for the content layer.

- [x] T001 Install runtime deps `zod`, `gray-matter`, `next-mdx-remote` and dev dep `tsx` (update `package.json` / lockfile)
- [x] T002 [P] Create directory structure: `content/`, `content/diary/`, `lib/content/`, `scripts/`
- [x] T003 [P] Confirm `tsconfig.json` is `strict` and its `include` covers `content/**` and `lib/**`

**Checkpoint**: Deps installed and folders exist — foundation work can begin.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: The schema layer and MDX helper every user story imports. Nothing in US1–US3 can proceed until these exist.

**⚠️ CRITICAL**: No user story work can begin until this phase is complete.

- [x] T004 Define all five Zod schemas and their inferred types in `lib/content/schemas.ts` — `Project`, `DiaryPostMeta`/`DiaryPost`, `Link`, `Now`, `SiteConfig` — with slug (kebab-case), `.url()`, `.email()`, and `YYYY-MM-DD` real-date rules per `data-model.md` (FR-001, FR-011)
- [x] T005 Implement `lib/content/mdx.ts`: read a file, parse frontmatter with `gray-matter`, validate it against a passed Zod schema, and expose the `compileMdx(source)` seam over `next-mdx-remote/rsc` (consumed by diary/now loaders and later rendering features) — per `research.md` Decisions 1 & 5

**Checkpoint**: Schemas and MDX helper ready — user stories can now proceed.

---

## Phase 3: User Story 1 - Adding content is a one-entry, one-file change (Priority: P1) 🎯 MVP

**Goal**: The five content collections exist and are enumerable by consumers; adding a project/link is one typed entry and publishing a diary post is one MDX file — no layout/component change.

**Independent Test**: Add one project entry, one link entry, one diary `.mdx` file; confirm `getAllProjects()`, `getAllLinks()`, and `getDiaryIndex()`/`getDiarySlugs()` include them and `getNow()` returns the Now content — with no edit to any layout/component file.

- [x] T006 [P] [US1] Create `content/projects.ts` with ≥1 valid sample `Project` per `contracts/authoring-format.md`
- [x] T007 [P] [US1] Create `content/links.ts` with ≥1 valid sample `Link`
- [x] T008 [P] [US1] Create a sample diary post `content/diary/<slug>.mdx` (frontmatter + MDX body)
- [x] T009 [P] [US1] Create `content/now.mdx` (frontmatter `updated` + MDX body)
- [x] T010 [US1] Implement `lib/content/projects.ts` → `getAllProjects()` (schema-parsed, authoring order) — depends on T004, T006
- [x] T011 [US1] Implement `lib/content/links.ts` → `getAllLinks()` (schema-parsed) — depends on T004, T007
- [x] T012 [US1] Implement `lib/content/diary.ts` → `getDiaryIndex()` (newest-first by `date`, slug tiebreak) and `getDiarySlugs()` — depends on T004, T005, T008
- [x] T013 [US1] Implement `lib/content/now.ts` → `getNow()` — depends on T004, T005, T009

**Checkpoint**: Content is data/file-driven and enumerable — MVP is functional and testable independently.

---

## Phase 4: User Story 2 - Malformed content is caught before it ships (Priority: P2)

**Goal**: Any entry missing a required field, of the wrong type, malformed, or with a duplicate slug fails the build with a clear message — it never reaches a live page.

**Independent Test**: Introduce a malformed entry (missing required field / wrong type) and a duplicate slug; confirm `pnpm content:check` (and `next build`) fail with a field/entry-level message; revert and confirm they pass.

- [x] T014 [US2] Ensure every loader eagerly Zod-parses its collection on evaluation and surfaces clear field-level errors — `lib/content/projects.ts`, `links.ts`, `diary.ts`, `now.ts` (FR-005) — depends on T010–T013
- [x] T015 [US2] Add slug-uniqueness assertions (duplicate → throw) in `lib/content/projects.ts` and `lib/content/diary.ts` (FR-006)
- [x] T016 [US2] Create `scripts/check-content.ts` that imports every loader, forces evaluation of all collections, and asserts slug uniqueness (build gate)
- [x] T017 [US2] Wire `package.json` scripts: `"content:check": "tsx scripts/check-content.ts"` and `"prebuild": "pnpm content:check"` so `next build` fails on invalid content
- [x] T018 [US2] Verify build-fail behavior per `quickstart.md` scenarios 2 (malformed) and 3 (duplicate slug); confirm the green state is restored afterward

**Checkpoint**: US1 still works AND invalid/duplicate content now fails the build.

---

## Phase 5: User Story 3 - One source of truth for identity, and ready-made queries (Priority: P3)

**Goal**: Identity/contact defined exactly once in `SiteConfig` and reused everywhere; plus the ready-made queries — featured projects, newest-first diary index (from US1), and slug lookups that return `undefined` on a miss — behind one import surface.

**Independent Test**: Change `siteConfig.email` once and confirm there is a single definition (no hardcoded duplicate); call `getFeaturedProjects()` (exactly the featured), confirm `getDiaryIndex()` is newest-first, and confirm `getProjectBySlug('nope')`/`getDiaryPostBySlug('nope')` return `undefined`.

- [x] T019 [P] [US3] Create `content/site.ts` with a valid sample `SiteConfig` (name, tagline, shortBio, email, socials) per `contracts/authoring-format.md` (FR-007)
- [x] T020 [US3] Implement `lib/content/site.ts` → validated `siteConfig` singleton (single source of truth) — depends on T004, T019
- [x] T021 [US3] Add `getFeaturedProjects()` (exactly `featured === true`) and `getProjectBySlug()` (`undefined` on miss) to `lib/content/projects.ts` (FR-008, FR-009) — depends on T010
- [x] T022 [US3] Add `getDiaryPostBySlug()` (validated frontmatter + raw MDX body; `undefined` on miss) to `lib/content/diary.ts` (FR-009) — depends on T012
- [x] T023 [US3] Add `getLinksByCategory(category)` to `lib/content/links.ts` (FR-008) — depends on T011
- [x] T024 [US3] Create `lib/content/index.ts` barrel re-exporting all five types plus every query helper — the single import surface later features consume (FR-011) — depends on T020–T023
- [x] T025 [US3] Verify query behavior per `quickstart.md` scenario 4 (featured subset, newest-first ordering, unknown-slug → `undefined`)

**Checkpoint**: All three stories independently functional; the content layer is complete and consumable.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Confirm success criteria across stories.

- [x] T026 [P] Confirm SC-003: each of the five types has ≥1 valid sample; run `pnpm content:check`, `pnpm tsc --noEmit`, and `pnpm build` — all green (`quickstart.md` scenario 1)
- [x] T027 [P] Confirm empty-collection cleanliness (`quickstart.md` scenario 5) and SC-002 spot check — no content string belonging to a schema is hardcoded in a component
- [x] T028 Run the full `quickstart.md` validation guide end-to-end and confirm the feature Definition of Done

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies — start immediately.
- **Foundational (Phase 2)**: Depends on Setup — **BLOCKS all user stories** (schemas + MDX helper).
- **User Stories (Phase 3–5)**: All depend on Foundational. Recommended order P1 → P2 → P3.
- **Polish (Phase 6)**: Depends on all targeted stories being complete.

### User Story Dependencies

- **US1 (P1)**: After Foundational. No dependency on other stories. MVP.
- **US2 (P2)**: After Foundational; its verification builds on US1's loaders (T014 depends on T010–T013). Independently testable via `content:check`.
- **US3 (P3)**: After Foundational; extends US1's loader modules (T021→T010, T022→T012, T023→T011). Independently testable.

### Cross-story file note (sequential, not parallel)

`lib/content/projects.ts`, `links.ts`, and `diary.ts` are first created in US1 and later
extended in US3. These extensions are **not** `[P]` with their US1 counterparts — do US1
before US3 (the recommended priority order already ensures this).

### Within Each User Story

- Content sample files (`[P]`) before the loader that reads them.
- Loaders before the queries/validation that build on them.

---

## Parallel Opportunities

- **Setup**: T002 and T003 (`[P]`) run together after T001.
- **US1**: all four sample-content files run together — T006, T007, T008, T009 (`[P]`). Their loaders (T010–T013) each depend only on their own sample + schemas, so they too can run in parallel once T004/T005 are done.
- **US3**: T019 (`[P]`) can start anytime after Foundational; the loader extensions T021/T022/T023 touch different files and can run in parallel with each other.
- **Polish**: T026 and T027 (`[P]`) run together.

### Parallel Example: User Story 1

```bash
# All sample content in parallel:
Task: "Create content/projects.ts sample (T006)"
Task: "Create content/links.ts sample (T007)"
Task: "Create content/diary/<slug>.mdx sample (T008)"
Task: "Create content/now.mdx (T009)"

# Then all loaders in parallel (schemas + helper ready):
Task: "getAllProjects in lib/content/projects.ts (T010)"
Task: "getAllLinks in lib/content/links.ts (T011)"
Task: "getDiaryIndex/getDiarySlugs in lib/content/diary.ts (T012)"
Task: "getNow in lib/content/now.ts (T013)"
```

---

## Implementation Strategy

### MVP First (User Story 1 only)

1. Phase 1 Setup → 2. Phase 2 Foundational → 3. Phase 3 US1.
4. **STOP and VALIDATE**: add an entry/file and confirm it appears via the loaders with no component edits.

### Incremental Delivery

1. Setup + Foundational → schemas and MDX seam ready.
2. US1 → content is data/file-driven and enumerable (MVP).
3. US2 → malformed/duplicate content fails the build.
4. US3 → single-source identity + ready-made queries behind one import surface.
5. Polish → confirm success criteria via quickstart.

---

## Notes

- `[P]` = different files, no incomplete dependency.
- `[Story]` label maps each task to a spec user story for traceability.
- No test framework is introduced; validation is the build gate + `quickstart.md`.
- Commit after each task or logical group; stop at any checkpoint to validate a story.
- Keep `content/` free of framework code — a content change must never require a code change (Constitution I).
