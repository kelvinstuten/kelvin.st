// Structured data (schema.org) for every page, built from the site data.
// Only describes what is visible on the page; every page links to the Person and the WebSite of siteJsonLd.
// Relative imports with .ts extensions so Node's test runner can load this file directly.
import { EMAIL, PERSON_ID, SITE_TITLE, SITE_URL, SOCIALS, WEBSITE_ID } from './site.ts'
import { skills } from './skills.ts'
import type { Project } from './projects.ts'
import { CONTACT_TITLE, PROJECTS_TITLE } from './pageMetadata.ts'
import { labPages } from './lab.ts'

const PROJECTS_URL = `${SITE_URL}/projects`
const LAB_URL = `${SITE_URL}/lab`

const breadcrumb = (url: string, ...steps: [name: string, item: string][]) => ({
  '@type': 'BreadcrumbList',
  '@id': `${url}#breadcrumb`,
  itemListElement: [['Home', SITE_URL], ...steps].map(([name, item], i) => ({ '@type': 'ListItem', position: i + 1, name, item })),
})

const app = (project: Project) => {
  const page = `${PROJECTS_URL}/${project.slug}`
  return {
    '@type': 'SoftwareApplication',
    '@id': `${page}#app`,
    name: project.name,
    description: project.description,
    image: `${SITE_URL}${project.image}`,
    url: page,
    sameAs: [project.githubUrl, project.storeUrl].filter(Boolean),
    applicationCategory: 'BrowserApplication',
    operatingSystem: 'Chrome',
    offers: { '@type': 'Offer', price: 0, priceCurrency: 'EUR' },
    creator: { '@id': PERSON_ID },
  }
}

// On every page, from the layout: the WebSite (site name) and the Person it is about
export function siteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: SITE_URL,
        name: 'Kelvin Stuten',
        alternateName: 'kelvin.st',
        publisher: { '@id': PERSON_ID },
      },
      {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: 'Kelvin Stuten',
        url: SITE_URL,
        jobTitle: 'DevOps Tech Lead',
        hasOccupation: { '@type': 'Occupation', name: 'DevOps Tech Lead' },
        email: EMAIL,
        image: `${SITE_URL}/images/kelvin-stuten-2026.jpg`,
        sameAs: SOCIALS.map(({ href }) => href),
        knowsAbout: skills,
      },
    ],
  }
}

// One project on its own page
export function projectJsonLd(project: Project) {
  const url = `${PROJECTS_URL}/${project.slug}`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: project.searchTitle,
        isPartOf: { '@id': WEBSITE_ID },
        author: { '@id': PERSON_ID },
        breadcrumb: { '@id': `${url}#breadcrumb` },
        mainEntity: { '@id': `${url}#app` },
      },
      breadcrumb(url, ['Projects', PROJECTS_URL], [project.name, url]),
      app(project),
    ],
  }
}

export function projectsJsonLd(projects: Project[]) {
  const apps = projects.map(app)

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${PROJECTS_URL}#page`,
        url: PROJECTS_URL,
        name: PROJECTS_TITLE,
        isPartOf: { '@id': WEBSITE_ID },
        author: { '@id': PERSON_ID },
        breadcrumb: { '@id': `${PROJECTS_URL}#breadcrumb` },
        hasPart: apps.map((app) => ({ '@id': app['@id'] })),
      },
      breadcrumb(PROJECTS_URL, ['Projects', PROJECTS_URL]),
      ...apps,
    ],
  }
}

// The lab overview, or one page below it
export function labJsonLd(slug?: string) {
  const page = labPages.find((p) => p.slug === slug)
  const url = page ? `${LAB_URL}/${page.slug}` : LAB_URL
  const shared = { url, isPartOf: { '@id': WEBSITE_ID }, author: { '@id': PERSON_ID }, breadcrumb: { '@id': `${url}#breadcrumb` } }
  return {
    '@context': 'https://schema.org',
    '@graph': page
      ? [
          { '@type': 'WebPage', '@id': `${url}#page`, name: page.title, mainEntity: { '@id': `${url}#article` }, ...shared },
          { '@type': 'Article', '@id': `${url}#article`, headline: page.title, description: page.summary, image: `${SITE_URL}${page.socialImage.url}`, author: { '@id': PERSON_ID }, mainEntityOfPage: { '@id': `${url}#page` } },
          breadcrumb(url, ['Lab', LAB_URL], [page.title, url]),
        ]
      : [
          { '@type': 'CollectionPage', '@id': `${url}#page`, name: 'Lab | Kelvin Stuten', hasPart: labPages.map((p) => ({ '@id': `${LAB_URL}/${p.slug}#article` })), ...shared },
          breadcrumb(url, ['Lab', url]),
        ],
  }
}

export function contactJsonLd() {
  const url = `${SITE_URL}/contact`
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${url}#page`,
        url,
        name: CONTACT_TITLE,
        isPartOf: { '@id': WEBSITE_ID },
        about: { '@id': PERSON_ID },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      breadcrumb(url, ['Contact', url]),
    ],
  }
}

// Homepage only: marks / as the profile page of the site owner
export function profilePageJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${SITE_URL}/#profilepage`,
    url: SITE_URL,
    name: SITE_TITLE,
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
  }
}
