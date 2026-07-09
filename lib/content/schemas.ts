import { z } from 'zod'

/** kebab-case, URL-safe identifier addressing exactly one entry of its type. */
export const slugSchema = z
  .string()
  .regex(
    /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
    'must be kebab-case (lowercase letters, digits, single hyphens)',
  )

/**
 * A `YYYY-MM-DD` string that is also a real calendar date. YAML frontmatter may
 * parse an unquoted date into a JS `Date`; normalize that back to the canonical
 * string first, then validate format and calendar validity.
 */
export const isoDateSchema = z.preprocess(
  (v) => (v instanceof Date ? v.toISOString().slice(0, 10) : v),
  z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'must be in YYYY-MM-DD format')
    .refine((s) => {
      const d = new Date(`${s}T00:00:00Z`)
      return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s
    }, 'must be a real calendar date'),
)

// ---------------------------------------------------------------------------
// Project
// ---------------------------------------------------------------------------
export const projectSchema = z.object({
  title: z.string().min(1),
  slug: slugSchema,
  description: z.string().min(1),
  role: z.string().min(1),
  year: z.number().int().min(2000).max(2100),
  tech: z.array(z.string().min(1)),
  links: z.object({
    live: z.url().optional(),
    repo: z.url().optional(),
  }),
  image: z.string().min(1).optional(),
  featured: z.boolean().optional(),
})
export type Project = z.infer<typeof projectSchema>

// ---------------------------------------------------------------------------
// Link
// ---------------------------------------------------------------------------
export const linkCategories = ['dev', 'social', 'listening'] as const
export const linkSchema = z.object({
  label: z.string().min(1),
  url: z.url(),
  category: z.enum(linkCategories),
})
export type Link = z.infer<typeof linkSchema>
export type LinkCategory = Link['category']

// ---------------------------------------------------------------------------
// DiaryPost (MDX: frontmatter + body; slug = filename)
// ---------------------------------------------------------------------------
export const diaryFrontmatterSchema = z.object({
  title: z.string().min(1),
  date: isoDateSchema,
  excerpt: z.string().min(1),
  tags: z.array(z.string().min(1)),
  coverImage: z.string().min(1).optional(),
})
export type DiaryFrontmatter = z.infer<typeof diaryFrontmatterSchema>
export type DiaryPostMeta = DiaryFrontmatter & { slug: string }
export type DiaryPost = DiaryPostMeta & { body: string }

// ---------------------------------------------------------------------------
// Now (MDX: frontmatter + body)
// ---------------------------------------------------------------------------
export const nowFrontmatterSchema = z.object({
  updated: isoDateSchema,
})
export type NowFrontmatter = z.infer<typeof nowFrontmatterSchema>
export type Now = NowFrontmatter & { body: string }

// ---------------------------------------------------------------------------
// SiteConfig (single source of truth for identity + contact)
// ---------------------------------------------------------------------------
export const siteConfigSchema = z.object({
  name: z.string().min(1),
  tagline: z.string().min(1),
  shortBio: z.string().min(1),
  email: z.email(),
  socials: z.object({
    github: z.url().optional(),
    linkedin: z.url().optional(),
    instagram: z.url().optional(),
    spotify: z.url().optional(),
    netease: z.url().optional(),
  }),
})
export type SiteConfig = z.infer<typeof siteConfigSchema>

// ---------------------------------------------------------------------------
// Shared validation helpers
// ---------------------------------------------------------------------------

/** Validate `data` against `schema`, throwing a clear, field-level error on failure. */
export function parseOrThrow<T>(schema: z.ZodType<T>, data: unknown, label: string): T {
  const result = schema.safeParse(data)
  if (!result.success) {
    const issues = result.error.issues
      .map((i) => `  - ${i.path.join('.') || '(root)'}: ${i.message}`)
      .join('\n')
    throw new Error(`Invalid content in ${label}:\n${issues}`)
  }
  return result.data
}

/** Throw if any slug appears more than once within a collection. */
export function assertUniqueSlugs(slugs: string[], kind: string): void {
  const seen = new Set<string>()
  const duplicates = new Set<string>()
  for (const s of slugs) {
    if (seen.has(s)) duplicates.add(s)
    seen.add(s)
  }
  if (duplicates.size > 0) {
    throw new Error(`Duplicate ${kind} slug(s): ${[...duplicates].join(', ')}`)
  }
}
