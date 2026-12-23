// Builds /llms.txt: a short Markdown summary of the site for AI assistants (llmstxt.org format).
// Generated from the same data as the site, so it never drifts. Relative .ts imports for Node's test runner.
import { EMAIL, SITE_DESCRIPTION, SITE_URL, SOCIALS } from './site.ts'
import { projectsInOrder } from './projects.ts'
import { PROJECTS_TAGLINE } from './pageMetadata.ts'
import { labPages } from './lab.ts'
import { aboutSections } from './about.ts'
import { skillGroups } from './skills.ts'

const [linkedIn, gitHub] = SOCIALS

export function llmsTxt(): string {
  // Everything the terminal shows about Kelvin (hobbies, favourites, tools); projects have their own section above
  const about = aboutSections.filter((section) => section.id !== 'projects')
  const lines = [
    '# Kelvin Stuten',
    '',
    `> ${SITE_DESCRIPTION}`,
    '',
    'Personal website: a short intro, an interactive terminal with skills, hobbies and favourites, and pages about projects, this site and a homelab.',
    '',
    '## Pages',
    '',
    `- [Home](${SITE_URL}/): intro and an interactive terminal with skills, hobbies and favourites`,
    `- [Projects](${SITE_URL}/projects): ${PROJECTS_TAGLINE} Browser extensions, with links to the Chrome Web Store and GitHub.`,
    `- [Lab](${SITE_URL}/lab): how this site is built, the DevOps behind it, and the homelab`,
    `- [Contact](${SITE_URL}/contact): a form to send Kelvin a message`,
    '',
    '## Projects',
    '',
    ...projectsInOrder.map((p) => `- [${p.name}](${SITE_URL}/projects/${p.slug}): Browser extension. ${p.description}${p.storeUrl ? ` Install: ${p.storeUrl}` : ''} Source: ${p.githubUrl}`),
    '',
    '## Lab',
    '',
    ...labPages.map((a) => `- [${a.title}](${SITE_URL}/lab/${a.slug}): ${a.summary}`),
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
    `- Form: ${SITE_URL}/contact`,
    `- Email: ${EMAIL}`,
    `- LinkedIn: ${linkedIn.href}`,
    `- GitHub: ${gitHub.href}`,
    '',
  ]
  return lines.join('\n')
}
