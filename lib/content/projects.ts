import { projects } from '../../content/projects'
import { assertUniqueSlugs, parseOrThrow, projectSchema, type Project } from './schemas'

let cache: Project[] | null = null

function load(): Project[] {
  if (cache) return cache
  const parsed = projects.map((p, i) => parseOrThrow(projectSchema, p, `content/projects.ts[${i}]`))
  assertUniqueSlugs(
    parsed.map((p) => p.slug),
    'project',
  )
  cache = parsed
  return cache
}

/** All projects, in authoring order. */
export function getAllProjects(): Project[] {
  return load()
}

/** Exactly the projects marked `featured`. */
export function getFeaturedProjects(): Project[] {
  return load().filter((p) => p.featured === true)
}

/** The project with this slug, or `undefined` if none. */
export function getProjectBySlug(slug: string): Project | undefined {
  return load().find((p) => p.slug === slug)
}
