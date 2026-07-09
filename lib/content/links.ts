import { links } from '../../content/links'
import { linkSchema, parseOrThrow, type Link, type LinkCategory } from './schemas'

let cache: Link[] | null = null

function load(): Link[] {
  if (cache) return cache
  cache = links.map((l, i) => parseOrThrow(linkSchema, l, `content/links.ts[${i}]`))
  return cache
}

/** All links, in authoring order. */
export function getAllLinks(): Link[] {
  return load()
}

/** All links in the given category. */
export function getLinksByCategory(category: LinkCategory): Link[] {
  return load().filter((l) => l.category === category)
}
