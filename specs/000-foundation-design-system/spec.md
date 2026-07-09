# Feature Specification: Foundation & Design System

**Feature Branch**: `000-foundation-design-system`

**Created**: 2026-07-08

**Status**: Draft

**Input**: Feature brief: `planning/features/000-foundation-design-system.md` — scaffold
the site and establish the design system (visual language, tokens, theming,
responsive shell) so every later feature drops into a consistent, themed, accessible
frame. No page content yet.

## Clarifications

### Session 2026-07-08

- Q: Should the black-and-white palette be pure (#000/#FFF) or softened (near-black/
  near-white), in each mode? → A: Softened in both modes — near-black text on
  near-white in light, inverted in dark; still reads as black & white, avoids
  halation, and passes AA comfortably.
- Q: The nav/footer that would hold the theme toggle come in Feature 002 — where does
  the toggle appear in this foundation feature? → A: The foundation shell includes a
  basic header region that hosts the toggle now (and the global nav later, Feature
  002), so User Story 2 is testable without relocation.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - A consistent, professional visual foundation (Priority: P1)

A first-time visitor lands on the site and, before any real content is present, sees
an intentional, professional look: a black-and-white base, a single blue accent used
sparingly, and classic serif (Times New Roman) type at a clear, consistent scale.
Every element they see draws from one shared set of design tokens, so nothing looks
ad-hoc. For the owner, changing a single token (a color, a type size, a spacing step)
updates that value everywhere at once.

**Why this priority**: This is the core deliverable of the feature. Without a shared,
token-driven visual language, every later page would look inconsistent and each change
would mean hunting through code. It delivers standalone value: a coherent, on-brand
shell that all future work inherits.

**Independent Test**: Render the foundation shell (a sample page) and verify it uses
only centralized tokens for color/type/spacing, matches the intended design language
(black & white + blue accent + Times New Roman), and that editing one token
propagates site-wide.

**Acceptance Scenarios**:

1. **Given** the foundation shell, **When** a visitor views any part of it, **Then**
   the palette is black & white with a single blue accent and all text is a classic
   serif (Times New Roman with serif fallback).
2. **Given** a defined design token, **When** the owner changes its value in the one
   central place, **Then** every usage across the shell reflects the new value with no
   other edits.
3. **Given** the shell, **When** it is inspected, **Then** no color, type size, or
   spacing value is hardcoded outside the token set.

---

### User Story 2 - Theme that respects the visitor and can be overridden (Priority: P2)

A visitor whose device is set to dark mode sees the site in dark mode automatically;
a visitor with no preference sees the light default. Any visitor can flip the theme
manually with an on-page control, and that choice is remembered on later pages and
return visits. The page appears in the correct theme immediately, with no flash of the
wrong one.

**Why this priority**: Theming is a visible, expected quality-of-life feature and is
required by the project's design principles, but the site is still usable and coherent
(P1) even before the manual toggle exists. It builds directly on the token layer.

**Independent Test**: With the OS set to dark, load the site and confirm it opens dark;
toggle to light and reload to confirm the manual choice persists and wins over the
system setting; confirm no flash of incorrect theme on load.

**Acceptance Scenarios**:

1. **Given** a visitor whose system prefers dark, **When** they first load the site,
   **Then** it displays in dark mode.
2. **Given** a visitor with no system preference, **When** they first load the site,
   **Then** it displays in light mode (the default).
3. **Given** any visitor, **When** they use the theme control, **Then** the entire
   site switches theme immediately and the choice persists across navigation and
   return visits.
4. **Given** a returning visitor with a saved manual choice, **When** the page loads,
   **Then** it paints in the saved theme with no visible flash of the other theme.
5. **Given** either theme, **When** the visitor reads text or interacts with an
   accent-colored element, **Then** it remains legible with sufficient contrast.

---

### User Story 3 - Responsive, accessible, calm shell (Priority: P3)

A visitor on a small phone (~360px wide) and a visitor on a wide desktop both get a
clean, uncluttered layout with body text in a single readable column, no horizontal
scrolling, and no overlapping elements. A keyboard-only visitor can reach and operate
everything, with visible focus. A visitor who prefers reduced motion sees no
non-essential animation.

**Why this priority**: Responsiveness, accessibility, and motion restraint are
essential for launch quality, but they refine a shell that is already coherent (P1)
and themed (P2). Grouped here so the base is proven before content features layer on.

**Independent Test**: Resize from 360px to a wide desktop and confirm no horizontal
scroll or overlap; navigate the shell with the keyboard only; enable reduced-motion
and confirm animations are suppressed.

**Acceptance Scenarios**:

1. **Given** a ~360px-wide viewport, **When** the shell renders, **Then** content fits
   without horizontal scrolling and nothing overlaps.
2. **Given** a wide-desktop viewport, **When** the shell renders, **Then** body text
   stays in a single readable column rather than stretching full-width.
3. **Given** a keyboard-only visitor, **When** they tab through the shell, **Then**
   every interactive element is reachable and shows a visible focus state.
