// Metadata per page: title, description and its own link preview (otherwise a page inherits the homepage's).
// Relative .ts import so Node's test runner can load this file directly.
import type { Metadata } from 'next'
import { labPage } from './lab.ts'
import { EMAIL, LLMS_TXT_ALTERNATE, OG_IMAGE } from './site.ts'

type SocialImage = { url: string; width: number; height: number; alt: string }
type Page = { path: string; title: string; description: string; image?: SocialImage }

export function pageMetadata({ path, title, description, image = OG_IMAGE }: Page): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, types: LLMS_TXT_ALTERNATE },
    openGraph: { type: 'website', url: path, title, description, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}

export const PROJECTS_TITLE = 'Projects | Kelvin Stuten'
// Brand line at the top of the projects page, also used in llms.txt
export const PROJECTS_TAGLINE = 'Free browser tools that run on your device. No account. No server. No tracking.'
export const PROJECTS_DESCRIPTION =
  'Free browser tools by Kelvin Stuten that run on your device: Auto Tab Groups, PriceWatchy and QuickWatchPiP. No account. No server. No tracking.'

export const projectsMetadata = pageMetadata({ path: '/projects', title: PROJECTS_TITLE, description: PROJECTS_DESCRIPTION })

/** A page below /lab; the title in search results is the title on the page */
export function labMetadata(slug: string, description: string) {
  const { title, socialImage } = labPage(slug)
  return pageMetadata({ path: `/lab/${slug}`, title: `${title} | Kelvin Stuten`, description, image: socialImage })
}

export const CONTACT_TITLE = 'Say hello!'
export const contactMetadata = pageMetadata({
  path: '/contact',
  title: `${CONTACT_TITLE} | Kelvin Stuten`,
  description: `Contact Kelvin Stuten, DevOps Tech Lead: send a message with the form or write to ${EMAIL}.`,
})
