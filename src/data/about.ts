// Personal "about me" content for the skills terminal.
// Only shown through terminal commands, but also rendered (hidden) in the HTML for search engines.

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
      { label: 'Sim racing', note: 'iRacing & BeamNG.drive' },
      { label: 'Cars & motorsport' },
      { label: 'Homelab' },
      { label: 'Automating things' },
      { label: 'Building AI apps', note: 'running them locally' },
      { label: 'Gaming' },
    ],
  },
  {
    id: 'games',
    title: 'Favourite games',
    items: [
      { label: 'BeamNG.drive' },
      { label: 'Elden Ring' },
      { label: "Baldur's Gate 3" },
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
    items: [
      {
        label: 'AutoTabGroups',
        note: 'browser extension that sorts your tabs into groups by domain, no server or tracking',
        href: 'https://github.com/kelvinstuten/AutoTabGroups',
      },
      {
        label: 'PriceWatchy',
        note: 'browser extension that tracks prices in any webshop, all stored in your own browser',
        href: 'https://github.com/kelvinstuten/PriceWatchy',
      },
      {
        label: 'QuickWatchPiP',
        note: "browser extension that pops your favourite Twitch and YouTube livestreams into Picture-in-Picture and shows who's live",
        href: 'https://github.com/kelvinstuten/QuickWatchPiP',
      },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [{ label: 'Obsidian' }, { label: 'Visual Studio Code' }, { label: 'Claude' }, { label: 'Unsloth Studio' }],
  },
]

export const aboutById = (id: string) => aboutSections.find((section) => section.id === id)
