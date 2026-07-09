# Feature Specification: About

**Feature Branch**: `004-about`

**Created**: 2026-07-08

**Status**: Draft

**Input**: Feature brief: `planning/features/004-about.md` — a longer-form About page
telling the computer-engineering (and swimming) story in Teije's own voice. Includes a
longer bio, an optional portrait, a short "what I'm about" values/interests note, and
outbound links onward to Now, Links, and Contact. Presented as a single readable text
column (SPEC §4.2, §6). Explicit non-goals: a CV page and a contact form.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Get a genuine sense of the person (Priority: P1)

A curious visitor opens the About page and reads a longer-form bio written in Teije's own
voice — the computer-engineering story, and the swimming story — and comes away with a
genuine sense of the person rather than a résumé. The text is presented as a single,
comfortable-to-read column so nothing competes for attention with the writing.

**Why this priority**: This is the reason the page exists and its standalone value. Even
with nothing else on the page, a visitor who lands here and reads the bio has received
the core deliverable: a real, human impression of who Teije is. Everything else on the
page supports this.

**Independent Test**: Open the About page and confirm the longer-form bio renders as a
single readable text column, in the owner's voice, and reads as a personal narrative
rather than a list of credentials or a CV.

**Acceptance Scenarios**:

1. **Given** a visitor on the About page, **When** the page renders, **Then** a
   longer-form bio is shown as a single readable text column.
2. **Given** the bio content, **When** a visitor reads it, **Then** it presents a
   personal narrative (the computer-engineering and swimming story) rather than a
   résumé/CV-style list of credentials.
3. **Given** the page on a narrow (~360px) screen through to a wide desktop, **When** it
   renders, **Then** the text remains a single, comfortably readable column at every
   width.

---

### User Story 2 - Move onward to Now, Links, or Contact (Priority: P2)

Having read about Teije, the visitor wants to go deeper or reach out. The About page
offers clear outbound links onward to the Now page, the Links hub, and Contact, so the
visitor can continue their journey without hunting through the global chrome.

**Why this priority**: The page's job is not just to inform but to route an interested
visitor onward. It builds on the bio (P1) — a reader who is now engaged is given the
obvious next steps. It delivers value independently: even before a portrait or values
note exists, the links make the page a connected part of the site.

**Independent Test**: On the About page, confirm that links to Now, Links, and Contact
are present and each navigates to the correct destination.

**Acceptance Scenarios**:

1. **Given** a visitor on the About page, **When** the page renders, **Then** outbound
   links to Now, Links, and Contact are all present.
2. **Given** each of those outbound links, **When** the visitor activates it, **Then**
   it navigates to the correct corresponding destination.

---

### User Story 3 - See a "what I'm about" note and (optional) portrait (Priority: P3)

The visitor sees a short "what I'm about" note — a few values or interests — that adds
colour beyond the narrative, and, if provided, a portrait photo that puts a face to the
story. The portrait is optional: when it is not provided, the page still reads well
without an empty slot or broken image.

**Why this priority**: These enrich the page but are not required for it to deliver its
core value. The values note and portrait deepen the personal impression; the portrait in
particular is explicitly optional in the brief, so the page must be complete and correct
whether or not it is present.

**Independent Test**: Confirm the short "what I'm about" note renders; then verify the
page renders correctly both with a portrait present (shown with meaningful alt text and
lazy-loaded) and with no portrait provided (no empty slot or broken image).

**Acceptance Scenarios**:

1. **Given** a visitor on the About page, **When** the page renders, **Then** a short
   "what I'm about" note of values or interests is shown.
2. **Given** a portrait photo is provided, **When** the page renders, **Then** the
   portrait is displayed with meaningful alt text and is lazy-loaded.
3. **Given** no portrait photo is provided, **When** the page renders, **Then** the page
   still reads well with no empty slot, placeholder gap, or broken image.

---

### Edge Cases

