// Single source for projects: used by the /projects page and by the terminal's `projects` command.
// Images are the Chrome Web Store promo images from each repo's store/ folder (compressed to JPEG).

export type Project = {
  slug: string
  name: string
  /** One line for the terminal */
  summary: string
  /** Headline on the projects page */
  tagline: string
  /** Longer text, shown for the featured project */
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
    name: 'AutoTabGroups',
    summary: 'browser extension that sorts your tabs into groups by domain, no server or tracking',
    tagline: 'Sorts your tabs into groups by domain, automatically.',
    description: 'Make a group, list its domains, and every matching tab lands in it. No server, no account, no tracking.',
    tags: ['Chrome extension', 'Productivity'],
    image: '/images/projects/autotabgroups.jpg',
    githubUrl: 'https://github.com/kelvinstuten/AutoTabGroups',
    storeUrl: 'https://chromewebstore.google.com/detail/iofemicojgilacoihakcpeiakpanhdfl',
  },
  {
    slug: 'pricewatchy',
    name: 'PriceWatchy',
    summary: 'browser extension that tracks prices in any webshop, all stored in your own browser',
    tagline: 'Watch the price of any product in any webshop.',
    description:
      'Track products, see their price history and get a count on the icon when a price drops or hits your target. Checks run in your own browser, so even shops that block servers work.',
    tags: ['Chrome extension', 'Privacy-first', 'Price tracker'],
    image: '/images/projects/pricewatchy.jpg',
    githubUrl: 'https://github.com/kelvinstuten/PriceWatchy',
    storeUrl: 'https://chromewebstore.google.com/detail/fhpepjgenabajhnfbcbpffohmfhjejkc',
    featured: true,
  },
  {
    slug: 'quickwatchpip',
    name: 'QuickWatchPiP',
    summary: "browser extension that plays your favourite Twitch streams, YouTube videos and Spotify music in Picture-in-Picture with one click, and shows who's live",
    tagline: 'Your favourite streams, videos and music in Picture-in-Picture, with one click.',
    description:
      "Click a favourite and it floats in Picture-in-Picture while you stay on your own tab. Twitch, YouTube and Spotify, with a Live badge for who's streaming. No server, no account.",
    tags: ['Chrome extension', 'Twitch · YouTube · Spotify'],
    image: '/images/projects/quickwatchpip.jpg',
    githubUrl: 'https://github.com/kelvinstuten/QuickWatchPiP',
  },
]
