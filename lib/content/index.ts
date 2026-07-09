// Single import surface for the content model + data layer.
// Later features MUST import content types and queries from here.

export type {
  Project,
  Link,
  LinkCategory,
  DiaryPost,
  DiaryPostMeta,
  DiaryFrontmatter,
  Now,
  NowFrontmatter,
  SiteConfig,
} from './schemas'

export { getAllProjects, getFeaturedProjects, getProjectBySlug } from './projects'
export { getAllLinks, getLinksByCategory } from './links'
export { getDiaryIndex, getDiaryPostBySlug, getDiarySlugs } from './diary'
export { getNow } from './now'
export { siteConfig } from './site'
export { compileMdx } from './mdx'
