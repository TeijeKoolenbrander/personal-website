import fs from 'node:fs'
import path from 'node:path'
import { CONTENT_DIR, readMdxFile } from './mdx'
import {
  assertUniqueSlugs,
  diaryFrontmatterSchema,
  parseOrThrow,
  slugSchema,
  type DiaryPost,
  type DiaryPostMeta,
} from './schemas'

const DIARY_DIR = path.join(CONTENT_DIR, 'diary')

let cache: DiaryPost[] | null = null

function load(): DiaryPost[] {
  if (cache) return cache
  if (!fs.existsSync(DIARY_DIR)) {
    cache = []
    return cache
  }
  const files = fs.readdirSync(DIARY_DIR).filter((f) => f.endsWith('.mdx'))
  const posts = files.map((file) => {
    const slug = parseOrThrow(
      slugSchema,
      file.replace(/\.mdx$/, ''),
      `content/diary/${file} (filename)`,
    )
    const { frontmatter, body } = readMdxFile(path.join(DIARY_DIR, file), diaryFrontmatterSchema)
    return { ...frontmatter, slug, body }
  })
  assertUniqueSlugs(
    posts.map((p) => p.slug),
    'diary',
  )
  cache = posts
  return cache
}

/** All posts, newest-first by date (slug as a deterministic tiebreak). No body. */
export function getDiaryIndex(): DiaryPostMeta[] {
  return load()
    .map(
      (p): DiaryPostMeta => ({
        slug: p.slug,
        title: p.title,
        date: p.date,
        excerpt: p.excerpt,
        tags: p.tags,
        coverImage: p.coverImage,
      }),
    )
    .sort((a, b) => {
      if (a.date !== b.date) return a.date < b.date ? 1 : -1
      return a.slug < b.slug ? -1 : 1
    })
}

/** The full post (incl. raw MDX body) for this slug, or `undefined` if none. */
export function getDiaryPostBySlug(slug: string): DiaryPost | undefined {
  return load().find((p) => p.slug === slug)
}

/** All diary slugs (for later `generateStaticParams`). */
export function getDiarySlugs(): string[] {
  return load().map((p) => p.slug)
}
