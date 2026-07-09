import Link from 'next/link'
import { siteConfig } from '@/lib/content'
import { FOOTER_LINKS, SOCIAL_PLATFORMS } from '@/lib/nav'

/**
 * Footer chrome mounted into the Feature 000 shell's <footer> region. Server component —
 * fully static. Shows the owner's name (links Home, no short bio — FR-011), the secondary
 * nav (Now, Links — FR-004), and social icons derived entirely from `siteConfig`: exactly
 * the configured profiles, in registry order, opening in a new tab (FR-005/010/012).
 */
export function SiteFooter() {
  const socials = SOCIAL_PLATFORMS.filter((platform) => siteConfig.socials[platform.key])

  return (
    <div className="mx-auto flex w-full max-w-[var(--measure)] flex-col gap-4 px-[var(--gutter)] py-8 text-sm sm:flex-row sm:items-center sm:justify-between">
      <Link href="/" className="font-bold transition-colors hover:text-accent">
        {siteConfig.name}
      </Link>

      <nav aria-label="Secondary">
        <ul className="flex gap-6">
          {FOOTER_LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="transition-colors hover:text-accent">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {socials.length > 0 && (
        <ul className="flex items-center gap-4">
          {socials.map(({ key, label, Icon }) => (
            <li key={key}>
              <a
                href={siteConfig.socials[key]}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in new tab)`}
                className="text-muted transition-colors hover:text-accent"
              >
                <Icon className="h-5 w-5" />
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
