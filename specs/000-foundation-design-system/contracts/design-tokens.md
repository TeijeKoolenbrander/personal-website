# Contract: Design Tokens (design-system public API)

This is the stable surface that **every later feature (001–011) consumes**. Features
MUST style themselves using these tokens/utilities and MUST NOT introduce ad-hoc
colors, font families, or hardcoded type sizes (enforces FR-001 / SC-001).

## Color (Tailwind utility → CSS variable)

Consume via Tailwind color utilities backed by the `@theme` variables. Values flip
automatically with the active theme (light/dark).

| Purpose | Utility examples | Token |
|---------|------------------|-------|
| Page background | `bg-bg` | `--color-bg` |
| Primary text | `text-fg` | `--color-fg` |
| Secondary/meta text | `text-muted` | `--color-muted` |
| Borders/dividers | `border-border` | `--color-border` |
| Links / highlights / marks | `text-accent`, `bg-accent` | `--color-accent` |
| Text on accent fill | `text-accent-fg` | `--color-accent-fg` |

**Guarantee**: `text-fg`, `text-muted`, and `text-accent` meet WCAG AA against `bg-bg`
in both themes. Features relying on these for text can assume AA is satisfied.

## Typography

| Purpose | How to consume |
|---------|----------------|
| Body/serif font | Inherited from `<body>` (`--font-serif`); no per-component font declarations |
| Type scale | Tailwind text-size utilities mapped to the scale (`text-sm … text-3xl`) |
| Readable column width | `max-w-[65ch]` / the shared `.measure` helper |

## Spacing, radius, motion

| Purpose | How to consume |
|---------|----------------|
| Spacing rhythm | Tailwind spacing scale (default step) |
| Corner radius | Sharp (`rounded-none`) by default — restrained look |
| Transitions | `--transition-fast` only; automatically disabled under `prefers-reduced-motion` |

## Stability contract

- Token **names** are stable; later features import them, not literal values.
- Changing a token's **value** in `@theme` MUST propagate everywhere with no other edit
  (this is the acceptance test for FR-001 / SC-001).
- Adding a new token is backward-compatible; renaming/removing a token is a breaking
  change to this contract and must be coordinated.
