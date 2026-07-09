# Feature Specification: Global Navigation & Footer

**Feature Branch**: `002-global-nav-footer`

**Created**: 2026-07-08

**Status**: Draft

**Input**: Feature brief: `planning/features/002-global-nav-footer.md` — the persistent
chrome present on every page: a global primary navigation and a footer with secondary
links and social icons, all driven by `SiteConfig`. Includes active-route indication,
responsive/mobile behavior, keyboard accessibility, and placement of the theme toggle
from Feature 000.

## Clarifications

### Session 2026-07-09

- Q: What identity text should the footer show from `SiteConfig`? → A: The owner's name
  only (linking Home) alongside the secondary links and social icons — no short bio in
  the footer.
- Q: Should social/profile links open in a new browser tab or the same tab? → A: A new
  tab, with safe external-link attributes, keeping the visitor on the site.
- Q: Besides the five primary nav items, should the header include a name/wordmark? → A:
  Yes — the header shows the owner's name/wordmark (from `SiteConfig`) linking Home, in
  addition to the nav items; it is distinct from the equal-footing primary items.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Reach any primary section from anywhere (Priority: P1)

Wherever a visitor is on the site, a persistent primary navigation lets them jump to any
of the main sections — Home, About, Portfolio, Diary, Contact — in a single click. The
header also carries the owner's name/wordmark, which links back to Home. The navigation
makes clear which section they are currently in. No single section looks more important
than the others; they sit on equal footing.

**Why this priority**: This is the core deliverable and the reason the feature exists —
the site is only usable as a connected whole once every page can reach every other main
section. It delivers standalone value: a visitor who lands on any page can orient
themselves and move freely, even before the footer or mobile refinements exist.

**Independent Test**: From several different pages, confirm all five primary items are
present and each links to the correct section, and that the item for the current section
is visibly marked as active while the others are visually equal.

**Acceptance Scenarios**:

1. **Given** a visitor on any page, **When** they view the primary navigation, **Then**
   it shows exactly the five primary items — Home, About, Portfolio, Diary, Contact —
   and each links to its correct destination.
2. **Given** a visitor on a given section, **When** the navigation renders, **Then** the
   item for the current section is indicated as active and the others are not.
3. **Given** a visitor on a nested route within a section (e.g. an individual diary
   post), **When** the navigation renders, **Then** that section's item is still marked
   active.
4. **Given** the primary navigation, **When** it is inspected, **Then** no single item is
   visually emphasized above the others (equal footing).
5. **Given** the header, **When** it renders, **Then** it shows the owner's name/wordmark
   (from central configuration) linking to Home, distinct from the five primary items.

---

### User Story 2 - A data-driven footer with secondary links and socials (Priority: P2)

Every page ends in a persistent footer that shows the owner's name (linking Home) and
gathers the secondary destinations — Now and Links — together with the owner's social
profile icons. The name, social icons, and their destinations come entirely from the
site's central configuration, so that adding, changing, or removing a social profile in
that one place updates the footer everywhere with no other edits. The social links open
in a new tab so the visitor keeps their place on the site.

**Why this priority**: The footer completes the site's chrome and surfaces the secondary
pages and profiles that the primary nav intentionally leaves out. It builds on the
already-usable primary nav (P1) and proves the single-source-of-truth principle for
identity and socials.

**Independent Test**: Confirm the footer appears on every page with working Now and Links
destinations and a set of social icons that exactly matches the profiles defined in the
central configuration; then add or remove a social profile in that configuration and
confirm the footer reflects the change with no layout edits.

**Acceptance Scenarios**:

1. **Given** any page, **When** it renders, **Then** the footer is present and shows the
   owner's name (from central configuration, linking Home) and the secondary links Now
   and Links, each pointing to the correct destination.
2. **Given** the site's central configuration lists a set of social profiles, **When**
   the footer renders, **Then** it displays exactly those profiles as social icons, each
   linking to the configured destination, and no others.
3. **Given** the owner adds or removes a social profile in the central configuration,
   **When** the footer is rebuilt, **Then** the corresponding icon appears or disappears
   with no other changes required.
