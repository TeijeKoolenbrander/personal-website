import { siteConfig as rawSiteConfig } from '../../content/site'
import { parseOrThrow, siteConfigSchema, type SiteConfig } from './schemas'

/** Validated single source of truth for identity and contact. */
export const siteConfig: SiteConfig = parseOrThrow(
  siteConfigSchema,
  rawSiteConfig,
  'content/site.ts',
)
