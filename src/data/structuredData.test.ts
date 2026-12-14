// Checks the structured data for the homepage and /projects. Run with `npm test`.
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { projects } from './projects.ts'
import { profilePageJsonLd, projectsJsonLd } from './structuredData.ts'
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
      assert.equal('offers' in app || 'aggregateRating' in app, false)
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

describe('homepage structured data', () => {
  it('marks the homepage as the profile page of the site owner', () => {
    const page = profilePageJsonLd()
    assert.equal(page['@type'], 'ProfilePage')
    assert.equal(page.url, SITE_URL)
    assert.deepEqual(page.mainEntity, { '@id': PERSON_ID })
    assert.deepEqual(page.isPartOf, { '@id': WEBSITE_ID })
  })
})
