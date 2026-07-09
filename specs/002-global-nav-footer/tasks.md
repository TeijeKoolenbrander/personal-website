# Tasks: Global Navigation & Footer

**Feature**: `002-global-nav-footer` | **Input**: design docs in
`specs/002-global-nav-footer/`

**Stack**: Next.js 15 (App Router, React 19) · Tailwind CSS v4 · TypeScript (strict).
Consumes the Feature 000 shell + `components/theme-toggle.tsx` and the Feature 001
`siteConfig` export from `lib/content`. All paths are repo-root relative.

**Tests**: No automated test suite is generated — Constitution Principle VII mandates
only lint + type-check + build, and the spec did not request TDD. Verification is the
quality gate (T015) plus the `quickstart.md` scenarios. One optional nav test is noted
in Polish.

**Conventions**: `[P]` = can run in parallel (different files, no incomplete deps).
`[US1/2/3]` = the user story a task serves. Setup/Foundational/Polish carry no story
label.

**Dependencies on other features**: Feature 000 (shell header/footer regions + theme
toggle) and Feature 001 (`siteConfig` in `lib/content`) MUST be in place first.

---

## Phase 1: Setup (project initialization)

- [X] T001 Confirm prerequisites exist before starting: the Feature 000 shell exposes a `<header>` and `<footer>` region (app/layout.tsx and/or components/site-shell.tsx) and components/theme-toggle.tsx; Feature 001 exports `siteConfig` (with `name` and `socials`) from lib/content — no new npm dependency is required for this feature

**Checkpoint**: prerequisites verified; `npm run dev` serves the existing themed shell.

---

## Phase 2: Foundational (blocking prerequisites for all stories)

**Purpose**: the shared, typed information-architecture config both the nav (US1) and the
footer (US2) draw from. No components yet.

- [X] T002 Create lib/nav.ts exporting typed `NAV_ITEMS` (Home `/`, About `/about`, Portfolio `/portfolio`, Diary `/diary`, Contact `/contact` as `{ label, href }`, in order) and `FOOTER_LINKS` (Now `/now`, Links `/links`) per data-model.md

**Checkpoint**: IA config compiles and is importable — user stories can begin.

---

## Phase 3: User Story 1 — Reach any primary section from anywhere (Priority: P1) 🎯 MVP

**Goal**: A persistent header on every page presents the five primary items (equal
footing) plus a name wordmark linking Home and the existing theme toggle; the current
section is marked active, including on nested routes.

**Independent test**: From several routes, confirm all five items link correctly and the
current section (incl. `/diary/[slug]`) is the only active item; the wordmark links Home
and the toggle still switches theme.

- [X] T003 [US1] Create components/site-nav.tsx (client, `"use client"`) rendering `<nav aria-label="Primary">` with `NAV_ITEMS` as `next/link`s shown inline; compute active state via `usePathname()` (Home = exact `/`; others = `pathname === href || pathname.startsWith(href + '/')`), marking the active item with `aria-current="page"` + a subtle, non-dominant cue that keeps equal footing (FR-001/002/003)
- [X] T004 [US1] Create components/site-header.tsx (server) laying out the header row: a wordmark linking `/` from `siteConfig.name` (visually distinct from nav items, not counted among them — FR-013), `<SiteNav/>`, and the existing `<ThemeToggle/>` right-aligned (FR-007)
- [X] T005 [US1] Mount `<SiteHeader/>` into the shell `<header>` region in app/layout.tsx (replacing the Feature 000 toggle-only placeholder); do not modify design tokens (honors 000 FR-011)

**Checkpoint**: from any page all five sections are one click away, the active section is
marked (incl. nested routes), the wordmark links Home, and the toggle still works.
**US1 is a shippable MVP (desktop).**

---

## Phase 4: User Story 2 — Data-driven footer with secondary links and socials (Priority: P2)

**Goal**: Every page ends in a footer showing the owner's name (linking Home), the
secondary nav (Now, Links), and social icons sourced entirely from `SiteConfig` — opening
in a new tab, omitting any social not configured.

**Independent test**: Confirm the footer appears everywhere with working Now/Links and a
social-icon set exactly matching `content/site.ts`; remove/add a social and rebuild → the
icon disappears/returns with no other edit; activate a social → opens in a new tab.

- [X] T006 [P] [US2] Create components/social-icons.tsx with inline SVG glyph components for `github`, `linkedin`, `instagram`, `spotify`, `netease` (each `aria-hidden`, sized via props, color via `currentColor` — no icon library/CDN, Principle III)
- [X] T007 [US2] Add the ordered `SOCIAL_PLATFORMS` registry to lib/nav.ts (each `{ key, label, Icon }` importing from components/social-icons.tsx; order: github, linkedin, instagram, spotify, netease) per data-model.md
- [X] T008 [US2] Create components/site-footer.tsx (server) rendering `<footer>`: `siteConfig.name` linking `/` (no short bio — FR-011); `<nav aria-label="Secondary">` with `FOOTER_LINKS` as `next/link`s (FR-004); and social icon-links = `SOCIAL_PLATFORMS.filter(p => siteConfig.socials[p.key])`, each `href = siteConfig.socials[key]`, `target="_blank" rel="noopener noreferrer"`, accessible name "`{label}` (opens in new tab)" (FR-005/010/012); omit the socials group entirely if none are configured
- [X] T009 [US2] Mount `<SiteFooter/>` into the shell `<footer>` region in app/layout.tsx (replacing the Feature 000 footer placeholder)

