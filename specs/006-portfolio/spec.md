# Feature Specification: Portfolio

**Feature Branch**: `006-portfolio`

**Created**: 2026-07-08

**Status**: Draft

**Input**: Feature brief: `planning/features/006-portfolio.md` — present professional /
developer work credibly enough to land opportunities. A grid or list of projects, each
showing the facts an employer or client needs (title, short description, role, year, tech
tags) plus links (live site, repo, and/or case-study). A **featured** subset is surfaced
on Home. Optional per-project case-study detail pages are statically generated per slug.
Data-driven via the typed `Project` schema (SPEC §4.3, §7). Explicit non-goals: a CV page
and any backend/auth for project data.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Judge the work at a glance (Priority: P1)

An employer or potential client lands on the Portfolio and needs to size up the work fast.
They see the projects laid out as a grid or list, and each project shows the facts that
matter: what it is (title and a short description), the role Teije played, the year, and
the tech/tools used as tags. Within seconds they can tell what Teije has built and how.

**Why this priority**: This is the reason the page exists and its standalone value. Even
with no links and no detail pages, a visitor who can read each project's title,
description, role, year, and stack has received the core deliverable — a credible summary
of the work. Everything else on the page supports this.

**Independent Test**: Open the Portfolio and confirm every project renders in a grid or
list with its title, short description, role, year, and tech tags, with no project missing
any of those facts.

**Acceptance Scenarios**:

1. **Given** a visitor on the Portfolio, **When** the page renders, **Then** all projects
   are shown in a grid or list layout.
2. **Given** each project in the layout, **When** the visitor reads it, **Then** its
   title, short description, role, year, and tech/tools tags are all visible.
3. **Given** the page on a narrow (~360px) screen through to a wide desktop, **When** it
   renders, **Then** the grid/list reflows cleanly with no horizontal scrolling or layout
   breakage.

---

### User Story 2 - Open a project's live site or repo directly (Priority: P2)

A visitor interested in a specific project wants to see it running or read the code. Each
project surfaces the links that exist for it — a live site, a source repository (GitHub),
and/or a case-study detail — and activating a link takes the visitor straight to that
destination. When a given link is not provided for a project, no empty or broken control
is shown in its place.

**Why this priority**: Being able to reach the actual work is what converts a glance into
credibility. It builds directly on the P1 summary — a visitor who is now interested is
given the obvious next step. It delivers value independently of featured surfacing or
detail pages: even with just the list plus working links, the Portfolio does its core job.

**Independent Test**: For a project with links present, confirm each link (live, repo,
case-study) navigates to the correct destination; for a project missing one or more of
those links, confirm no empty slot or broken control appears where the absent link would
be.

**Acceptance Scenarios**:

1. **Given** a project that has a live-site link, **When** the visitor activates it,
   **Then** it opens the project's live site.
2. **Given** a project that has a repository link, **When** the visitor activates it,
   **Then** it opens the project's source repository.
3. **Given** a project for which a particular link (live, repo, or case-study) is not
   provided, **When** the project renders, **Then** that link is simply omitted with no
   empty slot, placeholder, or broken control.

---

### User Story 3 - Surface featured projects on Home (Priority: P3)

The owner wants the strongest work to appear on the Home page, not just on the Portfolio.
Each project can be flagged as **featured**, and the featured subset is made available for
Home to display, so a first-time visitor sees selected highlights immediately and can
follow through to the full Portfolio.

**Why this priority**: This raises the impact of the best work by putting it on the site's
front door, but the Portfolio is fully functional without it. It depends on the project
data from P1 being in place, and the actual Home rendering is owned by Feature 003 — this
feature's responsibility is that the featured flag exists and the featured subset is
correctly identifiable.

**Independent Test**: Flag a subset of projects as featured and confirm that exactly that
subset is exposed as the "featured" set for Home, and that unflagged projects are excluded
from it.

**Acceptance Scenarios**:

1. **Given** projects where some are flagged featured and some are not, **When** the
   featured set is resolved, **Then** it contains exactly the flagged projects and none of
   the unflagged ones.
2. **Given** no project is flagged featured, **When** the featured set is resolved,
   **Then** it is empty and neither the Portfolio nor Home shows a broken or empty
   "featured" region.

---

### User Story 4 - Read a project's case-study detail page (Priority: P4)

For projects that warrant more than a card, a visitor can open a dedicated per-project
detail / case-study page that tells the fuller story of that project. Each such page has
its own stable address derived from the project, and is generated ahead of time so it
loads as a plain static page.

**Why this priority**: Detail pages deepen the strongest projects but are explicitly
optional in the brief — the Portfolio delivers its value without any of them. They build
on the project data (P1) and the case-study link (P2), so they come last.

**Independent Test**: For a project that has a detail page, confirm a page exists at its
own per-project address, presents that project's fuller write-up, and is reachable from
the project's entry; for a project without one, confirm no detail page or dead link is
produced.

**Acceptance Scenarios**:

1. **Given** a project configured with a detail/case-study page, **When** the site is
   built, **Then** a statically generated page exists at that project's own address.
2. **Given** a project's detail page, **When** a visitor opens it, **Then** it presents
   that project's fuller case-study content and is reachable from the project's entry on
   the Portfolio.
3. **Given** a project with no detail page configured, **When** the site is built,
   **Then** no detail page and no link to a missing detail page is produced for it.

### Edge Cases

- **Placeholder / incomplete content at build time**: The starter projects in the content
  source currently have role, tech tags, and "feature on Home?" marked TODO. The Portfolio
  MUST render correctly with whatever content is present, and those fields MUST be
  completable as a content-only change before launch.
