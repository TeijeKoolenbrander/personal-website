import type { Link } from '../lib/content/schemas'

/** Outbound links for the /links hub, /contact, and footer. */
export const links: Link[] = [
  { label: 'GitHub', url: 'https://github.com/TeijeKoolenbrander/', category: 'dev' },
  {
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/teije-koolenbrander-359759263/',
    category: 'dev',
  },
  { label: 'Instagram', url: 'https://www.instagram.com/tkoolenbrander/', category: 'social' },
  {
    label: 'Spotify',
    url: 'https://open.spotify.com/user/31iortitby7776a52zxl6zz4lnru',
    category: 'listening',
  },
  {
    label: 'NetEase Cloud Music',
    url: 'https://music.163.com/#/user/home?id=2139063693',
    category: 'listening',
  },
]
