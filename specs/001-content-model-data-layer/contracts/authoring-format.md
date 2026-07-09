# Contract: Content Authoring Format

**Feature**: `001-content-model-data-layer`

The owner-facing contract: how to add each kind of content. Adding content means adding
**one entry or one file** — never editing layout or components (Principle I). Anything
here that violates its schema fails the build with a message pointing at the offending
field/entry.

## Add a project — one entry in `content/projects.ts`

```ts
{
  title: 'Live Chess Analysis',
  slug: 'live-chess-analysis',        // kebab-case, unique
  description: 'Live analysis of chess positions.',
  role: 'Solo developer',
  year: 2026,                          // integer 2000–2100
  tech: ['TypeScript', 'React'],       // may be []
  links: { repo: 'https://github.com/TeijeKoolenbrander/Live-Chess-Analysis' }, // live? / repo? both optional
  // image: '/images/projects/live-chess.png',  // optional
  featured: true,                      // optional, default false
}
```

## Add a link — one entry in `content/links.ts`

```ts
{ label: 'GitHub', url: 'https://github.com/TeijeKoolenbrander/', category: 'dev' }
// category ∈ 'dev' | 'social' | 'listening'
```

## Publish a diary post — one file `content/diary/<slug>.mdx`

Filename (without `.mdx`) is the slug (kebab-case, unique). Frontmatter block, then MDX
body (headings, images, code, links all fine):

```mdx
---
title: First Post
date: 2026-07-08          # YYYY-MM-DD, must be a real date
excerpt: A short one-line summary for the index.
tags: [placeholder]      # may be []
# coverImage: /images/diary/first.png   # optional
---

Body content in **MDX**. Headings, code fences, images, links…

## A heading

More prose.
```

## Update the Now page — edit `content/now.mdx`

```mdx
---
updated: 2026-07-08      # YYYY-MM-DD "last updated" marker
---

What I'm focused on right now…
```

## Set identity & contact — edit `content/site.ts` (single source of truth)

```ts
export const siteConfig = {
  name: 'Teije X. W. Koolenbrander',
  tagline: 'Computer Engineer & Ex-Swimmer',
  shortBio: 'Computer engineering student and swimmer…',
  email: 'teijekool@gmail.com',           // valid email
  socials: {                               // each optional; omit unused
    github: 'https://github.com/TeijeKoolenbrander/',
    linkedin: 'https://www.linkedin.com/in/teije-koolenbrander-359759263/',
    instagram: 'https://www.instagram.com/tkoolenbrander/',
    spotify: 'https://open.spotify.com/user/31iortitby7776a52zxl6zz4lnru',
    netease: 'https://music.163.com/#/user/home?id=2139063693',
  },
}
```

## What fails the build (so it never reaches a live page)

- A missing or empty **required** field (e.g. a project with no `role`).
- A field of the **wrong type** (e.g. `year: "2026"` as a string).
- A malformed **URL** or **email**, or a **date** that isn't `YYYY-MM-DD`/real.
- A **slug** that isn't kebab-case, or two entries of the same type sharing a slug.
- A diary/Now file with a missing or malformed **frontmatter** block.
