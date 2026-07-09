import path from 'node:path'
import { CONTENT_DIR, readMdxFile } from './mdx'
import { nowFrontmatterSchema, type Now } from './schemas'

let cache: Now | null = null

/** The Now page: validated frontmatter (`updated`) plus the raw MDX body. */
export function getNow(): Now {
  if (cache) return cache
  const { frontmatter, body } = readMdxFile(path.join(CONTENT_DIR, 'now.mdx'), nowFrontmatterSchema)
  cache = { ...frontmatter, body }
  return cache
}
