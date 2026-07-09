# Tasks: Foundation & Design System

**Feature**: `000-foundation-design-system` | **Input**: design docs in
`specs/000-foundation-design-system/`

**Stack**: Next.js 15 (App Router, React 19) · Tailwind CSS v4 · TypeScript (strict) ·
`next-themes` · deploy on Vercel. All paths are repo-root relative.

**Tests**: No automated test suite is generated — Constitution Principle VII mandates
only lint + type-check + build, and the spec did not request TDD. Verification is the
quality gate (T028) plus the `quickstart.md` scenarios. One optional toggle test is
noted in Polish.

**Conventions**: `[P]` = can run in parallel (different files, no incomplete deps).
`[US1/2/3]` = the user story a task serves. Setup/Foundational/Polish carry no story
label.

---

## Phase 1: Setup (project initialization)

- [x] T001 Initialize a git repository at the repo root and add a Node/Next `.gitignore` (the working dir is not yet a git repo)
- [x] T002 Scaffold a Next.js 15 App-Router app (React 19, TypeScript, Tailwind v4, ESLint) at the repo root — package.json, next.config.ts, postcss.config.mjs, app/
- [x] T003 [P] Enable strict mode in tsconfig.json (`"strict": true`, no implicit any)
- [x] T004 [P] Configure ESLint in eslint.config.mjs (`next/core-web-vitals` + TypeScript rules)
- [x] T005 Install `next-themes` (add to package.json dependencies)
- [x] T006 Remove create-next-app boilerplate (default markup, styles, sample assets) from app/page.tsx, app/globals.css, and public/
- [x] T007 [P] Confirm npm scripts in package.json: `dev`, `build`, `lint` (add `typecheck` = `tsc --noEmit`)
- [ ] T008 Create a remote repository (e.g. GitHub), commit the scaffold, and push `main` — required for Vercel's git-based deploys (FR-012); the working dir starts with no remote
- [ ] T009 Create the Vercel project and link the remote repo from T008 (production branch `main`); domain wiring is deferred to Feature 011 (Vercel dashboard — no repo file)

**Checkpoint**: `npm install && npm run dev` serves a blank app with no errors; `main` is pushed to a remote and linked to Vercel.

---

## Phase 2: Foundational (blocking prerequisites for all stories)

**Purpose**: minimal shared shell that every user story builds on. No design tokens or
theme behavior yet.

- [x] T010 Create app/globals.css importing Tailwind v4 (`@import "tailwind"`) plus a minimal base reset; leave an empty `@theme` block placeholder
- [x] T011 Create the root layout in app/layout.tsx (`<html lang="en">`, `<body>`, renders `children`, imports globals.css)
- [x] T012 Create a minimal placeholder page in app/page.tsx that renders inside the layout

**Checkpoint**: app boots to a blank, unstyled shell — foundation ready for stories.

---

## Phase 3: User Story 1 — Consistent, token-driven visual foundation (Priority: P1) 🎯 MVP

**Goal**: Every element renders in the intended design language (softened black & white
+ single blue accent + Times New Roman) drawn entirely from centralized tokens;
changing one token propagates site-wide.

**Independent test**: Render the shell/placeholder page; confirm it matches the design
language and uses only tokens; change one token in `@theme` and confirm it propagates
with no other edit.

- [x] T013 [US1] Define color tokens in app/globals.css: `:root` light values and a `.dark` override for `--color-bg/fg/muted/border/accent/accent-fg` (softened B/W + theme-aware blue) per data-model.md; expose them to Tailwind via `@theme`
- [x] T014 [US1] Define typography tokens in app/globals.css (`--font-serif: "Times New Roman", Times, Georgia, serif`, base 18px, line-height 1.6, modular type scale) and apply `--font-serif` to `<body>`
- [x] T015 [US1] Define spacing/radius/motion tokens in app/globals.css (`--gutter`, `--radius: 0`, `--measure: 65ch`, `--transition-fast`)
- [x] T016 [US1] Create components/site-shell.tsx providing a token-styled shell (`bg-bg text-fg`, serif inherited) and wire it into app/layout.tsx to wrap `children`
- [x] T017 [US1] Replace app/page.tsx placeholder with a token demo (headings across the type scale, an `text-accent` link, `text-muted` meta text) proving the visual language

**Checkpoint**: page shows softened B/W + blue accent + Times New Roman from tokens (light theme); editing one token updates everywhere. **US1 is a shippable MVP.**

---

## Phase 4: User Story 2 — System-aware theme with persisted toggle (Priority: P2)

**Goal**: Site honors the OS light/dark preference, offers a manual toggle in the
header that persists and wins over the system setting, with no flash of the wrong theme.

**Independent test**: With OS dark, site opens dark; toggle to light and reload → choice
persists over OS; observe no flash on first paint.

