// Information architecture for the site chrome (Feature 002 — Global Nav & Footer).
// Route STRUCTURE lives here; identity/social VALUES come from `siteConfig`
// (Feature 001). Adding a primary route is a one-line change here (Principle I).

import type { ComponentType } from 'react'
import type { SiteConfig } from '@/lib/content'
import {
  GithubIcon,
  InstagramIcon,
  LinkedinIcon,
  NeteaseIcon,
  SpotifyIcon,
} from '@/components/social-icons'

export type NavItem = {
  label: string
  href: string
}

/** Primary navigation — persistent, presented on equal footing (FR-001, FR-003). */
export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Diary', href: '/diary' },
  { label: 'Contact', href: '/contact' },
]

/** Secondary footer navigation — intentionally kept out of the primary nav (FR-004). */
export const FOOTER_LINKS: readonly NavItem[] = [
  { label: 'Now', href: '/now' },
  { label: 'Links', href: '/links' },
]

/**
 * Active-route rule (FR-002): Home matches only the exact root; every other section
 * matches its own path and any nested route beneath it, so `/diary/<slug>` still marks
 * "Diary" active. Guarantees at most one active item.
 */
export function isActiveRoute(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export type SocialKey = keyof SiteConfig['socials']

export type SocialPlatform = {
  key: SocialKey
  label: string
  Icon: ComponentType<{ className?: string }>
}

/**
 * Ordered registry mapping each `SiteConfig.socials` key to its display label + icon.
 * The footer iterates this (stable, intentional order) and renders a link only for the
 * platforms whose URL is present in `siteConfig` (FR-005, FR-010).
 */
export const SOCIAL_PLATFORMS: readonly SocialPlatform[] = [
  { key: 'github', label: 'GitHub', Icon: GithubIcon },
  { key: 'linkedin', label: 'LinkedIn', Icon: LinkedinIcon },
  { key: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { key: 'spotify', label: 'Spotify', Icon: SpotifyIcon },
  { key: 'netease', label: 'NetEase Cloud Music', Icon: NeteaseIcon },
]
