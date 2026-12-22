// Pages listed on /lab, in this order. Each one lives in src/app/lab/<slug>/page.tsx.
export const labPages = [
  {
    slug: 'how-this-site-is-built',
    title: 'Same site, three years later',
    summary: 'My homepage from 2023 next to the one from today, and what happened in between.',
    socialImage: { url: '/images/lab/site-social.jpg', width: 1280, height: 640, alt: 'The homepage of kelvin.st in 2023 and in 2026' },
  },
  {
    slug: 'homelab',
    title: 'My homelab',
    summary: 'Kubernetes at home, where I try out apps like Home Assistant, Immich and local AI.',
    socialImage: { url: '/images/lab/homelab-social.jpg', width: 1280, height: 640, alt: 'The apps Kelvin Stuten tried out in a homelab' },
  },
]

// The same homepage twice: commit 9f6d408 (August 2023) and today, both at 1440×900
export const thenAndNow = [
  { year: '2023', src: '/images/lab/site-2023.jpg', alt: 'The homepage in August 2023: an older photo, and all skills in one long list' },
  { year: '2026', src: '/images/lab/site-2026.jpg', alt: 'The homepage in December 2026: a dark theme, a page menu and the skills in a terminal' },
]

// The steps of .github/workflows/ci.yml, in the same order
export const ciSteps = [
  { name: 'install', what: 'locked versions, install scripts blocked' },
  { name: 'lint', what: 'code style and accessibility' },
  { name: 'typecheck', what: 'TypeScript has to agree' },
  { name: 'test', what: 'terminal commands, links and structured data' },
  { name: 'build', what: 'all pages, as static files' },
  { name: 'audit', what: 'known security issues in packages' },
]

// Mostly what is public in github.com/kelvinstuten/kubernetes-homelab-examples.
// Apps tried out, not all of them still in use. Keep it general: no addresses, versions, ports or host names.
export const homelabGroups = [
  { name: 'The house', what: 'Lights, sensors and the energy meter', color: '#fcd34d', apps: ['Home Assistant', 'Homebridge', 'P1 Monitor'] },
  { name: 'Daily life', what: 'Photos, notes, recipes and plans', color: '#6ee7b7', apps: ['Immich', 'Obsidian sync', 'Karakeep', 'Mealie', 'Planka', 'Wallos'] },
  { name: 'AI', what: 'Running models at home', color: '#c4b5fd', apps: ['Open WebUI', 'Ollama', 'Unsloth Studio', 'Photo search in Immich'] },
  { name: 'Safekeeping', what: 'Files, mail and backups', color: '#7dd3fc', apps: ['Syncthing', 'Zerobyte', 'Mail Archiver', 'Open Archiver'] },
  { name: 'Network', what: 'Ad blocking, DNS and VPN', color: '#fda4af', apps: ['Pi-hole', 'Unbound', 'Technitium', 'WireGuard', 'Cloudflare Tunnel'] },
]
