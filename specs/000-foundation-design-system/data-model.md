# Phase 1 Data Model: Foundation & Design System

This feature has no persisted domain data. The "model" here is the **design-token
set** (the visual vocabulary all later features consume) and the **theme-preference
state machine**. Both map to the Key Entities in the spec.

---

## Entity: Design Token

A single named visual value, defined once in `app/globals.css` `@theme` and referenced
everywhere via Tailwind utilities / CSS variables. Later features MUST consume tokens,
never hardcode values (FR-001, SC-001).

### Color tokens

| Token (CSS var) | Light value | Dark value | Use |
|-----------------|-------------|------------|-----|
| `--color-bg` | `#FAFAF9` | `#171717` | Page background |
| `--color-fg` | `#1A1A1A` | `#F5F5F4` | Primary text |
| `--color-muted` | `#57534E` | `#A8A29E` | Secondary/meta text |
| `--color-border` | `#E7E5E4` | `#2A2A2A` | Hairlines, dividers |
| `--color-accent` | `#2563EB` | `#60A5FA` | Links, highlights, small marks |
| `--color-accent-fg` | `#FFFFFF` | `#0A0A0A` | Text on an accent-filled surface |

**Validation rules**
- Text tokens (`--color-fg`, `--color-muted`, `--color-accent` when used as text) MUST
  meet WCAG AA (≥ 4.5:1) against `--color-bg` in **both** themes (FR-007, SC-007).
- The accent is **theme-aware** (different hex per mode) precisely to keep AA in both.
- Only these palette tokens may be used for color; no ad-hoc hex outside `@theme`.

### Typography tokens

| Token | Value | Notes |
|-------|-------|-------|
| `--font-serif` | `"Times New Roman", Times, Georgia, serif` | Applied to `<body>`; no font CDN (FR-002) |
| `--text-base` | `1.125rem` (18px) | Body size; comfortable for serif |
| `--leading-body` | `1.6` | Body line-height |
| Type scale | `sm 0.875 · base 1.125 · lg 1.375 · xl 1.75 · 2xl 2.25 · 3xl 3rem` | Modular-ish scale as utilities |
| `--measure` | `65ch` | Max width of the readable text column (FR-008) |

### Spacing / layout tokens

| Token | Value | Use |
|-------|-------|-----|
| Spacing scale | Tailwind default (`0.25rem` step) | Consistent rhythm |
| `--gutter` | `1rem` (mobile) → `2rem` (≥`md`) | Page side padding |
| `--radius` | `0` (sharp) | Restrained, professional |

### Motion tokens

| Token | Value | Notes |
|-------|-------|-------|
| `--transition-fast` | `150ms ease` | Subtle only; suppressed under reduced-motion (FR-010) |

---

## Entity: Theme Preference

The visitor's effective light/dark mode. Managed by `next-themes`; persisted in
`localStorage` key `theme`.

### States

| State | Meaning |
|-------|---------|
| `system` (default resolution) | No explicit choice stored → follow `prefers-color-scheme`; falls back to **light** when the OS expresses no preference (FR-003) |
| `light` | Explicit manual choice → light |
| `dark` | Explicit manual choice → dark |

`resolvedTheme` is always concretely `light` or `dark` (what actually renders).

### Transitions

```
initial load:
  localStorage.theme present?  ── yes ──►  resolvedTheme = stored value
                               └─ no  ──►  resolvedTheme = system pref (or light)

toggle action (header control):
  resolvedTheme = light  ──►  set theme = dark   (persist)
  resolvedTheme = dark   ──►  set theme = light  (persist)
```

### Rules
- The stored manual choice takes precedence over the system preference until reset
  (FR-005; edge case "manual then system flips").
- The correct theme class is applied **before first paint** via the `next-themes`
  pre-hydration script → no flash (FR-006, SC-002).
- Persisted choice survives navigation and return visits (FR-005, SC-003).
- With scripting unavailable, the site still renders legibly in the default theme; the
  toggle may be inert (edge case).

---

## Relationships

- **Theme Preference → Design Tokens**: the resolved theme selects which value each
  color token takes (light vs dark column above). Typography, spacing, and motion
  tokens are theme-independent.
- **Design Tokens → Shell & all later features**: every UI region references tokens;
  changing a token value propagates everywhere (FR-001, SC-001).
