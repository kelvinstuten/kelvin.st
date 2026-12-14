// Structured data (schema.org) for /projects, built from projects.ts.
// Only describes what is visible on the page; every app links to the Person defined in layout.tsx.
// Relative imports with .ts extensions so Node's test runner can load this file directly.
import { PERSON_ID, SITE_URL, WEBSITE_ID } from './site.ts'
import type { Project } from './projects.ts'
import { PROJECTS_TITLE } from './pageMetadata.ts'

const PROJECTS_URL = `${SITE_URL}/projects`

export function projectsJsonLd(projects: Project[]) {
  const apps = projects.map((project) => ({
    '@type': 'SoftwareApplication',
    '@id': `${PROJECTS_URL}#${project.slug}`,
    name: project.name,
    description: project.description,
    image: `${SITE_URL}${project.image}`,
    url: project.storeUrl ?? project.githubUrl,
    sameAs: [project.githubUrl, project.storeUrl].filter(Boolean),
    applicationCategory: 'BrowserApplication',
    operatingSystem: 'Chrome',
    creator: { '@id': PERSON_ID },
  }))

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
      {
        '@type': 'BreadcrumbList',
        '@id': `${PROJECTS_URL}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Projects', item: PROJECTS_URL },
        ],
      },
      ...apps,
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
    name: 'Kelvin Stuten | DevOps Tech Lead',
    isPartOf: { '@id': WEBSITE_ID },
    mainEntity: { '@id': PERSON_ID },
  }
}
