// Checks the /projects link preview, llms.txt and security.txt. Run with `npm test`.
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { llmsTxt } from './llms.ts'
import { projects, projectsInOrder } from './projects.ts'
import { aboutSections } from './about.ts'
import { skillGroups } from './skills.ts'
import { OG_IMAGE, SITE_DESCRIPTION } from './site.ts'
import { PROJECTS_DESCRIPTION, PROJECTS_TAGLINE, PROJECTS_TITLE, projectsMetadata } from './pageMetadata.ts'
import { projectsJsonLd } from './structuredData.ts'

describe('llms.txt', () => {
  const text = llmsTxt()

  it('starts with the name and the site description (llmstxt.org format)', () => {
    const [title, , summary] = text.split('\n')
    assert.equal(title, '# Kelvin Stuten')
    assert.equal(summary, `> ${SITE_DESCRIPTION}`)
  })

  it('lists every project and skill group from the site data', () => {
    for (const project of projects) assert.ok(text.includes(`[${project.name}](`), `missing ${project.name}`)
    for (const group of skillGroups) assert.ok(text.includes(`- ${group.label}: `), `missing ${group.label}`)
  })

  it('lists the projects in the same order as the projects page, featured first', () => {
    const positions = projectsInOrder.map((project) => text.indexOf(`[${project.name}](`))
    assert.deepEqual([...positions].sort((a, b) => a - b), positions)
    assert.equal(projectsInOrder[0].featured, true)
  })

  it('describes the projects page with the brand line', () => {
    assert.ok(text.includes(PROJECTS_TAGLINE))
  })

  it('includes every terminal section and item: hobbies, favourites and tools', () => {
    for (const section of aboutSections.filter((s) => s.id !== 'projects')) {
      assert.ok(text.includes(`### ${section.title}`), `missing ${section.title}`)
      for (const item of section.items) assert.ok(text.includes(item.label), `missing ${item.label}`)
    }
  })
})

describe('security.txt', () => {
  const text = readFileSync('public/.well-known/security.txt', 'utf8')

  it('has a contact and the canonical address', () => {
    assert.match(text, /^Contact: mailto:hello@kelvin\.st$/m)
    assert.match(text, /^Canonical: https:\/\/kelvin\.st\/\.well-known\/security\.txt$/m)
  })

  it('expires within a year, and not within the next 30 days (renew it before then)', () => {
    const expires = new Date(text.match(/^Expires: (.+)$/m)?.[1] ?? '')
    const days = (expires.getTime() - Date.now()) / 86_400_000
    assert.ok(days > 30, `security.txt expires in ${Math.round(days)} days: update the Expires date`)
    assert.ok(days <= 366, 'RFC 9116: Expires should be less than a year ahead')
  })
})

describe('/projects link preview', () => {
  const og = projectsMetadata.openGraph as { url: string; title: string; description: string; images: unknown[] }
  const twitter = projectsMetadata.twitter as { card: string; title: string; description: string }

  it('has its own title, address and description, not the homepage ones', () => {
    assert.equal(PROJECTS_TITLE, 'Projects | Kelvin Stuten')
    assert.equal(projectsMetadata.title, PROJECTS_TITLE)
    assert.equal(og.url, '/projects')
    for (const preview of [og, twitter]) {
      assert.equal(preview.title, PROJECTS_TITLE)
      assert.equal(preview.description, PROJECTS_DESCRIPTION)
      assert.notEqual(preview.description, SITE_DESCRIPTION)
    }
  })

  it('uses the large preview image', () => {
    assert.deepEqual(og.images, [OG_IMAGE])
    assert.equal(twitter.card, 'summary_large_image')
  })

  it('uses the same title in the structured data', () => {
    const page = projectsJsonLd(projects)['@graph'].find((node) => node['@type'] === 'CollectionPage') as { name: string }
    assert.equal(page.name, PROJECTS_TITLE)
  })
})