- **Project with no links at all**: A project may have no live site, no repo, and no
  case-study. It MUST still render its title, description, role, year, and tags, with no
  empty link controls.
- **No thumbnail provided**: Thumbnails are optional. When a project has no
  thumbnail/screenshot, the project MUST render cleanly with no empty image slot or broken
  image.
- **Home built before/without featured projects**: If no project is featured, Home and the
  Portfolio must both handle an empty featured set gracefully (see User Story 3).
- **Single project vs. many**: The grid/list MUST read well with as few as one project and
  scale to many without layout breakage.
- **Long titles / descriptions / many tags**: A long title, a long short-description, or a
  large number of tech tags MUST wrap or truncate gracefully without breaking the card or
  the grid.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The Portfolio MUST present all projects in a grid or list layout.
- **FR-002**: Each project MUST display its title, short description, role, and year.
- **FR-003**: Each project MUST display its tech/tools as tags.
- **FR-004**: Each project MUST display the links that are provided for it — live site,
  source repository, and/or case-study detail — each navigating to its correct
  destination.
- **FR-005**: When a given link (live, repo, or case-study) is not provided for a project,
  the Portfolio MUST omit it entirely, with no empty slot, placeholder, or broken control.
- **FR-006**: Each project MUST support an optional thumbnail/screenshot; when a thumbnail
  is provided it MUST be displayed with meaningful alt text and MUST be lazy-loaded.
- **FR-007**: When no thumbnail is provided for a project, the Portfolio MUST render that
  project correctly with no empty image slot or broken image.
- **FR-008**: Each project MUST support a **featured** flag, and the set of featured
  projects MUST be exposed for the Home page (Feature 003) to consume.
- **FR-009**: The Portfolio MUST support optional per-project detail / case-study pages,
  each addressed by the project's own stable identifier (slug) and statically generated
  ahead of time; projects without a detail page MUST NOT produce one or a link to one.
- **FR-010**: All project data (title, description, role, year, tags, links, thumbnail,
  featured flag, slug) MUST be sourced from the typed content data layer (the `Project`
  schema), so adding or editing a project is a content-only change requiring no layout code
  changes.
- **FR-011**: The Portfolio MUST be reachable from the global primary navigation and
  render as a statically generated page.
- **FR-012**: The Portfolio MUST NOT include a CV page or CV-style credentials listing
  (explicit non-goal), and MUST NOT rely on any backend, database, or authenticated area
  for project data.

### Key Entities *(include if feature involves data)*

- **Project**: A single piece of work. Key attributes: title, short description, role,
  year, a set of tech/tools tags, optional links (live-site URL, repository URL,
  case-study/detail reference), an optional thumbnail (image + alt text), a **featured**
  flag, and an optional slug identifying its detail page. Held as typed content data
  separate from layout.
- **Featured set**: The subset of Projects whose featured flag is set; the collection made
  available to the Home page. An empty set is a valid, first-class state.
- **Project detail page**: An optional per-project case-study page addressed by the
  project's slug; its absence is a valid, first-class state.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A visitor can, from the Portfolio, identify each project's title,
  description, role, year, and tech stack without opening anything further — 100% of
  projects display all five facts.
- **SC-002**: 100% of the links present on any project (live, repo, case-study) resolve to
  their correct destinations, and 0 absent links render as empty or broken controls.
- **SC-003**: The grid/list renders without horizontal scrolling or layout breakage at
  every viewport from ~360px wide up to wide desktop, and reads well with anywhere from one
  project to many.
- **SC-004**: When present, every project thumbnail has non-empty, meaningful alternative
  text (0 images without alt text) and does not block the page's first paint.
- **SC-005**: The featured subset exposed to Home contains exactly the projects flagged
  featured — no more, no fewer — and an empty featured set produces no broken or empty
  region on Home or the Portfolio.
- **SC-006**: Adding a new project, or editing any project's facts/links/featured flag,
  can be done by editing content data only, with zero changes to layout or component code.
- **SC-007**: Every configured per-project detail page is available as a static page at its
  own address after a build, and no project without a detail page produces a dead link.
- **SC-008**: The Portfolio contains no CV/credentials listing and requires no
  backend/auth to display project data.

## Assumptions

- The Portfolio lives at its own route (SPEC §3/§4.3) and is the corresponding item in the
  global primary navigation, reused from Feature 002 rather than redefined here.
- Project content comes from `planning/CONTENT.md` §4 and the typed content data layer
  (Feature 001, the `Project` schema, SPEC §7). The current starter projects — **Live
  Chess Analysis** and **CS-UY 6613 — Artificial Intelligence** (both 2026, with repo
  links) — have role, tech tags, and "feature on Home?" marked TODO; those are expected to
  be completed as content-only edits before launch. This feature covers the page and data
  shape, not the final copy.
- Rendering of featured projects **on** the Home page is owned by Feature 003; this feature
  is responsible only for the featured flag existing and the featured subset being
  correctly resolvable.
- Per-project detail pages are optional; both current starter projects have no case-study
  page configured, so the feature must fully support projects that have none.
- Thumbnails are optional and asset-dependent; the page treats their absence as a valid
  state.
- Global navigation, footer, theme toggle, and the typographic styling/tags come from
  Features 000 and 002 and are reused rather than redefined here (this feature depends on
  000 and 001).
- Links to external destinations (live sites, repositories) point to third-party
  addresses; opening them is a plain outbound navigation with no tracking added by the
  site (per the project's privacy principle).