**Checkpoint**: the footer renders on every page with name + Now/Links + exactly the
configured socials; adding/removing a social in `content/site.ts` updates it with no
component edit; social links open in a new tab.

---

## Phase 5: User Story 3 — Usable on mobile and by keyboard (Priority: P3)

**Goal**: The primary nav collapses cleanly into a keyboard-accessible disclosure on
narrow viewports (usable even without JS), the whole chrome is keyboard operable with
visible focus and semantic landmarks, and any menu motion respects reduced-motion.

**Independent test**: Resize ~360px→wide (nav collapses/expands, no horizontal
scroll/overlap); open the mobile menu with the keyboard and reach every item; with JS
disabled the menu still opens; tab through header + footer with visible focus; enable
reduced-motion → no menu animation.

- [X] T010 [US3] Extend components/site-nav.tsx with a responsive mobile menu: a native `<details>`/`<summary>` disclosure shown below a Tailwind breakpoint (links inline above it), the `<summary>` acting as a "Menu" button (accessible name, hamburger glyph, keyboard operable, visible focus) so all links remain reachable with JS disabled (FR-008/009, edge case: scripting unavailable)
- [X] T011 [US3] Enhance components/site-nav.tsx to close the menu on route change (effect on `usePathname()`) and on `Escape`, and apply `:focus-visible` styling to every nav control (wordmark handled in header)
- [X] T012 [US3] Ensure any menu open/close transition is subtle and suppressed under the Feature 000 `prefers-reduced-motion` rule (add a scoped transition only if it degrades correctly) in components/site-nav.tsx / app/globals.css
- [X] T013 [US3] Responsive + keyboard + landmark QA across ~360px→1920px (quickstart scenarios 9–11): fix any horizontal scroll/overlap; confirm tab order reaches wordmark, all items, toggle, mobile menu, and every footer link with visible focus; confirm `<nav aria-label="Primary">` and `<nav aria-label="Secondary">` are distinct landmarks — adjust components/site-nav.tsx / site-header.tsx / site-footer.tsx as needed

**Checkpoint**: the chrome is responsive, keyboard-operable (incl. the mobile menu, JS on
or off), landmark-correct, and motion-restrained.

---

## Phase 6: Polish & Cross-Cutting Concerns

- [X] T014 [P] Verify no hardcoded identity/social/route URLs in the chrome components (grep components/site-*.tsx, social-icons.tsx) — all identity/social values come from `siteConfig`, all routes from lib/nav.ts (FR-006, SC-007)
- [X] T015 Run the quality gate — `npm run lint`, `npm run typecheck` (`tsc --noEmit`), `npm run build` — all must pass (Constitution VII)
- [X] T016 Walk through quickstart.md scenarios 1–11 on the production build and fix any failures
- [ ] T017 [P] (Optional — intentionally skipped; no test runner configured, not required to ship per Constitution VII) Add a lightweight test for components/site-nav.tsx (active-route rule + mobile-menu toggle) — only if desired; not required to ship

---

## Dependencies & completion order

- **Setup (Phase 1)** → verifies external deps (Features 000/001); blocks everything.
- **Foundational (Phase 2)** → `lib/nav.ts` blocks all user stories.
- **User stories**:
  - **US1 (P1)** depends on Foundational. Delivers the MVP on its own (desktop chrome).
  - **US2 (P2)** depends on Foundational. Independent of US1 **except** both wire into
    `app/layout.tsx` — serialize T005 (header mount) and T009 (footer mount).
  - **US3 (P3)** depends on US1 (extends `components/site-nav.tsx`) and covers the footer
    landmark/keyboard QA from US2.
- **Polish (Phase 6)** depends on the stories being in place.

```
Setup → Foundational → US1 (MVP) ─┐
                       └─ US2 ─────┴→ US3 → Polish
        (US1 & US2 parallel except the shared app/layout.tsx wiring)
```

## Parallel execution examples

- **US2**: T006 (components/social-icons.tsx, new file) runs in parallel with US1 work;
  T007 (edits lib/nav.ts, imports the icons) depends on T006; T008 depends on T006+T007.
- **Cross-story**: after Foundational, US1 (T003–T004) and US2 (T006–T008) touch
  different files and can proceed in parallel; only the `app/layout.tsx` mounts (T005,
  T009) must not run concurrently.
- **Polish**: T014 (URL grep) and T017 (optional test) are parallel; T015 → T016 are
  sequential gates.
- Within US3, T010–T012 all edit `components/site-nav.tsx` → **not** parallel (same file).

## Implementation strategy

- **MVP = User Story 1** (Setup + Foundational + US1, T001–T005): the persistent header
  with the five-item primary nav, active-route indication, wordmark, and placed toggle.
  Shippable on its own.
- **Increment 2 = US2** (T006–T009): the data-driven footer (name + Now/Links + socials
  from `SiteConfig`, new-tab links).
- **Increment 3 = US3** (T010–T013): mobile disclosure menu, keyboard operability,
  landmarks, and reduced-motion.
- **Close out** with Polish (T014–T017): no-hardcoded-URL check, quality gate, quickstart
  walkthrough, optional test.
- Every increment ends at a checkpoint that is independently demoable.

## Notes

- Only `components/site-nav.tsx` is a client component (active route + mobile menu); the
  header and footer are server components (see plan.md Complexity Tracking).
- Route/IA structure lives in `lib/nav.ts`; identity/social **values** come from
  `siteConfig` (Feature 001) — do not hardcode either in a component (FR-006).
- `data-model.md` and `contracts/` are the authoritative shapes; the mount tasks (T005,
  T009) must leave Feature 000's design tokens untouched.
