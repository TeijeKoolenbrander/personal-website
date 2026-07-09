import fs from 'node:fs'
import path from 'node:path'
import matter from 'gray-matter'
import type { ReactElement } from 'react'
import type { ZodType } from 'zod'
import { parseOrThrow } from './schemas'

/** Absolute path to the owner-editable content tree. */
export const CONTENT_DIR = path.join(process.cwd(), 'content')

/**
 * Read a Markdown/MDX file, validate its frontmatter against `schema`, and
 * return the typed frontmatter plus the raw (uncompiled) MDX body.
 */
export function readMdxFile<T>(
  absolutePath: string,
  schema: ZodType<T>,
): { frontmatter: T; body: string } {
  const raw = fs.readFileSync(absolutePath, 'utf8')
  const { data, content } = matter(raw)
  const label = path.relative(process.cwd(), absolutePath).replace(/\\/g, '/')
  const frontmatter = parseOrThrow(schema, data, label)
  return { frontmatter, body: content.trim() }
}

/**
 * Compile an MDX body string to a React element. This is the rendering seam
 * consumed by later features (in Server Components, at build). The RSC module
 * is imported lazily so that build-time content validation run under plain
 * Node/tsx never needs to load it.
 */
export async function compileMdx(source: string): Promise<ReactElement> {
  const { compileMDX } = await import('next-mdx-remote/rsc')
  const { content } = await compileMDX({ source })
  return content
}
