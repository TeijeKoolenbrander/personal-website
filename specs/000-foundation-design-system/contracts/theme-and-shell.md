# Contract: Theme Behavior & Page Shell

Defines the theme system and the reusable shell that later features build inside.

## Theme behavior contract

| Aspect | Contract |
|--------|----------|
| Default | Light, unless the OS prefers dark (FR-003) |
| System sync | Honors `prefers-color-scheme` when no manual choice is stored |
| Manual override | A header control toggles light ↔ dark (FR-004) |
| Persistence | Manual choice stored in `localStorage["theme"]`, wins over system until reset (FR-005) |
| No flash | Correct theme applied before first paint (FR-006) |
| Mechanism | `next-themes` with `attribute="class"` — the active theme is the `class="light"` / `class="dark"` on `<html>` |
| Consumption by features | Features never read the theme directly for styling; they use theme-aware tokens (see `design-tokens.md`). They MAY read `resolvedTheme` only if behavior must branch (rare). |

**Toggle component API** (`components/theme-toggle.tsx`)
- Client component, no required props.
- Renders an accessible button: `aria-label` describing the action, keyboard operable,
  visible focus (FR-009).
- On activate: flips `resolvedTheme` and persists it.

## Page shell contract

The shell is the layout every route renders inside. Provided by `app/layout.tsx` +
`components/site-shell.tsx`.

| Region | This feature | Later features |
|--------|--------------|----------------|
| `<header>` region | Present; hosts the **theme toggle** (right-aligned). Minimal/empty otherwise. | Feature 002 adds the global nav here. |
| `<main>` container | Single readable column (`max-w-[65ch]`, centered, responsive gutter). Renders `children`. | Section features render their page content here. |
| `<footer>` region | Optional placeholder only. | Feature 002 adds footer nav + socials. |

**Guarantees to later features**
- Wrapping a page's content in the shell yields correct theme, tokens, serif type,
  readable column, keyboard-navigable landmarks, and reduced-motion behavior — with no
  extra work.
- The shell uses semantic landmarks (`<header>`, `<main>`, `<footer>`) so a11y tooling
  and keyboard nav work by default (FR-009).
- Adding nav/footer content (Feature 002) MUST NOT require changing design tokens
  (FR-011).

## Acceptance mapping

| Requirement | Where verified |
|-------------|----------------|
| FR-003/004/005/006 | quickstart scenario "Theme" |
| FR-007, SC-007 | quickstart scenario "Contrast" |
| FR-008, SC-004 | quickstart scenario "Responsive" |
| FR-009, SC-006 | quickstart scenario "Keyboard" |
| FR-010, SC-005 | quickstart scenario "Reduced motion" |
| FR-001, SC-001 | quickstart scenario "Token propagation" |
