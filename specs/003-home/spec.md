# Feature Specification: Home

**Feature Branch**: `003-home`

**Created**: 2026-07-08

**Status**: Draft

**Input**: User description: "planning/features/003-home.md — The landing page. Within ~10 seconds a stranger should understand Teije is a developer / computer engineer and be able to reach his work, writing, and contact in one click."

## Overview

The Home page is the site's landing page and tone-setter. It gives a first-time
visitor an immediate, confident sense of who Teije is (a computer engineer /
developer) and offers one-click paths to his work, writing, and contact. Its
content previews — a featured project, the most recent diary post, and quick
links — are derived from the same underlying content as their source sections, so
Home never becomes a second place to author content. The page is typographic and
restrained, with no single section (work, writing, contact) visually dominating.

This feature consumes existing content (from the content model) and existing
identity/config; it authors no new content of its own beyond what the owner has
already provided (tagline, short bio).

## Clarifications

### Session 2026-07-09

- Q: When more than one project is marked "featured," which one does Home preview? → A: The featured project with the most recent year; if several share the newest year, the first of those in the content's defined order.
- Q: Which destinations does Home's quick-links block include? → A: All primary sections — Work (Portfolio), Writing (Diary), About, Now, and Contact.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Instantly understand who this is and reach the work (Priority: P1)

A first-time visitor lands on the site with no prior context. Within seconds they
read the name and a one-line identity statement, understand this is a computer
engineer / developer, and can move to the Portfolio in a single click.

**Why this priority**: This is the page's core promise — the "10-second"
first-impression outcome. Without it, nothing else on Home matters. It is the
minimum viable Home page: a hero that identifies the person and a clear entry
point to their work.

**Independent Test**: Load Home as a new visitor. Confirm the name, the identity
tagline, and a clearly prominent link into Portfolio are all visible without
scrolling on a desktop viewport, and that the Portfolio link navigates there in
one click.

**Acceptance Scenarios**:

1. **Given** a visitor loads Home on a desktop viewport, **When** the page
   renders, **Then** the name, the one-line identity tagline, and a prominent
   entry point to Portfolio are all visible above the fold.
2. **Given** the hero is visible, **When** the visitor activates the primary
   entry point, **Then** they arrive at the Portfolio in a single click.
3. **Given** a visitor loads Home on a narrow (~360px) mobile viewport, **When**
   the page renders, **Then** the name, tagline, and Portfolio entry point are all
   present and reachable (the entry point may sit just below the hero rather than
   strictly above the fold).

---

### User Story 2 - Preview and open the latest writing (Priority: P2)

A visitor interested in Teije's writing sees a compact preview of the most recent
diary post on Home and can open that post directly.

**Why this priority**: Writing is one of the two headline areas (alongside work)
and sits on equal footing with it. Surfacing the latest post invites visitors into
the diary without making them hunt for it, but the page is still viable without it.

**Independent Test**: With at least one published diary post present in the
content, load Home and confirm the most recent post's preview (its title, date,
and a short excerpt) appears and links to that exact post.

**Acceptance Scenarios**:

1. **Given** one or more published diary posts exist, **When** Home renders,
   **Then** the preview shows the single most recent post by date.
2. **Given** the latest-post preview is shown, **When** the visitor activates it,
   **Then** they arrive at that post's page.
3. **Given** no diary posts exist yet, **When** Home renders, **Then** the diary
   preview block is absent rather than shown empty or broken.

---

### User Story 3 - Preview featured work and jump to key destinations (Priority: P3)

A visitor (e.g. a prospective employer) sees a compact preview of a featured
project and a small set of quick links to the site's key destinations, letting
them branch to whatever interests them.

**Why this priority**: Featured work and quick links deepen the first impression
and give employers a fast path into representative work, but the P1 Portfolio
entry point already covers the essential "reach the work" need, so this is
additive.

**Independent Test**: With a project marked as featured present in the content,
load Home and confirm a compact featured-project preview appears and links to that
project, and that quick links to the site's key destinations are present.

**Acceptance Scenarios**:

1. **Given** a project is marked as featured, **When** Home renders, **Then** a
   compact preview of a featured project (its title and a short description)
   appears and links through to that project.
2. **Given** no project is marked as featured, **When** Home renders, **Then** the
   featured-project block is absent rather than shown empty or broken.
3. **Given** the quick links are shown, **When** the visitor activates one,
   **Then** they arrive at the corresponding destination.

---

### Edge Cases

- **No diary posts yet**: the diary preview block is omitted entirely; the rest of
  the page remains balanced and complete.
- **No featured project**: the featured-project block is omitted entirely.
- **Neither featured work nor posts exist** (fresh site): Home still delivers a
  complete hero with name, tagline, and the Portfolio entry point — the page never
  looks broken or empty.
- **Long tagline or bio text**: the hero remains legible and does not overflow or
  crowd out the Portfolio entry point.
