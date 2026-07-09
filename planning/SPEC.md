# Personal Website — Specification

**Owner:** Teije Koolenbrander
**Status:** Draft v3
**Last updated:** 2026-07-08

> Placeholders marked `‹TODO›` need your input before build. Content answers (bio,
> projects, links, etc.) are collected in `planning/CONTENT.md`.
>
> **v3 change:** the site is no longer framed around music. The dedicated Music
> section/route was dropped; Spotify/NetEase remain only as personal profile links
> on `/links` and `/contact`. Design direction updated to black & white + a single
> blue accent + Times New Roman (see §6).

---

## 1. Overview

A personal hub and identity site — one place that represents Teije as a **computer
engineer and developer**. Professional/dev work, writing, and contact sit together;
no single section dominates. The site should feel like *a person*, not a product.

### Goals
- Give a visitor a clear, quick sense of who you are and what you build.
- Present professional/dev work credibly enough to land opportunities.
- Host a public blog ("diary") you can update over time.
- Collect all your links and contact channels in one canonical place.

### Non-goals (v1)
- E-commerce / selling anything directly.
- Accounts, logins, or any authenticated area.
- Comments/guestbook, newsletter, photography gallery, CV page, RSS — explicitly
  out of scope to keep it lean (revisit later).

### Success looks like
- A stranger lands on the home page and within ~10 seconds knows you're a
  developer / computer engineer and can reach your work, writing, and contact in
  one click.
- You can publish a new diary post by adding one file, no redeploy friction.

---

## 2. Audience

| Audience | What they want | Primary path |
|---|---|---|
| Potential employers/clients | Judge your dev work and professionalism | Home → Portfolio → Contact |
| Peers / friends / curious visitors | Get a sense of you, read your writing | Home → About / Diary |

---

## 3. Information architecture

```
/                 Home (landing / overview)
/about            About
/portfolio        Portfolio (professional / dev work)
/diary            Diary index (blog list)
/diary/[slug]     Individual post
/now              Now page (current focus)
/links            Links hub (all profiles in one place)
/contact          Contact
```

**Global nav** (persistent): Home · About · Portfolio · Diary · Contact
Secondary/footer nav: Now · Links · social icons.

---

## 4. Section specifications

