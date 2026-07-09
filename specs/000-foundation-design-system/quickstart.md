# Quickstart & Validation: Foundation & Design System

How to run the foundation and prove it satisfies the spec. Implementation details live
in `tasks.md` (next command) — this is the run/validate guide.

## Prerequisites

- Node.js 20 LTS, npm.
- Repo initialized as a git repository (a setup task handles `git init` — the working
  dir is not yet a repo).

## Setup & run

```bash
# from repo root
npm install
npm run dev        # local dev server (http://localhost:3000)
```

## Quality gate (Constitution Principle VII — must all pass)

```bash
npm run lint          # ESLint
npx tsc --noEmit      # strict type-check
npm run build         # production build must succeed
```

**Expected**: all three succeed with no errors. This is the merge/deploy gate.

## Validation scenarios

Run against `npm run dev` (or the built output). Each maps to spec requirements.

### 1. Token propagation (FR-001, SC-001)
- Open `app/globals.css`, change `--color-accent` (light) to an obviously different
  blue, reload.
- **Expected**: every accent element updates from that single edit; no other file
  touched. Revert afterward.

### 2. Theme — system + toggle + persistence (FR-003/004/005/006, SC-002/003)
- Set OS to **dark**, load the site in a fresh tab → **opens dark** (no flash of light).
- Set OS to **light** (or no preference) → **opens light**.
- Click the header theme toggle → whole site flips instantly.
- Reload → the manual choice **persists** and still wins over the OS setting.
- **Expected**: no flash of the wrong theme on any load (watch the very first paint).

### 3. Contrast (FR-007, SC-007)
- With a contrast checker (e.g. browser devtools / axe), sample body text and an accent
  link in **both** themes.
- **Expected**: text and accent-as-text ≥ 4.5:1 against the background in light and dark.

### 4. Responsive (FR-008, SC-004)
- Resize / device-emulate from **360px** to **1920px**.
- **Expected**: no horizontal scrollbar, no overlap; body text stays in a single
  readable column (~65ch) rather than stretching full-width.

### 5. Keyboard (FR-009, SC-006)
- Using only the keyboard, Tab through the shell.
- **Expected**: the theme toggle (and any interactive element) is reachable and shows a
  visible focus ring; landmarks (`header`/`main`) are present.

### 6. Reduced motion (FR-010, SC-005)
- Enable "reduce motion" at the OS level; interact (toggle theme, hover).
- **Expected**: no non-essential animation/transition plays; the toggle still works.

### 7. Performance (SC-002, Lighthouse 90+)
- Run Lighthouse (mobile) on the built site.
- **Expected**: 90+ across Performance/Accessibility/Best-Practices/SEO; FCP fast; no
  layout shift from theme.

## Deployment check (FR-012)

- Confirm the Vercel project builds and a push to `main` triggers a production deploy.
- (Custom domain `teijekoolenbrander.com` is wired in Feature 011 — not required here.)

## Done = all quality-gate commands pass + scenarios 1–7 meet expectations.
