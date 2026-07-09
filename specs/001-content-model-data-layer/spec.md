# Feature Specification: Content Model & Data Layer

**Feature Branch**: `001-content-model-data-layer`

**Created**: 2026-07-08

**Status**: Draft

**Input**: Feature brief: `planning/features/001-content-model-data-layer.md` — define the
typed content model and the data/MDX loading layer so that adding a project, link, or
diary post is a data-only change and never a layout change, and establish `SiteConfig`
as the single source of truth for identity and contact. No page rendering yet.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Adding content is a one-entry, one-file change (Priority: P1)

The owner wants to add a new project or link to the site. To do so, they add a single
typed entry to the appropriate content collection — filling in a known, named set of
fields — and nothing else. They never touch layout or component code. Publishing a
diary post or updating the Now page works the same way: the owner authors one text
document (with prose formatting), drops it in with the site, and it is part of the
content set — no code change and no special redeploy dance.

**Why this priority**: This is the core deliverable and the reason the feature exists.
Without a data-first content model, every content update would risk being a code change,
which defeats the project's central promise that the owner can maintain the site
indefinitely without a developer. It delivers standalone value even before any page
renders it: the content set exists, is well-formed, and is ready for section features to
consume.

**Independent Test**: Add one new project entry, one new link entry, and one new diary
document, each with valid fields, and confirm the content set now includes them and
exposes them to consumers — all without editing any layout or component code.

**Acceptance Scenarios**:

1. **Given** the content model exists, **When** the owner adds one project entry with
   all required fields, **Then** that project becomes part of the queryable project set
   with no other change required.
2. **Given** the content model exists, **When** the owner adds one link entry, **Then**
   that link becomes part of the queryable link set with no layout change.
3. **Given** the content model exists, **When** the owner authors one diary document as
   a single prose-formatted file, **Then** it becomes part of the diary set and is
   available to be published without a code change.
4. **Given** the owner updates the Now content, **When** they edit its single source
   document, **Then** the updated Now content is what consumers receive.

---

### User Story 2 - Malformed content is caught before it ships (Priority: P2)

The owner (or a contributor) adds a content entry that is missing a required field, has
a wrong field type, or is otherwise malformed. Instead of the site rendering broken or
half-empty UI, the problem is surfaced as a build failure with a clear signal about
what is wrong, so it can never reach a live page.

**Why this priority**: This is the safety guarantee that makes the data-first model
trustworthy for a non-developer maintainer. It builds directly on the model from Story 1
— you need the schemas before you can validate against them — and protects every future
content change. Important, but the model must exist first (P1) for this to have anything
to check.

**Independent Test**: Introduce a deliberately malformed entry (missing a required
field / wrong type) and confirm the build fails rather than producing broken output;
then correct the entry and confirm the build passes.

**Acceptance Scenarios**:

1. **Given** a content entry missing a required field, **When** the site is built,
   **Then** the build fails rather than producing a page with missing content.
2. **Given** a content entry with a field of the wrong type, **When** the site is built,
   **Then** the build fails and identifies the offending entry/field.
3. **Given** all content entries are well-formed, **When** the site is built, **Then**
   the build succeeds and every entry is available to consumers.

---

### User Story 3 - One source of truth for identity, and ready-made queries (Priority: P3)

The site's identity and contact details — name, tagline, short bio, social links, email
— are defined exactly once. Every place that shows them (navigation, footer, links page,
contact) draws from that single definition, so changing the email or a social handle in
one spot changes it everywhere consistently. Alongside identity, consumers get a small
set of ready-made ways to retrieve content the way pages need it: only the featured
projects, the diary index ordered newest-first, and a single item looked up by its
human-readable identifier.

**Why this priority**: Single-source identity and the standard queries are what let the
later section features stay thin and consistent, but they are conveniences layered on top
of the core model (P1) and its validation (P2). The site's content is already correct and
addable without them; they make consumption ergonomic and guarantee consistency.

**Independent Test**: Change one identity value (e.g. the email) in its single source and
confirm every consumer reflects the new value; separately, request the featured projects,
the newest-first diary index, and a single entry by its identifier, and confirm each
returns the expected subset/order/item.

**Acceptance Scenarios**:

1. **Given** identity and contact are defined once, **When** that single source changes,
   **Then** every consumer of a changed value reflects it identically, with no other
   edit.
2. **Given** a mix of featured and non-featured projects, **When** the featured query
   runs, **Then** it returns exactly the featured projects.
3. **Given** several diary entries with different dates, **When** the diary index is
   requested, **Then** entries are returned newest-first.
4. **Given** a known human-readable identifier, **When** a single entry is looked up by
   it, **Then** the matching entry is returned, and a lookup for an unknown identifier
   returns nothing rather than an error page.

---

### Edge Cases

- **Duplicate identifiers** — two entries share the same human-readable identifier
  (slug): this MUST be surfaced as a build-time conflict, not resolved silently, since
  an identifier is meant to address exactly one entry.
- **Empty collection** — a collection (e.g. diary) has no entries yet: queries return an
  empty set cleanly rather than failing.
- **Optional fields omitted** — an entry omits an optional field (e.g. project image,
  cover image, repo link): the entry is still valid and consumers treat the field as
  absent rather than broken.
- **Unknown identifier lookup** — a lookup for a non-existent entry returns "not found"
  to the consumer rather than throwing.
