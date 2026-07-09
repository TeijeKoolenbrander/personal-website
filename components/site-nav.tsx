'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { NAV_ITEMS, isActiveRoute } from '@/lib/nav'

/**
 * Primary navigation. Client component so it can read the current route
 * (`usePathname`) for active-state marking and drive the mobile disclosure. The mobile
 * menu is a native <details> element, so it opens/closes and stays keyboard-operable
 * even before hydration / with JavaScript disabled (edge case: scripting unavailable).
 */
export function SiteNav() {
  const pathname = usePathname()
  const detailsRef = useRef<HTMLDetailsElement>(null)

  // Enhancement (JS on): collapse the mobile menu after navigating and on Escape.
  useEffect(() => {
    if (detailsRef.current) detailsRef.current.open = false
  }, [pathname])

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape' && detailsRef.current) detailsRef.current.open = false
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <nav aria-label="Primary">
      {/* Desktop: inline links (equal footing) */}
      <ul className="hidden items-center gap-6 sm:flex">
        {NAV_ITEMS.map((item) => (
          <li key={item.href}>
            <NavLink item={item} active={isActiveRoute(pathname, item.href)} />
          </li>
        ))}
      </ul>

      {/* Mobile: native <details> disclosure (works without JS) */}
      <details ref={detailsRef} className="relative sm:hidden">
        <summary className="flex cursor-pointer list-none items-center px-2 py-1 transition-colors marker:content-none hover:text-accent [&::-webkit-details-marker]:hidden">
          Menu
        </summary>
        <ul className="absolute right-0 z-50 mt-2 flex min-w-40 flex-col gap-3 border border-border bg-bg p-4">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <NavLink item={item} active={isActiveRoute(pathname, item.href)} />
            </li>
          ))}
        </ul>
      </details>
    </nav>
  )
}

function NavLink({
  item,
  active,
}: {
  item: { label: string; href: string }
  active: boolean
}) {
  return (
    <Link
      href={item.href}
      aria-current={active ? 'page' : undefined}
      className={
        active
          ? 'text-accent underline underline-offset-4'
          : 'transition-colors hover:text-accent'
      }
    >
      {item.label}
    </Link>
  )
}
