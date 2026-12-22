// The story on each project's own page (/projects/<slug>), next to the basics in projects.ts.
// Separate file, so the terminal (which only needs the basics) doesn't send these texts to the browser.
// Facts come from each repo's README.md and PRIVACY.md; images are crops of its store/ screenshots.

type Shot = { src: string; width: number; height: number; alt: string }

export type ProjectDetails = {
  /** Small colour accent, taken from the project's own logo */
  accent: string
  /** Link preview, 1280x640 */
  socialImage: string
  /** For search results and link previews, when the text on the page is too long (over 160 characters) */
  metaDescription?: string
  /** One line under the buttons */
  availability: string
  features: { title: string; text: string; image: Shot }[]
  /** Technical problems and how they were solved */
  challenges: { problem: string; solution: string }[]
  privacy: { label: string; text: string }[]
  /** Latest versions, newest first. Only what a user notices; keep it to about three. */
  updates: { version: string; date: string; text: string }[]
  /** Small print at the bottom */
  note?: string
}

const shot = (name: string, width: number, height: number, alt: string): Shot => ({ src: `/images/projects/${name}.jpg`, width, height, alt })

export const projectDetails: Record<string, ProjectDetails> = {
  pricewatchy: {
    accent: '#ff7a5c',
    socialImage: '/images/projects/pricewatchy-social.jpg',
    metaDescription: 'Browser extension that watches the price in any online store and shows you when it drops. Your own browser does the checking.',
    availability: 'Works in Chrome, Edge and Brave.',
    features: [
      {
        title: 'Track a product in one click',
        text: 'Open a product page in any online store and press Track this page. From then on it checks the price for you, every three hours by default.',
        image: shot('pricewatchy-track', 820, 615, 'The PriceWatchy popup with four tracked products and the total saved'),
      },
      {
        title: 'Price history',
        text: 'Every price change since you added a product is in a chart, so you can see if it was cheaper before.',
        image: shot('pricewatchy-history', 850, 630, 'Price history of a pair of headphones, dropping from 249 to 199 euros'),
      },
      {
        title: 'Set a target price',
        text: 'The icon shows a number once your target is reached. You can also count every drop or turn it off, per product.',
        image: shot('pricewatchy-target', 840, 630, 'Setting a target price of 200 euros for a product, in the dark theme'),
      },
    ],
    challenges: [
      {
        problem: 'Shops block servers',
        solution: 'Stores like Albert Heijn and Zalando turn away price checks that come from a server. So there is no server: your own browser reads the page, just like when you visit it yourself.',
      },
      {
        problem: 'Every shop is built differently',
        solution: 'It looks for the price in the structured data of the page, then in the meta tags, then in the markup. Nothing there? You click the price once and it remembers the spot.',
      },
      {
        problem: 'Some prices only appear with JavaScript',
        solution: 'Most checks never open a tab. Shops like Zara and Nespresso get a minimized window that closes itself, and once a day it tries again without one.',
      },
    ],
    privacy: [
      { label: 'Stored', text: 'Your products, prices and lists stay in your own browser. Removing the extension deletes them, so there is a backup button.' },
      { label: 'Synced', text: 'Only if you turn it on, and then through your own browser account.' },
      { label: 'Access', text: 'It asks for access to all websites, because you decide which shops it reads. It does not keep your browsing history.' },
    ],
    updates: [
      { version: '1.2', date: '2026-12-22', text: 'A related product, a price of 0 or another currency no longer counts as a price drop. Pick price on a product corrects a wrong one.' },
      { version: '1.1.2', date: '2026-12-09', text: 'No tabs or tab groups are left behind after a check.' },
      { version: '1.1', date: '2026-12-03', text: 'Most prices are now checked without opening a tab.' },
    ],
  },
  autotabgroups: {
    accent: '#ff8a4c',
    socialImage: '/images/projects/autotabgroups-social.jpg',
    availability: 'Works in Chrome, Edge and Brave.',
    features: [
      {
        title: 'Tabs group themselves',
        text: 'Open a tab and it lands in the right group straight away. If the group does not exist yet in that window, it is made for you.',
        image: shot('autotabgroups-before-after', 1120, 610, 'A cluttered tab bar before, and the same tabs sorted into Work, Social, News and Shopping after'),
      },
      {
        title: 'Set it up once',
        text: 'Give a group a name, a colour and a list of websites. Subdomains match too, and you can paste a full link. Save, and all your open tabs are sorted.',
        image: shot('autotabgroups-settings', 760, 570, 'The settings page with a Work group and a Social group, each with a colour and a list of domains'),
      },
    ],
    challenges: [
      {
        problem: 'Moving a tab yourself',
        solution: 'Ungroup a tab by hand and it is not pulled straight back. Pinned tabs, and groups you or another tool made, are left alone.',
      },
      {
        problem: 'Double groups',
        solution: 'When tabs load at the same moment, each could create the same group. Changes are now handled one by one.',
      },
      {
        problem: 'No network access',
        solution: 'The extension can see your tabs, so its security policy blocks all network requests. It cannot send them anywhere.',
      },
    ],
    privacy: [
      { label: 'Stored', text: 'Only your groups: names, colours and websites. Removing the extension deletes them.' },
      { label: 'Synced', text: 'Through your own browser account, if browser sync is on, so your groups follow you to your other computers.' },
      { label: 'Access', text: 'It compares the address of a tab with your list. It never reads what is on the page.' },
    ],
    updates: [
      { version: '1.2.3', date: '2026-12-22', text: 'Tabs and groups that you or another tool arranged are left alone, and all network requests are blocked.' },
      { version: '1.1.7', date: '2026-12-14', text: 'You get a warning when a website is already caught by another group.' },
      { version: '1.1.6', date: '2026-12-10', text: 'Pick another colour in the tab bar and the settings remember it.' },
    ],
  },
  quickwatchpip: {
    accent: '#b79bff',
    socialImage: '/images/projects/quickwatchpip-social.jpg',
    metaDescription: 'Browser extension that keeps Twitch, YouTube and Spotify floating on top while you work, and shows when a streamer goes live.',
    availability: 'Works in Chrome, Edge and Brave. Not in the Chrome Web Store yet; the steps to install it are on GitHub.',
    features: [
      {
        title: 'Plays on top of everything',
        text: 'Click a favourite and it plays in a small window on top of everything, while you stay on the tab you were on.',
        image: shot('quickwatchpip-floating', 800, 600, 'A stream playing in a small floating window on top of a project plan'),
      },
      {
        title: 'Know who is live',
        text: 'Add Twitch and YouTube channels, and the ones that are live get a red badge. When a stream starts, a number on the icon tells you, so no tab has to stay open to check.',
        image: shot('quickwatchpip-favourites', 715, 536, 'The popup with favourites as cards; three of them have a red Live badge'),
      },
      {
        title: 'Music and podcasts too',
        text: 'Add Spotify playlists, albums, tracks and episodes. They open in a mini player that stays on top.',
        image: shot('quickwatchpip-spotify', 732, 680, 'Spotify favourites in the popup, with the mini player below it'),
      },
    ],
    challenges: [
      {
        problem: 'A video may only float right after a click',
        solution: 'And the popup closes as soon as you leave it, so it cannot hold the video. The stream opens in its own tab, starts floating while your click still counts, and brings you back to where you were.',
      },
      {
        problem: 'Live status without an account or API key',
        solution: 'Twitch shows a placeholder image for a channel that is offline, and YouTube marks a running stream in its page. The extension checks for those two things.',
      },
      {
        problem: 'Spotify has no picture to float',
        solution: "So it opens Spotify's own Miniplayer. If Spotify does not offer it, a small player of its own takes over.",
      },
    ],
    privacy: [
      { label: 'Stored', text: 'Your favourites, in your own browser. Removing the extension deletes them.' },
      { label: 'Synced', text: 'Through your own browser account, if browser sync is on.' },
      { label: 'Access', text: 'Only YouTube, Twitch and Spotify. Your browser asks them who is live, just like when you visit them yourself.' },
    ],
    updates: [
      { version: '0.7', date: '2026-12-22', text: 'Add YouTube channels as favourites and see when they go live.' },
      { version: '0.6', date: '2026-12-18', text: 'Your favourites sync between your computers, and you can copy all links at once.' },
      { version: '0.5', date: '2026-12-14', text: 'The icon shows how many of your favourites went live.' },
    ],
    note: 'QuickWatchPiP is not affiliated with or endorsed by YouTube, Google, Twitch or Spotify.',
  },
}
