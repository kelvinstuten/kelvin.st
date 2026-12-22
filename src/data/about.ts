// Personal "about me" content for the skills terminal.
// Only shown through terminal commands, but also rendered (hidden) in the HTML for search engines.
import { projects } from './projects.ts'

export type AboutItem = {
  label: string
  note?: string
  href?: string
}

export type AboutSection = {
  /** Command name, e.g. `games`, and file name `games.txt` for `cat` */
  id: string
  title: string
  items: AboutItem[]
}

export const aboutSections: AboutSection[] = [
  {
    id: 'hobbies',
    title: 'Hobbies',
    items: [
      { label: 'Homelab & Automation' },
      { label: 'AI', note: 'new models, agents, coding' },
      { label: 'Cars & motorsport' },
      { label: 'Gaming' },
      { label: 'Sim racing', note: 'iRacing' },
    ],
  },
  {
    id: 'games',
    title: 'Favourite games',
    items: [
      { label: 'Grand Theft Auto VI' },
      { label: 'BeamNG.drive' },
      { label: 'Elden Ring' },
      { label: "Baldur's Gate 3" },
      { label: 'The Legend of Zelda: Ocarina of Time' },
      { label: 'iRacing' },
    ],
  },
  {
    id: 'cars',
    title: 'Favourite cars',
    items: [{ label: 'Porsche 911 GT3 (992)' }, { label: 'Toyota Supra MK4 (A80)' }],
  },
  {
    id: 'favorites',
    title: 'Favourite websites',
    items: [
      { label: 'reddit.com', href: 'https://www.reddit.com' },
      { label: 'tweakers.net', href: 'https://tweakers.net' },
      { label: 'youtube.com', href: 'https://www.youtube.com' },
      { label: 'selfh.st', href: 'https://selfh.st/' },
    ],
  },
  {
    id: 'projects',
    title: 'Projects',
    // Derived from projects.ts, so the terminal and the /projects page never drift apart.
    // Links to where you install it: the Chrome Web Store, or GitHub when it is not in the store
    items: projects.map((project) => ({ label: project.name, note: project.summary, href: project.storeUrl ?? project.githubUrl })),
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [{ label: 'Obsidian' }, { label: 'Visual Studio Code' }, { label: 'Claude' }, { label: 'Unsloth Studio' }],
  },
]

export const aboutById = (id: string) => aboutSections.find((section) => section.id === id)
