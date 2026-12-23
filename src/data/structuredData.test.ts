// Checks the structured data for the homepage and /projects. Run with `npm test`.
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { projects } from './projects.ts'
import { labPages } from './lab.ts'
import { projectDetails } from './projectDetails.ts'
import { profilePageJsonLd, projectJsonLd, projectsJsonLd, labJsonLd } from './structuredData.ts'
import { PERSON_ID, SITE_URL, WEBSITE_ID } from './site.ts'

type Node = { '@type': string; '@id': string; [key: string]: unknown }
const graph = projectsJsonLd(projects)['@graph'] as Node[]
const ofType = (type: string) => graph.filter((node) => node['@type'] === type)

describe('projects structured data', () => {
  it('describes every project as a SoftwareApplication made by the site owner', () => {
    const apps = ofType('SoftwareApplication')
    assert.deepEqual(apps.map((app) => app.name), projects.map((p) => p.name))
    for (const app of apps) {
      assert.deepEqual(app.creator, { '@id': PERSON_ID })
      assert.match(String(app.image), new RegExp(`^${SITE_URL}/images/projects/`))
      assert.match(String(app.url), /^https:\/\//)
    }
  })

  it('only uses text that is visible on the page', () => {
    for (const [i, app] of ofType('SoftwareApplication').entries()) {
      assert.equal(app.description, projects[i].description)
      assert.match(projectDetails[projects[i].slug].availability, /^Free\b/)
      assert.equal((app.offers as { price: number }).price, 0)
      assert.equal('aggregateRating' in app, false)
    }
  })

  it('links the page to the website and every app, and all references resolve', () => {
    const [page] = ofType('CollectionPage')
    assert.deepEqual(page.isPartOf, { '@id': WEBSITE_ID })
    const ids = new Set(graph.map((node) => node['@id']))
    const parts = page.hasPart as { '@id': string }[]
    assert.equal(parts.length, projects.length)
    for (const part of parts) assert.ok(ids.has(part['@id']), `unresolved ${part['@id']}`)
    assert.ok(ids.has((page.breadcrumb as { '@id': string })['@id']))
  })

  it('has a Home › Projects breadcrumb', () => {
    const [crumbs] = ofType('BreadcrumbList')
    const items = crumbs.itemListElement as { position: number; name: string; item: string }[]
    assert.deepEqual(items.map((i) => [i.position, i.name, i.item]), [
      [1, 'Home', SITE_URL],
      [2, 'Projects', `${SITE_URL}/projects`],
    ])
  })
})

describe('project page structured data', () => {
  it('uses the same app id on the project page as on the overview', () => {
    const overview = ofType('SoftwareApplication').map((app) => app['@id'])
    const own = projects.map((p) => (projectJsonLd(p)['@graph'] as Node[]).find((n) => n['@type'] === 'SoftwareApplication')?.['@id'])
    assert.deepEqual(own, overview)
  })
})

describe('lab structured data', () => {
  it('describes every page as an article by the site owner, listed on the overview', () => {
    const overview = labJsonLd()['@graph'] as Node[]
    const articles = labPages.map(({ slug }) => (labJsonLd(slug)['@graph'] as Node[]).find((n) => n['@type'] === 'Article'))
    assert.deepEqual(articles.map((a) => a?.headline), labPages.map((p) => p.title))
    for (const article of articles) assert.deepEqual(article?.author, { '@id': PERSON_ID })
    assert.deepEqual(overview[0].hasPart, articles.map((a) => ({ '@id': a?.['@id'] })))
  })
})

describe('homepage structured data', () => {
  it('marks the homepage as the profile page of the site owner', () => {
    const page = profilePageJsonLd()
    assert.equal(page['@type'], 'ProfilePage')
    assert.equal(page.url, SITE_URL)
    assert.deepEqual(page.mainEntity, { '@id': PERSON_ID })
    assert.deepEqual(page.isPartOf, { '@id': WEBSITE_ID })
  })
})
