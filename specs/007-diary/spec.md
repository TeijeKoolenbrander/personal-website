# Feature Specification: Diary

**Feature Branch**: `007-diary`

**Created**: 2026-07-08

**Status**: Draft

**Input**: Feature brief: `planning/features/007-diary.md` — a public "diary" blog Teije can
grow indefinitely: a chronological index (`/diary`) listing posts newest-first with title,
date, and excerpt, and rich individual post pages (`/diary/[slug]`) rendering headings,
images, code, and embeds. Each post is authored as one MDX file and statically generated
via `generateStaticParams`; publishing a post is adding one file with no layout changes.
Optional tags/categories and reading time. Explicit non-goals (SPEC §1, §4.4): no RSS, no
comments/guestbook, no newsletter.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Browse posts newest-first (Priority: P1)

A reader visits the Diary and sees the posts laid out as a chronological list, newest at
the top. Each entry shows enough to decide what to read: its title, its date, and a short
excerpt. From the list the reader can tell at a glance what has been written and how
recently, and pick a post to open.

**Why this priority**: This is the front door of the section and its standalone value.
Even with nothing else, a reader who can see every post's title, date, and excerpt in
reverse-chronological order has the core deliverable — an overview of the writing. Every
other story depends on this index existing.

**Independent Test**: Open `/diary` and confirm all published posts appear as a list
ordered by date newest-first, each showing its title, date, and excerpt, with no post
missing any of those.

**Acceptance Scenarios**:

1. **Given** a reader on `/diary`, **When** the page renders, **Then** all published posts
   are shown in a single chronological list.
2. **Given** posts with different dates, **When** the index renders, **Then** they appear
   ordered by date with the most recent first.
3. **Given** each entry in the list, **When** the reader reads it, **Then** its title,
   date, and one-line excerpt are all visible.
4. **Given** the index on a narrow (~360px) screen through to a wide desktop, **When** it
   renders, **Then** the list reflows cleanly with no horizontal scrolling or layout
   breakage.

---

### User Story 2 - Read a full post with rich content (Priority: P1)

A reader opens a post from the index and lands on its own page, which presents the full
written content. Rich elements author in the post — headings, images, code blocks, and
embeds — all render correctly and are styled consistently with the rest of the site, so
the post reads as a finished piece of writing rather than raw text.

**Why this priority**: A blog with an index but no readable posts delivers nothing; the
post page is the other half of the minimum viable Diary. It is co-critical with the index
(P1): together they are the smallest thing that is genuinely a working blog.

**Independent Test**: From the index, open a post and confirm its page shows the full
content with headings, images, code, and any embeds rendered and styled per the design
system, not as unformatted markup.

**Acceptance Scenarios**:

1. **Given** a post listed on the index, **When** the reader activates it, **Then** they
   navigate to that post's own page at a stable per-post address.
2. **Given** a post page, **When** it renders, **Then** the full body content is shown with
   headings, images, code blocks, and embeds correctly rendered.
3. **Given** the rendered rich content, **When** the reader reads it, **Then** it is styled
   consistently with the site's typographic design system in both light and dark themes.
4. **Given** an image or a heavy embed in a post, **When** the page loads, **Then** the
   image is lazy-loaded with meaningful alt text and any heavy embed does not block first
   paint.

---

### User Story 3 - Publish a post by adding one file (Priority: P2)

The owner writes a new post as a single MDX file and drops it in with the others. On the
next build the post appears — a new entry on the index in the correct chronological
position and a new post page at its own address — with no changes to layout or component
code and no per-post wiring.

**Why this priority**: Frictionless publishing is the reason the section is authored as
one file per post, and it is what lets Teije grow the blog indefinitely without a
developer. It builds on the index (P1) and post page (P2) already existing; it is about
how content is added, not a new reader-facing surface.

**Independent Test**: Add a new MDX post file, rebuild, and confirm a new index entry and a
new post page are produced automatically, with zero edits to layout or components.

**Acceptance Scenarios**:

1. **Given** a new MDX post file added to the posts source, **When** the site is built,
   **Then** a new post page is statically generated at that post's own address.
2. **Given** the same new file, **When** the index renders, **Then** the new post appears
   in its correct chronological position with its title, date, and excerpt.
3. **Given** the addition of that post, **When** it is published, **Then** no layout or
   component code required changes — it is a content-only addition.

---

### User Story 4 - Scan and filter by tag or reading time (Priority: P3)

A reader browsing the index gets light optional cues that help them choose what to read: a
post may show its tags/categories, and an entry may show an estimated reading time. These
are enhancements to the scan experience, present when provided and absent gracefully when
not.

**Why this priority**: Tags and reading time are explicitly optional in the brief — the
Diary is complete without them. They depend on the index (P1) already being in place and
add polish rather than core function, so they come last.

**Independent Test**: For a post with tags, confirm its tags render on the index and/or
post; for a post without tags, confirm no empty tag region appears; confirm reading time,
when shown, is present per entry and its absence breaks nothing.

**Acceptance Scenarios**:

1. **Given** a post that declares tags/categories, **When** it renders, **Then** its tags
   are displayed.
2. **Given** a post with no tags, **When** it renders, **Then** no empty or broken tag
   region is shown.
3. **Given** reading time is enabled, **When** an index entry renders, **Then** it shows an
   estimated reading time; **When** it is not enabled, its absence causes no layout gap.

### Edge Cases

- **Empty section at launch**: The Diary MUST NOT render as a broken or blank section. At
  least the launch starter post(s) exist so the index is non-empty; the index MUST also
  degrade gracefully to an "empty" state if all posts were removed.
- **Placeholder starter content**: `planning/CONTENT.md` §5 currently holds one
  lorem-ipsum placeholder post to be replaced or deleted before launch. The Diary MUST
  render correctly with whatever posts are present, and swapping/removing that post MUST be
  a content-only change.