- **Placeholder content at build time**: The long bio and "what I'm about" note currently
  hold placeholder (lorem ipsum) text in the content source. The page MUST render
  correctly with whatever content is present, and the placeholder MUST be replaceable as
  a content-only change (no layout edits) before launch.
- **No portrait provided**: Portrait is optional — see User Story 3. The page must not
  reserve a broken or empty visual slot when it is absent.
- **Very long bio**: The bio may span several paragraphs. Long content MUST remain
  readable in the single column without breaking the layout.
- **A destination not yet built**: If Now, Links, or Contact is not yet available, the
  About page still presents the onward links to their intended destinations; broken or
  placeholder destinations are a sequencing concern, not a reason to omit the links.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The About page MUST present a longer-form bio in the owner's voice covering
  the computer-engineering and swimming narrative.
- **FR-002**: The About page MUST present the bio as a single readable text column
  (per SPEC §6 layout), with no competing multi-column or grid layout for the text.
- **FR-003**: The About page MUST present a short "what I'm about" note of values or
  interests, distinct from the longer bio.
- **FR-004**: The About page MUST present outbound links to Now, Links, and Contact, each
  navigating to its correct destination.
- **FR-005**: The About page MUST support an optional portrait photo; when a portrait is
  provided it MUST be displayed with meaningful alt text and MUST be lazy-loaded.
- **FR-006**: When no portrait is provided, the About page MUST render correctly with no
  empty slot, placeholder gap, or broken image.
- **FR-007**: The bio and "what I'm about" text MUST be sourced from content data/files
  (per the project's content-as-data principle), so updating them is a content-only
  change requiring no layout code changes.
- **FR-008**: The About page MUST NOT include a CV page or CV-style credentials listing
  (explicit non-goal), and MUST NOT include a contact form (contact is a separate
  feature; email and socials only).
- **FR-009**: The About page MUST be reachable from the global primary navigation as the
  "About" section and render as a statically generated page.

### Key Entities *(include if feature involves data)*

- **About content**: The page's editable text — the longer-form bio and the short "what
  I'm about" values/interests note — held as content data/files separate from layout.
- **Portrait**: An optional image with associated alternative text, representing Teije;
  absence is a valid, first-class state.
- **Onward links**: The set of outbound destinations surfaced on the page — Now, Links,
  and Contact — each with a label and a destination.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A first-time visitor can read the full bio and reach any of the three
  onward destinations (Now, Links, Contact) from the About page in a single click each,
  without using the global navigation.
- **SC-002**: 100% of the onward links (Now, Links, Contact) resolve to their correct
  destinations.
- **SC-003**: The bio renders as a single readable column with no horizontal scrolling or
  layout breakage at every viewport from ~360px wide up to wide desktop.
- **SC-004**: When present, the portrait has non-empty, meaningful alternative text (0
  images without alt text) and does not block the page's first paint.
- **SC-005**: The bio and "what I'm about" text can be replaced entirely by editing
  content only, with zero changes to layout or component code.
- **SC-006**: The page contains no CV/credentials listing and no contact form.

## Assumptions

- The About page lives at the `/about` route and is the "About" item in the global
  primary navigation (SPEC §3).
- Bio, "what I'm about", and portrait content come from `planning/CONTENT.md` §3 (and the
  project's content data layer, Feature 001). The current content is placeholder lorem
  ipsum and is expected to be replaced before launch; this feature covers the page, not
  the final copy.
- The portrait is expected to be provided (CONTENT.md §3 marks it "yes", asset TBD in
  §8), but the page treats it as optional and must handle its absence gracefully.
- Global navigation, footer, theme toggle, and the single-column typographic styling come
  from Features 000 and 002 and are reused rather than redefined here (this feature
  depends on 000, 001, 002).
- The onward links point to Now (Feature 008), Links (009), and Contact (010); those
  destinations may be built after this page, but the links reference their intended
  routes now.
- "What I'm about" is shown as its own short section on the same page, not a separate
  route.
