// Unit tests for the terminal commands. Run with `npm test` (Node's built-in test runner, no dependencies).
import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { COMMANDS, complete, FILES, FORTUNES, QUICK_COMMANDS, run, SHAREABLE, shareable, type Output } from './commands.ts'
import { skillGroups } from '../../data/skills.ts'

// Helpers to read results without repeating type guards in every test
const asText = (output: Output | 'clear') => {
  assert.ok(output !== 'clear' && output.kind === 'text', `expected text output, got ${JSON.stringify(output)}`)
  return output.lines.map((line) => line.text).join('\n')
}
const sectionTitles = (output: Output | 'clear') => {
  assert.ok(output !== 'clear' && output.kind === 'sections', 'expected sections output')
  return output.sections.map((section) => section.title)
}

describe('run', () => {
  it('returns nothing for empty input', () => {
    assert.deepEqual(run('   '), { kind: 'none' })
  })

  it('is case-insensitive and ignores surrounding spaces', () => {
    assert.deepEqual(run('  HELP '), run('help'))
  })

  it('lists the public commands in help, without hidden ones', () => {
    const output = run('help')
    assert.ok(output !== 'clear' && output.kind === 'table')
    const listed = output.rows.map(([cmd]) => cmd)
    for (const cmd of ['projects', 'hobbies', 'favorites', 'tools', 'whoami', 'contact', 'credits', 'clear']) {
      assert.ok(listed.includes(cmd), `help should list ${cmd}`)
    }
    for (const hidden of ['sudo', 'fortune', 'coffee', 'games', 'cars']) {
      assert.ok(!listed.some((cmd) => cmd.startsWith(hidden)), `help should not list ${hidden}`)
    }
  })

  it('shows all skill groups, or a single one', () => {
    const all = run('skills')
    assert.ok(all !== 'clear' && all.kind === 'groups')
    assert.equal(all.groups.length, skillGroups.length)

    const one = run('skills cloud')
    assert.ok(one !== 'clear' && one.kind === 'groups')
    assert.deepEqual(one.groups.map((g) => g.id), ['cloud'])
  })

  it('has an AI skill group', () => {
    const output = run('skills ai')
    assert.ok(output !== 'clear' && output.kind === 'groups')
    assert.equal(output.groups[0].label, 'AI')
    assert.ok(output.groups[0].skills.includes('Building AI agents'))
  })

  it('shows how the site was built with credits', () => {
    assert.match(asText(run('credits')), /Next\.js, React, TypeScript and Tailwind CSS/)
  })

  it('reports an unknown skill group', () => {
    assert.match(asText(run('skills nope')), /unknown group "nope"/)
  })

  it('bundles games, cars and websites under favorites', () => {
    assert.deepEqual(sectionTitles(run('favorites')), ['Favourite games', 'Favourite cars', 'Favourite websites'])
  })

  it('gives every favourite website an https link', () => {
    const output = run('favorites')
    assert.ok(output !== 'clear' && output.kind === 'sections')
    const websites = output.sections.find((s) => s.id === 'favorites')
    assert.ok(websites)
    assert.ok(websites.items.every((item) => item.href?.startsWith('https://')))
  })

  it('does not expose games and cars as separate commands', () => {
    assert.match(asText(run('games')), /command not found/)
    assert.match(asText(run('cars')), /command not found/)
  })

  it('lists projects with install links and points to the projects page', () => {
    const output = run('projects')
    assert.ok(output !== 'clear' && output.kind === 'sections')
    const [projects, page] = output.sections
    assert.equal(projects.title, 'Projects')
    assert.deepEqual(projects.items.map((item) => item.label), ['Auto Tab Groups', 'PriceWatchy', 'QuickWatchPiP'])
    assert.ok(projects.items.every((item) => item.href?.startsWith('https://')))
    assert.deepEqual(page.items.map((item) => item.href), ['/projects'])
  })

  it('makes every contact detail a link, with the form on this site', () => {
    const output = run('contact')
    assert.ok(output !== 'clear' && output.kind === 'sections')
    const [form, ...others] = output.sections[0].items.map((item) => item.href ?? '')
    assert.equal(form, '/contact')
    assert.ok(others.every((href) => /^(mailto:|https:\/\/)/.test(href)))
  })

  it('shows hobbies and tools', () => {
    assert.deepEqual(sectionTitles(run('hobbies')), ['Hobbies'])
    assert.deepEqual(sectionTitles(run('tools')), ['Tools'])
  })

  it('lists files with ls and opens them with cat', () => {
    assert.match(asText(run('ls')), /skills\/ {2}projects\.txt {2}hobbies\.txt {2}favorites\.txt {2}tools\.txt/)
    assert.deepEqual(sectionTitles(run('cat tools.txt')), sectionTitles(run('tools')))
    assert.match(asText(run('cat skills/')), /Is a directory/)
    assert.match(asText(run('cat secrets.txt')), /No such file or directory/)
    assert.match(asText(run('cat')), /missing file/)
  })

  it('returns the clear signal', () => {
    assert.equal(run('clear'), 'clear')
  })

  it('handles the hidden gimmicks', () => {
    assert.equal(asText(run('sudo make me a sandwich')), 'Okay. 🥪')
    assert.match(asText(run('sudo rm -rf /')), /not in the sudoers file/)
    assert.ok(FORTUNES.includes(asText(run('fortune'))))
  })

  it('reports unknown commands', () => {
    assert.match(asText(run('foo')), /command not found: foo/)
  })
})

describe('shareable', () => {
  it('accepts the public commands, also with odd casing and spaces', () => {
    assert.equal(shareable('hobbies'), 'hobbies')
    assert.equal(shareable('  Skills   CLOUD '), 'skills cloud')
  })

  it('refuses everything else, so a link cannot put its own text on the site', () => {
    for (const raw of [null, '', 'clear', 'sudo', 'buy my stuff', 'skills buy my stuff', 'cat buy my stuff', 'ping evil.example']) {
      assert.equal(shareable(raw), null, `should refuse ${raw}`)
    }
  })

  it('only lists commands that work, and every button is one of them', () => {
    for (const command of SHAREABLE) {
      const output = run(command)
      assert.ok(output !== 'clear' && output.kind !== 'none', command)
      if (output.kind === 'text') assert.ok(!output.lines.some((line) => line.tone === 'error'), command)
    }
    for (const command of QUICK_COMMANDS) assert.equal(shareable(command), command)
  })
})

describe('complete', () => {
  it('completes a unique command prefix', () => {
    assert.equal(complete('he'), 'help')
    assert.equal(complete('to'), 'tools')
    assert.equal(complete('cr'), 'credits')
  })

  it('leaves ambiguous or unknown input unchanged', () => {
    assert.equal(complete('c'), 'c') // cat, contact, clear
    assert.equal(complete('xyz'), 'xyz')
  })

  it('completes skill groups and files', () => {
    assert.equal(complete('skills cl'), 'skills cloud')
    assert.equal(complete('cat fa'), 'cat favorites.txt')
  })

  it('only offers public commands and existing files', () => {
    assert.ok(!COMMANDS.includes('sudo'))
    assert.deepEqual(FILES, ['skills/', 'projects.txt', 'hobbies.txt', 'favorites.txt', 'tools.txt'])
  })
})
