// Builds /llms.txt: a short Markdown summary of the site for AI assistants (llmstxt.org format).
// Generated from the same data as the site, so it never drifts. Relative .ts imports for Node's test runner.
import { SITE_DESCRIPTION, SITE_URL } from './site.ts'
import { projectsInOrder } from './projects.ts'
import { PROJECTS_TAGLINE } from './pageMetadata.ts'
import { aboutSections } from './about.ts'
import { skillGroups } from './skills.ts'

export function llmsTxt(): string {
  // Everything the terminal shows about Kelvin (hobbies, favourites, tools); projects have their own section above
  const about = aboutSections.filter((section) => section.id !== 'projects')
  const lines = [
    '# Kelvin Stuten',
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    'Personal website: a short intro, an interactive terminal with skills, hobbies and favourites, and a page with projects.',
    '',
    '## Pages',
    '',
    `- [Home](${SITE_URL}/): intro and an interactive terminal with skills, hobbies and favourites`,
    `- [Projects](${SITE_URL}/projects): ${PROJECTS_TAGLINE} Browser extensions, with links to the Chrome Web Store and GitHub.`,
    '',
    '## Projects',
    '',
    ...projectsInOrder.map((p) => `- [${p.name}](${p.storeUrl ?? p.githubUrl}): ${p.description}${p.storeUrl ? ` Source: ${p.githubUrl}` : ''}`),
    '',
    '## Skills',
    '',
    ...skillGroups.map((g) => `- ${g.label}: ${g.skills.join(', ')}`),
    '',
    '## About Kelvin',
    '',
    'Also available as commands in the terminal on the homepage.',
    '',
    ...about.flatMap((section) => [
      `### ${section.title}`,
      '',
      ...section.items.map((item) => `- ${item.href ? `[${item.label}](${item.href})` : item.label}${item.note ? ` (${item.note})` : ''}`),
      '',
    ]),
    '## Contact',
    '',
    '- Email: hello@kelvin.st',
    '- LinkedIn: https://www.linkedin.com/in/kelvinstuten',
    '- GitHub: https://github.com/kelvinstuten',
    '',
  ]
  return lines.join('\n')
}
