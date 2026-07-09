import Link from 'next/link'
import { siteConfig } from '@/lib/content'
import { SiteNav } from '@/components/site-nav'
import { ThemeToggle } from '@/components/theme-toggle'

/**
 * Header chrome mounted into the Feature 000 shell's <header> region: the name wordmark
 * (links Home, distinct from the equal-footing nav items — FR-013), the primary nav,
 * and the existing theme toggle (placed here, not implemented here — FR-007).
 */
export function SiteHeader() {
  return (
    <div className="mx-auto flex w-full max-w-[var(--measure)] items-center justify-between gap-4 px-[var(--gutter)] py-4">
      <Link
        href="/"
        className="text-sm font-bold transition-colors hover:text-accent sm:text-lg"
      >
        {siteConfig.name}
      </Link>

      <div className="flex items-center gap-4 sm:gap-6">
        <SiteNav />
        <ThemeToggle />
      </div>
    </div>
  )
}
