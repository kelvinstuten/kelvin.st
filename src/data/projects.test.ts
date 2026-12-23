// Checks the projects data and the site menu. Run with `npm test`.
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readdirSync } from 'node:fs'
import { projects } from './projects.ts'
import { aboutById } from './about.ts'
import { currentPage, pages } from './navigation.ts'
import { projectDetails } from './projectDetails.ts'
import { dailyApps, homelabGroups, labPages, nextLabPage } from './lab.ts'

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

describe('project pages', () => {
  it('has a story, with existing images and alt texts, for every project and nothing else', () => {
    assert.deepEqual(Object.keys(projectDetails).sort(), projects.map((p) => p.slug).sort())
    for (const [slug, details] of Object.entries(projectDetails)) {
      assert.ok(existsSync(`public${details.socialImage}`), `missing link preview for ${slug}`)
      for (const { image } of details.features) {
        assert.ok(existsSync(`public${image.src}`), `missing ${image.src}`)
        assert.ok(image.alt.length > 20, `alt text too short for ${image.src}`)
      }
    }
  })
})

describe("what's new", () => {
  it('lists the updates of every project with a valid date, newest first', () => {
    for (const [slug, { updates }] of Object.entries(projectDetails)) {
      const dates = updates.map(({ date }) => date)
      assert.ok(dates.length > 0, `no updates for ${slug}`)
      for (const date of dates) assert.equal(new Date(date).toISOString().slice(0, 10), date)
      assert.deepEqual(dates, [...dates].sort().reverse(), `${slug} is not newest first`)
    }
  })
})

describe('search descriptions', () => {
  it('say right away what each project is', () => {
    for (const { slug, name, searchTitle } of projects) {
      const { availability, metaDescription } = projectDetails[slug]
      for (const text of [availability, metaDescription]) assert.ok(text.startsWith('Free browser extension'), text)
      assert.ok(searchTitle.startsWith(`${name} - `) && searchTitle.endsWith(' | Kelvin Stuten'), searchTitle)
    }
  })

  it('are short enough for search results', () => {
    for (const { slug } of projects) {
      const text = projectDetails[slug].metaDescription
      assert.ok(text.length <= 160, `${slug}: ${text.length} characters`)
    }
  })
})

describe('lab', () => {
  it('lists every page under /lab, and nothing else', () => {
    const folders = readdirSync('src/app/lab', { withFileTypes: true }).filter((entry) => entry.isDirectory())
    assert.deepEqual(folders.map((entry) => entry.name).sort(), labPages.map(({ slug }) => slug).sort())
  })

  it('leads past every page with the next links, and back to the start', () => {
    const visited = [labPages[0].slug]
    for (let i = 1; i < labPages.length; i++) visited.push(nextLabPage(visited[i - 1]).slug)
    assert.deepEqual(visited, labPages.map(({ slug }) => slug))
    assert.equal(nextLabPage(visited[visited.length - 1]).slug, visited[0])
  })

  it('takes the daily apps from the homelab list, so none is shown twice', () => {
    const all = homelabGroups.flatMap(({ apps }) => apps)
    for (const app of dailyApps.flatMap(({ apps }) => apps)) assert.ok(all.includes(app), `${app} is not in homelabGroups`)
  })

  it('gives every daily app its own colour', () => {
    assert.equal(new Set(dailyApps.map(({ color }) => color)).size, dailyApps.length)
  })

  it('has a link preview image for every page', () => {
    for (const { slug, socialImage } of labPages) assert.ok(existsSync(`public${socialImage.url}`), `missing link preview for ${slug}`)
  })
})

describe('navigation', () => {
  it('marks the menu item of the page you are on, or below', () => {
    assert.equal(currentPage('/projects', '/projects'), 'page')
    assert.equal(currentPage('/projects', '/projects/pricewatchy'), 'true')
    assert.equal(currentPage('/', '/projects'), undefined)
    assert.equal(currentPage('/projects', '/projects-old'), undefined)
  })

  it('only links to pages that exist', () => {
    for (const { href } of pages) {
      const file = href === '/' ? 'src/app/page.tsx' : `src/app${href}/page.tsx`
      assert.ok(existsSync(file), `no page for ${href} (${file})`)
    }
  })
})