- [x] T018 [P] [US2] Create components/theme-provider.tsx wrapping `next-themes` (`attribute="class"`, `defaultTheme="light"`, `enableSystem`, `disableTransitionOnChange`)
- [x] T019 [US2] Wire ThemeProvider into app/layout.tsx and add `suppressHydrationWarning` to `<html>` (enables the no-flash pre-hydration script — FR-006)
- [x] T020 [P] [US2] Create components/theme-toggle.tsx — an accessible client button (descriptive `aria-label`, keyboard operable, visible focus) toggling light↔dark and persisting the choice
- [x] T021 [US2] Add a `<header>` region in components/site-shell.tsx and mount the theme toggle right-aligned within it
- [x] T022 [US2] Verify system-preference sync, persistence across reload/navigation, and no-flash first paint per quickstart scenario 2 (adjust provider config if needed)

**Checkpoint**: theme follows the OS, manual toggle persists and overrides it, and there is no flash of the wrong theme.

---

## Phase 5: User Story 3 — Responsive, accessible, calm shell (Priority: P3)

**Goal**: Clean, single-column, keyboard-accessible layout from ~360px to wide desktop,
with reduced-motion respected.

**Independent test**: Resize 360→1920px (no horizontal scroll/overlap; single readable
column); Tab through the shell (all interactive elements reachable, visible focus);
enable reduced-motion (no non-essential animation).

- [x] T023 [US3] Constrain `<main>` to a single readable column in components/site-shell.tsx (`max-w-[var(--measure)]`, centered, responsive `--gutter` padding)
- [x] T024 [US3] Add accessibility affordances in components/site-shell.tsx and app/globals.css: semantic landmarks (`header`/`main`/footer placeholder), a skip-to-content link, and a visible `:focus-visible` ring using the accent token
- [x] T025 [US3] Add a global reduced-motion rule in app/globals.css (`@media (prefers-reduced-motion: reduce)`) that disables transitions/animations
- [x] T026 [US3] Responsive QA pass across 360px→1920px; fix any horizontal scroll, overlap, or full-width text regressions in components/site-shell.tsx / app/globals.css

**Checkpoint**: shell is responsive, keyboard-navigable, and motion-restrained.

---

## Phase 6: Polish & Cross-Cutting Concerns

- [x] T027 [P] Contrast verification (axe/devtools) for text and accent in both themes ≥ 4.5:1; nudge token hex in app/globals.css if any fail (SC-007)
- [x] T028 Run the quality gate — `npm run lint`, `npm run typecheck` (`tsc --noEmit`), `npm run build` — all must pass (Constitution VII)
- [ ] T029 Run Lighthouse (mobile) on the production build; confirm 90+ across categories and fix regressions (SC-002)
- [ ] T030 Verify Vercel auto-deploy: push to `main` triggers a successful production build/deploy (FR-012)
- [ ] T031 [P] (Optional) Add a lightweight test for components/theme-toggle.tsx (renders, toggles state) — only if desired; not required to ship

---

## Dependencies & completion order

- **Setup (Phase 1)** → blocks everything. T008 (remote + push) must precede T009
  (Vercel link) and the deploy check (T030).
- **Foundational (Phase 2)** → blocks all user stories.
- **User stories** are priority-ordered and build on the shell:
  - **US1 (P1)** depends on Foundational. Delivers the MVP on its own.
  - **US2 (P2)** depends on Foundational + US1 (styles/tokens + shell + header region).
  - **US3 (P3)** depends on Foundational + US1 (shell to constrain/refine). Independent of US2.
- **Polish (Phase 6)** depends on the stories being in place.

```
Setup → Foundational → US1 (MVP) → US2 ─┐
                          └──────→ US3 ─┴→ Polish
```

## Parallel execution examples

- **Setup**: T003 (tsconfig) and T004 (eslint config) run in parallel after T002; T007 in parallel too.
- **US2**: T018 (theme-provider.tsx) and T020 (theme-toggle.tsx) are different files → parallel; T019/T021 (layout + shell wiring) follow.
- **Polish**: T027 (contrast) and T031 (optional toggle test) run in parallel; T028–T030 are sequential gates.
- Within US1, T013–T015 all edit `app/globals.css` → **not** parallel (same file); T016 (new file) can start once tokens exist.

## Implementation strategy

- **MVP = User Story 1** (Setup + Foundational + US1, T001–T017): a coherent, on-brand
  static shell (softened B/W + blue + Times New Roman via tokens). Shippable on its own.
- **Increment 2 = US2** (T018–T022): system-aware theming with a persisted, no-flash toggle.
- **Increment 3 = US3** (T023–T026): responsive, accessible, reduced-motion refinement.
- **Close out** with Polish (T027–T031): contrast, quality gate, Lighthouse, deploy verification.
- Every increment ends at a checkpoint that is independently demoable.

## Notes

- Prerequisite: the working directory is **not** yet a git repo — T001 initializes it and
  T008 creates the remote and pushes `main`; both are required before the Vercel link
  (T009) and the deploy verification (T030).
- Design-token values (palette hex, type scale) come from `data-model.md`; the token
  **names** are a stable contract (`contracts/design-tokens.md`) later features consume.
