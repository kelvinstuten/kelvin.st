// Metadata for /projects: title, description and its own link preview (otherwise it inherits the homepage's).
// Relative .ts import so Node's test runner can load this file directly.
import type { Metadata } from 'next'
import { OG_IMAGE } from './site.ts'

export const PROJECTS_TITLE = 'Kelvin Stuten | Projects'
export const PROJECTS_DESCRIPTION =
  'Browser tools by Kelvin Stuten that run on your device: PriceWatchy, AutoTabGroups and QuickWatchPiP. No account. No server. No tracking.'

export const projectsMetadata: Metadata = {
  title: PROJECTS_TITLE,
  description: PROJECTS_DESCRIPTION,
  alternates: { canonical: '/projects' },
  openGraph: {
    type: 'website',
    url: '/projects',
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    images: [OG_IMAGE],
  },
  twitter: {
    card: 'summary_large_image',
    title: PROJECTS_TITLE,
    description: PROJECTS_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
}