4. **Given** a social profile is omitted from the configuration, **When** the footer
   renders, **Then** no empty slot or broken icon is shown for it.
5. **Given** any social profile link, **When** a visitor activates it, **Then** it opens
   the destination profile in a new browser tab with safe external-link attributes.

---

### User Story 3 - Usable on mobile and by keyboard (Priority: P3)

A visitor on a small phone (~360px wide) gets navigation that collapses cleanly into a
compact form and remains fully usable, without overflow or overlap; on wider screens it
expands. A keyboard-only visitor can reach and operate every part of the chrome —
including any collapsed mobile menu and every footer link — with a visible focus
indicator, and the chrome uses proper navigation landmarks.

**Why this priority**: Responsive and accessible behavior is required for launch quality,
but it refines chrome that is already functional (P1) and complete (P2). Grouping it last
lets the navigation and footer be proven first, then hardened for small screens and
keyboard/assistive use.

**Independent Test**: Resize from ~360px to a wide desktop and confirm the navigation
collapses and expands cleanly with no horizontal scroll or overlap; then, using only the
keyboard, open any collapsed menu and reach every navigation and footer control with a
visible focus state.

**Acceptance Scenarios**:

1. **Given** a ~360px-wide viewport, **When** the chrome renders, **Then** the primary
   navigation collapses into a compact/menu form and remains fully usable with no
   horizontal scrolling or overlapping elements.
2. **Given** a wide-desktop viewport, **When** the chrome renders, **Then** the primary
   navigation is shown in its expanded form.
3. **Given** a collapsed mobile menu, **When** a visitor opens it, **Then** all primary
   items are reachable and operable, and the menu can be opened and closed by keyboard.
4. **Given** a keyboard-only visitor, **When** they tab through the chrome, **Then**
   every navigation and footer control is reachable and shows a visible focus state.
5. **Given** assistive technology, **When** the chrome is inspected, **Then** the primary
   navigation and footer are exposed as proper navigation landmarks.

---

### Edge Cases

- **A social profile is missing from the configuration** → its icon simply does not
  render; no empty slot, placeholder, or broken link appears.
- **The configuration lists no social profiles at all** → the footer still renders its
  secondary links without a socials cluster, rather than breaking.
- **Current page is a secondary page (Now or Links)** not present in the primary nav →
  no primary item is falsely marked active; the footer still functions normally.
- **Viewport narrower than ~360px** → the chrome still reflows or scrolls without clipped
  labels, overlap, or a broken menu.
- **Scripting unavailable** → all navigation and footer links remain reachable and
  functional; the mobile menu degrades to accessible links rather than becoming a dead
  control.
- **Long identity text or many social icons** → the footer wraps gracefully on small
  screens without overflow.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: A persistent primary navigation MUST appear on every page, presenting
  exactly five items — Home, About, Portfolio, Diary, Contact — each linking to its
  correct section.
- **FR-002**: The primary navigation MUST indicate the visitor's current section as
  active, including when they are on a nested route within that section, and MUST mark
  only one section active at a time.
- **FR-003**: No single primary navigation item MUST be visually emphasized above the
  others — the primary sections sit on equal footing.
- **FR-004**: A persistent footer MUST appear on every page, presenting the secondary
  destinations Now and Links, each linking to its correct page.
- **FR-005**: The footer MUST display the owner's social profiles as icons, and the set
  shown MUST be derived entirely from the site's central configuration — exactly the
  profiles defined there, each linking to the configured destination, and no others.
- **FR-006**: Adding, changing, or removing a social profile in the central configuration
  MUST update the footer accordingly with no layout or component edits; no social,
  identity, or contact URL may be hardcoded in the chrome.
- **FR-007**: The chrome MUST place the theme toggle (provided by Feature 000) within the
  header/navigation region; this feature positions the toggle but does not implement it.
- **FR-008**: The primary navigation MUST be responsive — collapsing into a compact/menu
  form on narrow viewports (usable from ~360px wide) and expanding on wider viewports —
  without horizontal scrolling or overlapping elements at any width up to wide desktop.
- **FR-009**: The entire chrome, including any collapsed mobile menu and all footer links,
  MUST be fully operable by keyboard with a visible focus indicator, and MUST expose the
  primary navigation and footer as semantic navigation landmarks.