- **Missing optional fields on a previewed item** (e.g. a project without an
  image, a post without an excerpt): the preview still renders gracefully using the
  fields that are present.
- **Reduced-motion preference**: any hero motion or "subtle way in" cue respects
  the visitor's reduced-motion preference.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Home MUST present a hero containing the owner's name and a one-line
  identity tagline, sourced from the single identity/config source of truth.
- **FR-002**: Home MUST present a clear, prominent entry point to the Portfolio,
  reachable in a single click and visible above the fold on a desktop viewport.
- **FR-003**: Home MUST show a compact preview of a featured project, derived from
  the same project content as the Portfolio (no duplicated or re-authored content).
  When more than one project is marked featured, Home MUST select the one with the
  most recent year; if several share the newest year, it MUST select the first of
  those in the content's defined order (a deterministic choice).
- **FR-004**: Home MUST show a compact preview of the single most recent diary
  post, derived from the same diary content as the Diary section, selected by date.
- **FR-005**: Home MUST provide a set of quick links to the site's primary
  destinations: Work (Portfolio), Writing (Diary), About, Now, and Contact.
- **FR-006**: Each preview and quick link MUST navigate to its corresponding
  source page or item.
- **FR-007**: Home MUST degrade gracefully when a source has no entries: a block
  with no available content (no featured project, no diary posts) MUST be omitted
  entirely rather than shown empty or broken.
- **FR-008**: No single area (work, writing, contact) may visually dominate; the
  areas MUST sit on visually equal footing.
- **FR-009**: Home MUST NOT be a place to author content; all previewed content
  MUST come from the existing content sources so there is a single source of truth.
- **FR-010**: Home's presentation MUST be typographic and restrained, consistent
  with the site's restrained visual design (including light/dark legibility and
  respecting the visitor's reduced-motion preference).
- **FR-011**: Home MUST include a short bio drawn from the single identity/config
  source of truth, presented as supporting context to the hero.

### Key Entities *(include if feature involves data)*

- **Site Identity / Configuration** (read-only consumer): supplies the name,
  one-line tagline, and short bio shown in the hero. Single source of truth reused
  across the site.
- **Project** (read-only consumer): the featured subset supplies the featured-work
  preview. Relevant attributes for the preview: title, short description, link
  target, and a "featured" flag; optional image if present.
- **Diary Post** (read-only consumer): supplies the most-recent-post preview,
  selected by date. Relevant attributes for the preview: title, date, excerpt, and
  link target.
- **Link** (read-only consumer): supplies quick-link destinations to the site's
  key areas.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can identify that this is a computer engineer /
  developer and reach the Portfolio within roughly 10 seconds of landing, in a
  single click.
- **SC-002**: On a desktop viewport, a one-click path to the Portfolio is visible
  without scrolling (above the fold) 100% of the time the page loads.
- **SC-003**: The featured-project and most-recent-post previews render entirely
  from existing content, with zero content re-authored on Home (0 duplicated
  content entries).
- **SC-004**: When a source section has no entries (no featured project, or no
  diary posts), its preview block is absent in 100% of such cases, and the page
  still renders as complete and balanced with no empty or broken regions.
- **SC-005**: No single area occupies disproportionate visual weight — work and
  writing are presented on visually equal footing, verifiable by inspection on both
  desktop and mobile.
- **SC-006**: The page remains legible and its primary paths remain reachable from
  a ~360px mobile viewport up to a wide desktop viewport.

## Assumptions

- **Featured selection**: "featured project" means a project the owner has marked
  as featured. If more than one is marked, Home surfaces the featured project with
  the most recent year (ties broken by content order, first wins — see FR-003); if
  none is marked, the featured block is omitted (no automatic fallback to an
  arbitrary project).
- **Most-recent selection**: "most recent diary post" is the published post with
  the newest date; ties are not expected but would resolve deterministically.
- **Quick links scope**: quick links point to the site's primary destinations —
  Work (Portfolio), Writing (Diary), About, Now, and Contact (see FR-005); the full
  profile/social link listing lives on the dedicated Links page and is not
  duplicated in full on Home.
- **"Subtle way in"**: the "subtle way in" from the source brief is satisfied by
  the prominent Portfolio entry point (optionally paired with a restrained scroll
  cue); it is a design affordance, not a separate feature.
- **Content availability**: the tagline and short bio are owner-provided and
  already captured in the identity/config source; this feature does not author
  them.
- **Above-the-fold definition**: "above the fold on desktop" is assessed against a
  typical desktop viewport height; on mobile the entry point may sit immediately
  below the hero.
- **Depends on** the content model and data layer (Feature 001) for Project and
  Diary Post content and on the foundation/design system (Feature 000) for layout
  and visual tokens; it also surfaces previews whose full listings live in the
  Portfolio (Feature 006) and Diary (Feature 007) features.