- **Post with no tags / no cover image**: Tags and cover images are optional per post; a
  post lacking either MUST render cleanly with no empty tag region and no broken image
  slot.
- **Malformed or incomplete post front matter**: A post missing a required field (e.g.
  title or date) should fail loudly at build rather than silently produce a broken index
  entry or an untitled/undated page.
- **Long titles / long excerpts / many tags**: A long title, long excerpt, or a large
  number of tags MUST wrap or truncate gracefully without breaking the index entry or the
  layout.
- **Posts sharing a date**: Two posts with the same date MUST both list without error in a
  stable, deterministic order.
- **Duplicate or colliding slugs**: Two posts that would resolve to the same address MUST
  be detected rather than silently overwriting one another.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: The Diary index (`/diary`) MUST present all published posts as a chronological
  list ordered by date, most recent first.
- **FR-002**: Each index entry MUST display the post's title, its date, and a short excerpt.
- **FR-003**: Each index entry MUST link to its post's own page at a stable per-post
  address (slug).
- **FR-004**: Each post page (`/diary/[slug]`) MUST render the full post body with rich
  content — headings, images, code blocks, and embeds — correctly rendered.
- **FR-005**: All rendered post content MUST be styled consistently with the site's
  typographic design system and MUST be legible in both light and dark themes.
- **FR-006**: Images within posts MUST be lazy-loaded and carry meaningful alt text; any
  heavy third-party embed MUST be lazy / click-to-load and MUST NOT block first paint.
- **FR-007**: Each post MUST be authored as a single MDX file (one file per post) and
  statically generated at build via per-slug static generation, so no server runtime,
  database, or content API is introduced.
- **FR-008**: Adding a new MDX post file MUST produce a new post page and a new index entry
  automatically on the next build, with no layout or component code changes required.
- **FR-009**: Each post MUST support optional tags/categories; when provided they are
  displayed, and when absent no empty or broken tag region is shown.
- **FR-010**: The index MUST support an optional per-entry reading-time estimate; its
  presence or absence MUST not break the layout.
- **FR-011**: Each post MUST support an optional cover image; when absent the post and its
  index entry MUST render cleanly with no broken or empty image slot.
- **FR-012**: The Diary MUST provide per-post sharing metadata — a per-page title, meta
  description, and Open Graph / social-card data derived from the post.
- **FR-013**: The Diary MUST be reachable from the global primary navigation and render as
  statically generated pages.
- **FR-014**: The Diary MUST NOT provide an RSS feed, comments/guestbook, or newsletter
  (explicit v1 non-goals), and MUST NOT rely on any backend, database, or authenticated
  area.
- **FR-015**: At least the launch starter post(s) MUST exist so the section is not empty at
  launch; the index MUST also handle an empty set of posts gracefully.

### Key Entities *(include if feature involves data)*

- **DiaryPost**: A single blog post authored as one MDX file. Key attributes: title, date,
  excerpt, a stable slug (its address), optional tags/categories, optional cover image
  (with alt text), an optional derived reading-time estimate, and the rich MDX body.
- **Diary index**: The reverse-chronological collection of all published DiaryPosts,
  surfaced at `/diary`. An empty collection is a valid, first-class state.
- **Post page**: The statically generated page for a single DiaryPost, addressed by its
  slug, rendering the full body plus its per-post sharing metadata.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: A reader can, from `/diary`, see every published post's title, date, and
  excerpt without opening anything — 100% of index entries show all three.
- **SC-002**: Posts on the index appear in strict newest-first date order — 0 entries out
  of chronological sequence.
- **SC-003**: 100% of index entries link to a working post page, and 0 links resolve to a
  missing or broken page.
- **SC-004**: On a post page, 100% of authored rich elements (headings, images, code,
  embeds) render as formatted content rather than raw markup, styled correctly in both
  light and dark themes.
- **SC-005**: Every image in a post has non-empty, meaningful alternative text (0 images
  without alt text) and does not block the page's first paint.
- **SC-006**: Publishing a new post is achievable by adding a single MDX file, with zero
  changes to layout or component code, and the post appears on both the index and its own
  page after a build.
- **SC-007**: The index and post pages render without horizontal scrolling or layout
  breakage at every viewport from ~360px wide up to wide desktop.
- **SC-008**: The Diary contains no RSS feed, no comments, and no newsletter, and requires
  no backend/auth to serve any page.

## Assumptions

- The Diary lives at `/diary` with per-post pages at `/diary/[slug]` (SPEC §4.4) and is the
  corresponding item in the global primary navigation, reused from Feature 002 rather than
  redefined here.
- Post content comes from `planning/CONTENT.md` §5, authored as MDX files (one per post),
  per the typed `DiaryPost` model (Feature 001, SPEC §7). The current starter is a single
  lorem-ipsum placeholder post ("Lorem Ipsum — First Post", 2026-07-08, tag "placeholder")
  expected to be replaced or deleted before launch as a content-only change. This feature
  covers the section and post-page behavior, not the final copy.
- The MDX tooling/pipeline decision is inherited from Feature 001 (resolved at build); this
  spec is agnostic to which MDX toolchain renders the posts.
- Reading time, tags/categories, and cover images are optional per post; their absence is a
  valid, first-class state the Diary handles gracefully.
- Global navigation, footer, theme toggle, and the typographic styling come from Features
  000 and 002 and are reused rather than redefined here (this feature depends on 000 and
  001).
- Embeds and any external media referenced by a post point to third-party addresses; per
  the project's privacy principle they are click-to-play / lazy and add no visitor tracking
  by the site.
- "Published" is assumed to mean present in the posts source; a formal draft/unpublished
  workflow is not required for v1 unless later specified.