- **FR-010**: When a social profile is absent from the configuration, the footer MUST omit
  it entirely without leaving an empty slot, placeholder, or broken link.
- **FR-011**: The footer MUST show the owner's name (sourced from the central
  configuration) linking to Home; it MUST NOT show the short bio. Any identity text in the
  chrome MUST come from the central configuration rather than being hardcoded.
- **FR-012**: Social/profile links MUST open the destination in a new browser tab, using
  safe external-link attributes so the visitor keeps their place on the site.
- **FR-013**: The header MUST include the owner's name/wordmark (sourced from the central
  configuration) linking to Home, in addition to the primary navigation items; this
  wordmark is distinct from the five equal-footing primary items and MUST NOT count as
  emphasizing any one section.

### Key Entities

- **SiteConfig**: the single source of truth for the owner's identity and social profiles
  (name, short bio, socials, email); the footer's social icons and any identity text are
  read from it. (Owned by Feature 001; consumed here.)
- **Primary Navigation Item**: one primary destination — a label paired with its section
  route — rendered on equal footing with the others (Home, About, Portfolio, Diary,
  Contact).
- **Secondary Navigation Item**: a footer destination not carried in the primary nav —
  Now and Links.
- **Social Link**: a single social profile drawn from `SiteConfig` — a platform identity
  paired with its profile URL — rendered in the footer as an icon.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: From any page on the site, a visitor can reach each of the five primary
  sections in a single click.
- **SC-002**: On 100% of primary-section pages (including nested routes), the current
  section is the only navigation item marked active.
- **SC-003**: The footer's social icons exactly match the set of profiles defined in the
  central configuration; adding or removing one profile there changes the footer with no
  other edits and leaves no empty slot.
- **SC-004**: The chrome renders with no horizontal scrolling and no overlap across the
  full range from 360px to at least 1920px viewport width, and the navigation collapses
  and expands cleanly across that range.
- **SC-005**: The entire chrome is operable using only the keyboard — every navigation and
  footer control, and any mobile menu, is reachable, operable, and shows a visible focus
  state.
- **SC-006**: In a visual review, no primary navigation item is weighted above the others
  (equal footing).
- **SC-007**: Zero social, identity, or contact URLs are hardcoded in the chrome — a spot
  check finds all of them sourced from the central configuration.

## Assumptions

- **Depends on Feature 000 and Feature 001**: the reusable page shell and header region
  (with the theme toggle) come from Feature 000; the typed `SiteConfig` and `Link` data
  that drive the footer come from Feature 001. This feature places and populates the
  chrome within that shell.
- **The theme toggle lives in the header/navigation region**, consistent with Feature
  000's shell, and is only positioned here — its implementation is out of scope.
- **The primary nav is Home · About · Portfolio · Diary · Contact**, and the secondary
  footer nav is Now · Links, per the information architecture (SPEC §3). Now and Links are
  intentionally kept out of the primary nav.
- **The current social set is GitHub, LinkedIn, Instagram, Spotify, and NetEase** (per
  `planning/CONTENT.md` §2), but the exact set is determined at build time by whatever
  `SiteConfig` defines — this spec does not fix the list.
- **The footer shows the owner's name (linking Home)** from `SiteConfig`, not the short
  bio; its primary content is the secondary links (Now, Links) and social icons.
  (Clarified 2026-07-09.)
- **The header includes the owner's name/wordmark** (from `SiteConfig`) linking Home, in
  addition to the five primary nav items and the theme toggle. (Clarified 2026-07-09.)
- **External social/profile links open in a new tab** with safe external-link attributes,
  following accessible link conventions; no tracking or third-party scripts are introduced
  (privacy by default). (Clarified 2026-07-09.)
- **Out of scope for this feature** (owned elsewhere): the destination pages themselves
  (Features 003–010), the theme toggle implementation (Feature 000), and the content
  values behind `SiteConfig`/links (owner-provided, Feature 001 / `planning/CONTENT.md`).
- **Technology is pre-decided by the constitution** and not re-litigated here; this spec
  describes observable outcomes, not the stack.
