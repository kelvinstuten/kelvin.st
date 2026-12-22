// Single source for projects: used by the /projects page and by the terminal's `projects` command.
// Images are the Chrome Web Store promo images from each repo's store/ folder (compressed to JPEG).

export type Project = {
  slug: string
  name: string
  /** One line for the terminal */
  summary: string
  /** Headline on the projects page */
  tagline: string
  /** Two sentences under the tagline on the projects page */
  description: string
  tags: string[]
  image: string
  githubUrl: string
  storeUrl?: string
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'autotabgroups',
    name: 'Auto Tab Groups',
    summary: 'browser extension that puts every tab into the right group the moment it opens, based on the website',
    tagline: 'Never sort a tab by hand again.',
    description: 'Every tab lands in the right group the moment it opens, based on the website. Set it up once and your tab bar stays tidy.',
    tags: ['Chrome extension', 'Productivity'],
    image: '/images/projects/autotabgroups.jpg',
    githubUrl: 'https://github.com/kelvinstuten/AutoTabGroups',
    storeUrl: 'https://chromewebstore.google.com/detail/iofemicojgilacoihakcpeiakpanhdfl',
    featured: true,
  },
  {
    slug: 'pricewatchy',
    name: 'PriceWatchy',
    summary: 'browser extension that watches prices in any online store and shows you when they drop',
    tagline: 'Stop checking the same product page every day.',
    description:
      'PriceWatchy watches the price for you, in any online store, and shows you when it drops. Your own browser does the checking, so even shops that block servers, like Albert Heijn and Zalando, work.',
    tags: ['Chrome extension', 'Privacy-first', 'Price tracker'],
    image: '/images/projects/pricewatchy.jpg',
    githubUrl: 'https://github.com/kelvinstuten/PriceWatchy',
    storeUrl: 'https://chromewebstore.google.com/detail/fhpepjgenabajhnfbcbpffohmfhjejkc',
  },
  {
    slug: 'quickwatchpip',
    name: 'QuickWatchPiP',
    summary: 'browser extension that floats your favourite Twitch streams, YouTube videos and Spotify music on top of everything, and tells you who went live',
    tagline: 'Keep watching while you work.',
    description:
      'Your favourite Twitch streams, YouTube videos and Spotify music float on top of everything, one click from your toolbar. A number on the icon tells you when a streamer goes live.',
    tags: ['Chrome extension', 'Twitch · YouTube · Spotify'],
    image: '/images/projects/quickwatchpip.jpg',
    githubUrl: 'https://github.com/kelvinstuten/QuickWatchPiP',
  },
]

/** Projects in display order: the featured one first, the rest as listed */
export const projectsInOrder: Project[] = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
