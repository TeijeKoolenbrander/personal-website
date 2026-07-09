import type { Project } from '../lib/content/schemas'

/**
 * Portfolio projects. Add a project by adding one entry here — no layout change.
 * (Sample values; role/tech are placeholders to be replaced with real content.)
 */
export const projects: Project[] = [
  {
    title: 'Live Chess Analysis',
    slug: 'live-chess-analysis',
    description: 'Live analysis of chess positions, for analyzing live in chess.',
    role: 'Solo developer',
    year: 2026,
    tech: ['TypeScript', 'React'],
    links: { repo: 'https://github.com/TeijeKoolenbrander/Live-Chess-Analysis' },
    featured: true,
  },
  {
    title: 'CS-UY 6613 - Artificial Intelligence',
    slug: 'cs-uy-6613-artificial-intelligence',
    description: 'Coursework for the Artificial Intelligence class (CS-UY 6613).',
    role: 'Student',
    year: 2026,
    tech: ['Python'],
    links: { repo: 'https://github.com/TeijeKoolenbrander/CS-UY6613' },
    featured: false,
  },
]
