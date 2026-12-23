// Pages listed on /lab, in this order. Each one lives in src/app/lab/<slug>/page.tsx.
export const labPages = [
  {
    slug: 'how-this-site-is-built',
    title: 'From solo to duo',
    summary: 'My homepage from 2023 next to the one from today, and what happened in between.',
    socialImage: { url: '/images/lab/site-social.jpg', width: 1280, height: 640, alt: 'The homepage of kelvin.st in 2023 and in 2026' },
  },
  {
    slug: 'devops',
    title: 'The DevOps behind this site',
    summary: 'What happens when I push a change to this site, with GitHub, Vercel and Cloudflare.',
    socialImage: { url: '/images/lab/devops-social.jpg', width: 1280, height: 640, alt: 'A terminal where git push starts six checks, and kelvin.st goes live' },
  },
  {
    slug: 'homelab',
    title: 'Kubernetes playground at home',
    summary: 'My homelab, where I try out apps like Home Assistant, Immich and local AI.',
    socialImage: { url: '/images/lab/homelab-social.jpg', width: 1280, height: 640, alt: 'The apps Kelvin Stuten uses and tried out in a homelab' },
  },
]

export const labPage = (slug: string) => labPages.find((page) => page.slug === slug)!

// The page after this one, in the order of /lab; after the last one it starts again
export const nextLabPage = (slug: string) => labPages[(labPages.findIndex((page) => page.slug === slug) + 1) % labPages.length]

// The same homepage twice: commit 9f6d408 (August 2023) and today, both at 1440×900
export const thenAndNow = [
  { year: '2023', src: '/images/lab/site-2023.jpg', alt: 'The homepage in August 2023: an older photo, and all skills in one long list' },
  { year: '2026', src: '/images/lab/site-2026.jpg', alt: 'The homepage in December 2026: a new photo, a page menu and the skills in a terminal' },
]

// The way from a push to the live site; steps in the same group run at the same time
export const route = [
  [{ name: 'git push', what: 'I push to main', color: '#fcd34d' }],
  [
    { name: 'GitHub Actions', what: 'Runs six checks on the code', color: '#c4b5fd' },
    { name: 'Vercel', what: 'Builds the pages as static files and puts them live', color: '#6ee7b7' },
  ],
  [{ name: 'Cloudflare', what: 'Sits in front: DNS, HTTPS and protection against attacks', color: '#fdba74' }],
]

// The steps of .github/workflows/ci.yml, in the same order
export const ciSteps = [
  { name: 'install', what: 'locked versions, install scripts blocked' },
  { name: 'lint', what: 'code style and accessibility' },
  { name: 'typecheck', what: 'TypeScript has to agree' },
  { name: 'test', what: 'commands, links and structured data' },
  { name: 'build', what: 'all pages, as static files' },
  { name: 'audit', what: 'known security issues in packages' },
]

// The apps in daily use, on top of the homelab page. The figures are one day, copied by hand: change the date with them.
// Never publish meter readings or a usage graph: those are private, and show when nobody is home.
export const figuresFrom = 'December 2026'
export const dailyApps = [
  {
    name: 'Pi-hole + Unbound',
    apps: ['Pi-hole', 'Unbound'],
    color: '#fda4af',
    text: 'Pi-hole blocks ads and trackers for every device in my house. Unbound looks up the rest itself, so no DNS provider gets to see the full list of sites.',
    figures: [
      { figure: '85,449', text: 'lookups in a day' },
      { figure: '12.2%', text: 'of them blocked' },
      { figure: '731,359', text: 'domains on the lists' },
    ],
  },
  {
    name: 'P1 Monitor',
    apps: ['P1 Monitor'],
    color: '#fcd34d',
    text: 'Reads my smart meter, so I can see what the house uses right now and what that costs me.',
    figures: [
      { figure: '7.7 kWh', text: 'electricity in a day' },
      { figure: '2.4 m³', text: 'gas in a day' },
      { figure: '€4.06', text: 'for both' },
    ],
  },
  {
    name: 'Immich',
    apps: ['Immich', 'Photo search in Immich'],
    color: '#6ee7b7',
    text: 'All my photos and videos are on my own server. I type "beach" and it finds them.',
    figures: [],
  },
  {
    name: 'Homebridge',
    apps: ['Homebridge'],
    color: '#fdba74',
    text: 'With this, devices that do not support Apple Home still show up in my Home app.',
    figures: [],
  },
  {
    name: 'Syncthing',
    apps: ['Syncthing'],
    color: '#7dd3fc',
    text: 'Keeps my folders the same on all my devices, without needing a cloud.',
    figures: [],
  },
  {
    name: 'Zerobyte',
    apps: ['Zerobyte'],
    color: '#c4b5fd',
    text: 'Makes my backups on a schedule.',
    figures: [],
  },
]

// Mostly what is public in github.com/kelvinstuten/kubernetes-homelab-examples.
// Apps tried out, not all of them still in use. Keep it general: no addresses, versions, ports or host names.
export const homelabGroups = [
  { name: 'The house', what: 'Smart home', color: '#fcd34d', apps: ['Home Assistant', 'Homebridge', 'P1 Monitor'] },
  { name: 'Daily life', what: 'Notes, recipes and plans', color: '#6ee7b7', apps: ['Immich', 'Obsidian sync', 'Karakeep', 'Mealie', 'Planka', 'Wallos'] },
  { name: 'AI', what: 'Running models at home', color: '#c4b5fd', apps: ['Open WebUI', 'Ollama', 'Unsloth Studio', 'Photo search in Immich'] },
  { name: 'Safekeeping', what: 'Mail archives', color: '#7dd3fc', apps: ['Syncthing', 'Zerobyte', 'Mail Archiver', 'Open Archiver'] },
  { name: 'Network', what: 'DNS and VPN', color: '#fda4af', apps: ['Pi-hole', 'Unbound', 'Technitium', 'WireGuard', 'Cloudflare Tunnel'] },
]
