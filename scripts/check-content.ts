// Build-time content gate: eagerly validate every collection and assert slug
// uniqueness. Any invalid entry throws, exiting non-zero so `next build` fails.
// Wired as `content:check` and run automatically via the `prebuild` script.

import { getAllLinks } from '../lib/content/links'
import { getDiaryIndex, getDiarySlugs } from '../lib/content/diary'
import { getNow } from '../lib/content/now'
import { getAllProjects, getFeaturedProjects } from '../lib/content/projects'
import { siteConfig } from '../lib/content/site'

const projects = getAllProjects()
const featured = getFeaturedProjects()
const links = getAllLinks()
const diary = getDiaryIndex()
getDiarySlugs()
const now = getNow()

console.log('Content validation passed:')
console.log(`  projects: ${projects.length} (${featured.length} featured)`)
console.log(`  links:    ${links.length}`)
console.log(`  diary:    ${diary.length}`)
console.log(`  now:      updated ${now.updated}`)
console.log(`  site:     ${siteConfig.name}`)
