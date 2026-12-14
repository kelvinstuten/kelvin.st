// Builds /llms.txt: a short Markdown summary of the site for AI assistants (llmstxt.org format).
// Generated from the same data as the site, so it never drifts. Relative .ts imports for Node's test runner.
import { SITE_DESCRIPTION, SITE_URL } from './site.ts'
import { projects } from './projects.ts'
import { skillGroups } from './skills.ts'

export function llmsTxt(): string {
  const lines = [
    '# Kelvin Stuten',
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    'Personal website: a short intro, an interactive terminal that lists skills, and a page with projects.',
    '',
    '## Pages',
    '',
    `- [Home](${SITE_URL}/): intro and skills`,
    `- [Projects](${SITE_URL}/projects): browser extensions, with links to the Chrome Web Store and GitHub`,
    '',
    '## Projects',
    '',
    ...projects.map((p) => `- [${p.name}](${p.storeUrl ?? p.githubUrl}): ${p.description}${p.storeUrl ? ` Source: ${p.githubUrl}` : ''}`),
    '',
    '## Skills',
    '',
    ...skillGroups.map((g) => `- ${g.label}: ${g.skills.join(', ')}`),
    '',
    '## Contact',
    '',
    '- Email: hello@kelvin.st',
    '- LinkedIn: https://www.linkedin.com/in/kelvinstuten',
    '- GitHub: https://github.com/kelvinstuten',
    '',
  ]
  return lines.join('\n')
}