### 4.1 Home
- Hero: your name, a one-line identity statement (e.g. "Computer Engineer &
  Ex-Swimmer"), and a subtle way in.
- Compact preview of each area: a featured project, the most recent diary post, and
  quick links.
- Clear entry point to Portfolio.
- Keep it typographic and restrained — this page sets the tone (see §6).

### 4.2 About
- Longer-form bio in your voice — the computer-engineering (and swimming) story.
- Optional portrait/photo.
- Short "what I'm about" values or interests.
- Link out to Now, Links, and Contact.

### 4.3 Portfolio (professional / dev work)
- Grid or list of projects. Each project:
  - Title, short description, role, year.
  - Tech/tools used (tags).
  - Links: live site, repo (GitHub), and/or case-study detail.
  - Optional thumbnail/screenshot.
- Optionally a "featured" subset surfaced on Home.
- Project list lives in `planning/CONTENT.md` (§4 there).

### 4.4 Diary (public blog)
- Chronological index of posts (title, date, excerpt, reading time optional).
- Individual post pages with rich content (headings, images, code, embeds).
- Authored in Markdown/MDX — one file per post.
- Tags/categories optional. No RSS and no comments in v1.

### 4.5 Now page (`/now`)
- A single evolving page: "what I'm focused on right now" (what I'm building, what
  I'm into this month).
- Show a "last updated" date. In the spirit of nownownow.com.

### 4.6 Links hub (`/links`)
- Linktree-style page collecting every profile in one canonical place: GitHub,
  LinkedIn, Instagram, Spotify / NetEase (personal listening profiles), email.
- Useful as the single URL you drop in bios.

### 4.7 Contact
- **Method:** email + social links only (no form, no backend).
- **Email:** public contact address (see `planning/CONTENT.md` §1).
- **Dev / professional:** GitHub, LinkedIn.
- **Personal profiles:** Instagram, and Spotify / NetEase (as listening profiles,
  not a music section).

---

## 5. Content inventory (what you need to provide)

All content answers live in `planning/CONTENT.md`. Summary:

- [ ] Name / display name, and tagline.
- [ ] Bio (long, for About) + short bio (1–2 lines, for Home/footer).
- [ ] Portrait photo (optional).
- [ ] Portfolio projects (title, description, role, year, tech, links, images).
- [ ] 1–3 initial diary posts (so the section isn't empty at launch).
- [ ] Now page content.
- [ ] Public contact email + full list of profile URLs for Links/Contact.
- [ ] Your domain name.
- [ ] Favicon / logo mark (optional).

---

## 6. Design direction

**Minimal / typographic, professional.** Clean layout, generous whitespace,
type-driven hierarchy, restrained color.

- **Typography:** a classic serif — **Times New Roman** (with a `Times, Georgia,
  serif` fallback so it renders consistently everywhere). Type does the heavy
  lifting.
- **Color:** **black & white** base with a **single blue accent** used sparingly for
  links, highlights, and small marks.
- **Theme:** light default; **respect system dark/light** and offer a manual toggle.
  (Keep both legible; the blue accent must work in both.)
- **Layout:** single readable column for text; simple grid for Portfolio.
- **Motion:** subtle — small fades/transitions only; nothing that distracts.
  Respect `prefers-reduced-motion`.
- **Imagery:** let screenshots/portrait provide any color; UI stays quiet.

---

## 7. Content model

Content is data/file-driven so updates don't require touching layout code.

```
Project        { title, slug, description, role, year, tech[], links{live,repo}, image?, featured? }
DiaryPost      { title, slug, date, excerpt, tags[], body(MDX), coverImage? }
Link           { label, url, category }        // for /links + /contact + footer
Now            { updated, body(MDX) }
SiteConfig     { name, tagline, shortBio, socials{...}, email }
```

- Projects and links live in structured data (JSON/TS or frontmatter).
- Diary posts and Now are MDX files.
- Social/contact links defined once in `SiteConfig` and reused in nav, footer,
  `/links`, and `/contact` (single source of truth).

---

## 8. Technical approach

**Stack: Next.js (App Router) + Tailwind CSS**, deployed to **Vercel**.

- **Rendering:** static generation (SSG) for all pages — the site is content, not
  an app. Use static generation / `generateStaticParams` for diary and portfolio
  routes.
- **Content:**
  - Diary posts and Now → **MDX** (`@next/mdx` or a content lib like
    Contentlayer/`next-mdx-remote`). `‹decide at build›`
  - Projects and links → typed data in the repo (TS/JSON).
- **Styling:** Tailwind CSS. Define the typographic scale, black-and-white palette,
  and the single blue accent as design tokens in `tailwind.config`.
- **Interactive bits:** a small client component for the theme toggle.
- **Fonts:** Times New Roman via a system serif stack (`"Times New Roman", Times,
  Georgia, serif`); self-host a specific cut via `next/font` only if a particular
  Times variant is required. No third-party font CDN.

### Hosting & deploy
- **Vercel**, git-based deploys on push to `main`.
- **Custom domain:** `teijekoolenbrander.com` — point it at Vercel.

---

## 9. Non-functional requirements

- **Performance:** fast first load; Lighthouse 90+ across the board. Lazy-load
  images. Any heavy third-party iframe embedded in diary content should be
  click-to-load / deferred and must not block first paint.
- **Responsive:** mobile-first; must be clean from ~360px up to wide desktop.
- **Accessibility:** semantic HTML, keyboard navigable, sufficient contrast
  (incl. the blue accent), alt text on images, `prefers-reduced-motion`
  respected, WCAG AA target.
- **SEO / sharing:** per-page titles + meta descriptions, Open Graph / Twitter
  cards (esp. diary posts), sitemap.xml, canonical URLs.
- **Analytics:** none — nothing tracked (privacy by default).
- **Browser support:** current evergreen browsers.

---

## 10. Build phases

**Phase 1 — Foundation**
Next.js + Tailwind scaffold, design tokens (type, black-and-white palette, blue
accent, Times New Roman), global nav + footer, SiteConfig, responsive shell, theme
toggle.

**Phase 2 — Core content**
Home, About, Contact, Links. Wire up socials/email from SiteConfig.

**Phase 3 — Portfolio**
Content schemas + portfolio grid and project pages.

**Phase 4 — Diary & Now**
MDX diary with index/post pages; Now page.

**Phase 5 — Polish & launch**
SEO/OG, accessibility pass, performance/Lighthouse, custom domain, deploy.

---

## 11. Still needed from you (typed answers)

Collected in `planning/CONTENT.md`. Outstanding at last check:

1. **Long bio** and **"what I'm about"** (currently placeholder).
2. **Portfolio projects** — role, tech tags, and which to feature on Home.
3. **Diary** — real starter post(s) (currently placeholder).
4. **Portrait** image (marked TBD).

### Resolved decisions
- Identity: personal hub for a computer engineer / developer (music dropped).
- Sections: Home, About, Portfolio, Diary, Now, Links, Contact.
- Design: minimal/typographic and professional — black & white base, single blue
  accent, Times New Roman; light/dark with manual toggle.
- Stack: Next.js + Tailwind, hosted on Vercel; domain `teijekoolenbrander.com`.
- Contact: email + social links (no form).
- Analytics: none. RSS: no. Extras (newsletter/gallery/CV/guestbook): out of scope.
- Spotify / NetEase kept only as personal listening profiles on `/links` and
  `/contact` — no dedicated Music section or embeds.
