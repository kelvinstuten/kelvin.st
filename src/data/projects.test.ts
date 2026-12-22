// Checks the projects data and the site menu. Run with `npm test`.
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync } from 'node:fs'
import { projects } from './projects.ts'
import { aboutById } from './about.ts'
import { pages } from './navigation.ts'

describe('projects', () => {
  it('has unique slugs and exactly one featured project', () => {
    assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length)
    assert.equal(projects.filter((p) => p.featured).length, 1)
  })

  it('has an image file for every project', () => {
    for (const project of projects) {
      assert.ok(existsSync(`public${project.image}`), `missing image for ${project.name}: public${project.image}`)
    }
  })

  it('links to GitHub and the Chrome Web Store over https', () => {
    for (const project of projects) {
      assert.match(project.githubUrl, /^https:\/\/github\.com\/kelvinstuten\//)
      if (project.storeUrl) assert.match(project.storeUrl, /^https:\/\/chromewebstore\.google\.com\//)
    }
  })

  it('shows the same projects in the terminal as on the page', () => {
    const terminal = aboutById('projects')
    assert.ok(terminal)
    assert.deepEqual(
      terminal.items.map((item) => [item.label, item.href]),
      projects.map((project) => [project.name, project.storeUrl ?? project.githubUrl]),
    )
  })
})

describe('navigation', () => {
  it('only links to pages that exist', () => {
    for (const { href } of pages) {
      const file = href === '/' ? 'src/app/page.tsx' : `src/app${href}/page.tsx`
      assert.ok(existsSync(file), `no page for ${href} (${file})`)
    }
  })
})