4. **Given** a visitor who requests reduced motion, **When** the site would animate,
   **Then** no non-essential animation plays.

---

### Edge Cases

- **No system preference expressed** → the site defaults to light.
- **Manual choice then system flips** → the remembered manual choice keeps winning
  until the visitor resets it.
- **Scripting unavailable** → the site still renders legibly in a default theme rather
  than breaking (theme control may be inert).
- **Viewport narrower than 360px** → content still scrolls/reflows without broken
  layout or clipped text.
- **Reduced-motion + theme switch** → the switch still works, just without an animated
  transition.
- **Serif typeface unavailable on a platform** → the serif fallback keeps text
  readable and consistent in character.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The site MUST define its visual design tokens — a type scale, a
  black-and-white color palette, and a single blue accent — in one central place, and
  every part of the shell MUST derive its typography, color, and spacing from those
  tokens (no ad-hoc values).
- **FR-002**: All text MUST render in a classic serif typeface (Times New Roman, with
  a serif fallback), loaded without any third-party font service.
- **FR-003**: On first visit the site MUST honor the visitor's operating-system
  light/dark preference, defaulting to light when none is expressed.
- **FR-004**: The site MUST provide a control that lets a visitor manually switch
  between light and dark themes, placed in the shell's header region (see FR-011).
- **FR-005**: A visitor's manual theme choice MUST persist across page navigation and
  return visits, taking precedence over the system preference until reset.
- **FR-006**: The site MUST render in the correct theme on initial paint, with no
  visible flash of an incorrect theme.
- **FR-007**: Both themes MUST remain legible, and the blue accent MUST retain
  sufficient contrast in each.
- **FR-008**: The shell MUST present body text in a single readable column and MUST
  remain uncluttered and usable from ~360px wide up to wide-desktop widths, without
  horizontal scrolling or overlapping elements.
- **FR-009**: All interactive elements of the shell MUST be reachable and operable by
  keyboard, with visible focus indication and semantic page landmarks.
- **FR-010**: Motion MUST be limited to subtle transitions and MUST be fully
  suppressed for visitors who request reduced motion.
- **FR-011**: The foundation MUST provide a reusable page shell with consistent
  layout regions — including a basic header region that hosts the theme toggle now
  and the global navigation later (Feature 002) — that later features can populate
  without altering the design tokens.
- **FR-012**: The foundation MUST be continuously deployable from the project's main
  line, producing the themed shell on each update.

### Key Entities

- **Design Token**: a single named visual value — a type size, a palette color, the
  blue accent, or a spacing step — defined once and referenced everywhere in the
  shell.
- **Theme Preference**: the visitor's effective light/dark mode, derived from their
  system setting or from an explicit manual override that is remembered across visits.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: 100% of the foundation shell's colors, type sizes, and spacing derive
  from the central token set (zero hardcoded visual values found in a spot check).
- **SC-002**: The first meaningful paint appears quickly on a typical broadband
  connection (under ~1.5 seconds) with no flash of unstyled or wrong-theme content.
- **SC-003**: Switching theme manually updates the whole site immediately, and the
  choice is still in effect after a full reload and on a later visit.
- **SC-004**: The layout renders with no horizontal scrolling and no overlap across
  the full range from 360px to at least 1920px viewport width.
- **SC-005**: With reduced-motion enabled, no non-essential animation plays anywhere in
  the shell.
- **SC-006**: The entire shell is operable using only the keyboard — every interactive
  element is reachable and shows a visible focus state.
- **SC-007**: Body text and the blue accent meet WCAG AA contrast (text contrast ratio
  ≥ 4.5:1) in both light and dark themes.

## Assumptions

- **Design decisions are settled** (per `planning/CONTENT.md` §9 and constitution
  Principle IV): black-and-white base, a single **blue** accent, and **Times New
  Roman** typography throughout, with a professional feel.
- **Technology is pre-decided by the constitution** and not re-litigated here: Next.js
  (App Router) + Tailwind CSS + TypeScript (strict), statically generated, deployed to
  Vercel on pushes to the main line. This spec describes the observable outcomes, not
  the stack.
- **Times New Roman is treated as a system serif**; a `Times, Georgia, serif` fallback
  covers platforms that lack it. No font is fetched from a third-party CDN.
- **The palette is softened black & white in both modes** (near-black text on
  near-white in light; inverted in dark) rather than pure #000/#FFF — for eye comfort
  while preserving the black-and-white character, legibility, and the blue accent's
  AA contrast. (Clarified 2026-07-08.)
- **Out of scope for this feature** (owned elsewhere): the global navigation and
  footer *content and links* (Feature 002) — though the foundation does provide the
  empty header region that will later host the nav, plus the theme toggle within it;
  page content and data schemas (Feature 001 and section features); SEO metadata,
  sitemap, and the custom domain (Feature 011).
- **No analytics or third-party trackers** are introduced by the foundation (privacy
  by default).