- **Content that belongs to a schema but is placed in a component** — a content string
  that fits one of the defined types is hardcoded in layout instead of the data set:
  this is a design smell the model is meant to prevent and MUST be avoidable by having a
  schema field for it.
- **Malformed prose document** — a diary/Now document whose metadata block is missing or
  malformed: treated the same as any invalid entry (build fails), not rendered partially.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The site MUST define a typed content model covering five content types —
  Project, Diary Post, Link, Now, and Site Configuration — each with an authoritative set
  of named fields that all consuming parts of the site reference (rather than redefining
  their own).
- **FR-002**: Projects and links MUST be stored as structured, typed data entries;
  adding one MUST be adding a single entry with no layout or component change.
- **FR-003**: Diary posts and the Now page MUST be authored as individual prose-formatted
  documents (one document per diary post, one for Now) that support rich text content
  alongside a structured metadata block.
- **FR-004**: Every content entry MUST carry the required fields defined for its type;
  the site MUST NOT hardcode, in a layout or component, any content string that belongs
  to one of these types.
- **FR-005**: A content entry that is missing a required field, has a field of the wrong
  type, or is otherwise malformed MUST cause the build to fail rather than rendering
  broken or partial UI.
- **FR-006**: The build MUST reject two entries of the same type that share the same
  human-readable identifier (slug), surfacing the conflict rather than silently picking
  one.
- **FR-007**: Identity and contact information — name, tagline, short bio, social links,
  and email — MUST be defined exactly once in the Site Configuration and reused by every
  consumer (navigation, footer, links page, contact), so a change in one place applies
  everywhere identically.
- **FR-008**: The data layer MUST provide ready-made ways to retrieve content as pages
  need it, at minimum: the featured subset of projects, the diary index ordered
  newest-first, and a single entry of a given type looked up by its human-readable
  identifier.
- **FR-009**: A lookup for an entry that does not exist MUST return a clean "not found"
  result to the consumer rather than raising an error.
- **FR-010**: The complete content set and all its retrieval helpers MUST be resolvable
  at build time, with no reliance on a runtime server, database, or content service.
- **FR-011**: The content types defined here MUST be the single authoritative definition
  imported by later section features; those features MUST NOT redefine the shape of the
  same content.

### Key Entities

- **Project**: A portfolio work item. Attributes: title, human-readable identifier
  (slug), description, role, year, technologies (list), links (live URL and/or
  repository URL), optional image, optional "featured" flag.
- **Diary Post**: A written diary/blog entry authored as a prose document. Attributes:
  title, human-readable identifier (slug), date, excerpt, tags (list), body (rich prose
  content), optional cover image.
- **Link**: An outbound link shown on the links page. Attributes: label, URL, category.
- **Now**: The single "what I'm doing now" statement. Attributes: last-updated marker,
  body (rich prose content).
- **Site Configuration**: The one definition of the site's identity and contact.
  Attributes: name, tagline, short bio, social handles/links, email. Consumed by
  navigation, footer, links page, and contact as the single source of truth.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Adding a new project or link, or publishing a new diary post, is achievable
  by changing content only — zero layout or component files are edited in the process.
- **SC-002**: 100% of content strings that belong to one of the five defined types live
  in the content set, with none hardcoded in a component (verified by spot check).
- **SC-003**: Every one of the five content types has at least one well-formed sample
  entry that is accepted by the build.
- **SC-004**: A deliberately malformed entry (missing required field or wrong type)
  causes the build to fail 100% of the time, and the failure indicates what is wrong.
- **SC-005**: Changing a single identity value (e.g. email or a social handle) in the
  Site Configuration changes it in every consumer, with no other edit — demonstrated
  once consumers exist in later features.
- **SC-006**: The featured-projects query returns exactly the entries marked featured;
  the diary index is returned strictly newest-first; a lookup by identifier returns the
  matching entry, and an unknown identifier returns nothing rather than an error.
- **SC-007**: The full content set and its queries resolve entirely at build time, with
  no server, database, or content API involved.

## Assumptions

- **Technology is pre-decided by the constitution** and not re-litigated here: Next.js
  (App Router) + TypeScript (strict), statically generated. This spec describes the
  observable content-model outcomes, not the stack.
- **Specific MDX/content tooling is an implementation choice deferred to planning.** The
  open question from the brief (e.g. `@next/mdx` vs. a content library such as
  Contentlayer vs. `next-mdx-remote`) is a HOW decision resolved in `/speckit-plan`; this
  spec only requires that prose documents (diary, Now) carry a structured metadata block
  plus rich body content and are validated at build time. "Prose-formatted document" in
  this spec means an MDX file.
- **Actual content values are out of scope** and owner-provided — collected separately in
  `planning/CONTENT.md` (identity, tagline, short bio, socials, email, and the real
  projects/links/posts). This feature delivers the model and at least one sample entry
  per type, not the finished content.
- **Rendering these on pages is out of scope** and owned by later section features
  (Foundation is Feature 000; the section/page features that consume this model follow).
  This feature stops at making a correct, queryable, build-validated content set
  available to those consumers.
- **"Human-readable identifier" means a slug** — a short URL-safe string that addresses
  exactly one entry of its type.
- **Depends on Feature 000 (Foundation & Design System)** being in place as the project
  scaffold this content layer is added to.
