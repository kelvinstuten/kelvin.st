// Single source for projects: used by the /projects page and by the terminal's `projects` command.
// Images are the Chrome Web Store promo images from each repo's store/ folder (compressed to JPEG).

export type Project = {
  slug: string
  name: string
  /** One line for the terminal */
  summary: string
  /** Headline on the projects page */
  tagline: string
  /** Title in search results: what people search for first, the site owner last */
  searchTitle: string
  /** Under the tagline. That it is a free browser extension is said once per page, in `availability` */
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
    searchTitle: 'Auto Tab Groups - group Chrome tabs automatically | Kelvin Stuten',
    description:
      'Every tab goes into the right group as soon as you open it. You only have to say once which website goes where.',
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
    searchTitle: 'PriceWatchy - price tracker for any online store | Kelvin Stuten',
    description:
      'PriceWatchy keeps an eye on prices in any online store and shows you when one drops. Your own browser does the checking, so it also works for shops that block servers, like Albert Heijn and Zalando.',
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
    searchTitle: 'QuickWatchPiP - Twitch and YouTube in a floating window | Kelvin Stuten',
    description:
      'Your favourite Twitch streams, YouTube videos and Spotify music float on top of everything while you do something else. A number on the icon tells you when a streamer goes live.',
    tags: ['Chrome extension', 'Twitch · YouTube · Spotify'],
    image: '/images/projects/quickwatchpip.jpg',
    githubUrl: 'https://github.com/kelvinstuten/QuickWatchPiP',
  },
]

/** Projects in display order: the featured one first, the rest as listed */
export const projectsInOrder: Project[] = [...projects].sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
