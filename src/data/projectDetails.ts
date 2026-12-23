// The story on each project's own page (/projects/<slug>), next to the basics in projects.ts.
// Separate file, so the terminal (which only needs the basics) doesn't send these texts to the browser.
// Facts come from each repo's README.md and PRIVACY.md; images are crops of its store/ screenshots.

type Shot = { src: string; width: number; height: number; alt: string }

export type ProjectDetails = {
  /** Small colour accent, taken from the project's own logo */
  accent: string
  /** Link preview, 1280x640 */
  socialImage: string
  /** For search results and link previews, at most 160 characters */
  metaDescription: string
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
    metaDescription: 'Free browser extension that watches the price in any online store and shows you when it drops. Your own browser does the checking.',
    availability: 'Free browser extension for Chrome, Edge and Brave.',
    features: [
      {
        title: 'Track a product in one click',
        text: 'Open a product in any online store and press Track this page. After that it checks the price for you, every three hours unless you change that.',
        image: shot('pricewatchy-track', 820, 615, 'The PriceWatchy popup with four tracked products and the total saved'),
      },
      {
        title: 'Price history',
        text: 'You get a chart with every price change since you added the product. That way you can see if it was cheaper before.',
        image: shot('pricewatchy-history', 850, 630, 'Price history of a pair of headphones, dropping from 249 to 199 euros'),
      },
      {
        title: 'Set a target price',
        text: 'Fill in what you want to pay, and you see a number on the icon once the price gets there. You can also let it count every drop, or turn it off for a product.',
        image: shot('pricewatchy-target', 840, 630, 'Setting a target price of 200 euros for a product, in the dark theme'),
      },
    ],
    challenges: [
      {
        problem: 'Shops block servers',
        solution: 'Stores like Albert Heijn and Zalando turn away price checks that come from a server. That is why your own browser reads the page, just like when you visit it yourself.',
      },
      {
        problem: 'Every shop is built differently',
        solution: 'PriceWatchy looks for the price in the structured data of the page first, then in the meta tags and then in the markup. If it is not there either, you click on the price once and it remembers the spot.',
      },
      {
        problem: 'Some prices only appear with JavaScript',
        solution: 'Most checks work without opening a tab, but not for shops like Zara and Nespresso. Those get a minimized window that closes itself, and once a day PriceWatchy tries again without it.',
      },
    ],
    privacy: [
      { label: 'Stored', text: 'Your products, prices and lists are in your own browser, and there is a backup button.' },
      { label: 'Synced', text: 'Only if you turn it on, and then it goes through your own browser account.' },
      { label: 'Access', text: 'You choose which shops it reads, so it has to ask for access to all websites. It does not keep your browsing history.' },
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
    metaDescription: 'Free browser extension for Chrome, Edge and Brave that puts every tab into the right group the moment it opens, based on the website.',
    availability: 'Free browser extension for Chrome, Edge and Brave.',
    features: [
      {
        title: 'Tabs group themselves',
        text: 'Open a tab and it goes straight into the right group. If that window does not have the group yet, it makes one for you.',
        image: shot('autotabgroups-before-after', 1120, 610, 'A cluttered tab bar before, and the same tabs sorted into Work, Social, News and Shopping after'),
      },
      {
        title: 'Set it up once',
        text: 'Give a group a name, a colour and a list of websites. You can paste a full link, and subdomains count too. When you save, all the tabs you have open are sorted as well.',
        image: shot('autotabgroups-settings', 760, 570, 'The settings page with a Work group and a Social group, each with a colour and a list of domains'),
      },
    ],
    challenges: [
      {
        problem: 'Moving a tab yourself',
        solution: 'It would be annoying if a tab jumped straight back after you took it out of a group, so that does not happen. Pinned tabs and groups that you or another tool made are left alone too.',
      },
      {
        problem: 'Double groups',
        solution: 'When a few tabs loaded at the same moment, each of them could make the same group. Now they wait for each other.',
      },
      {
        problem: 'No network access',
        solution: 'The extension can see your tabs, so its security policy blocks all network requests. It has no way to send them anywhere.',
      },
    ],
    privacy: [
      { label: 'Stored', text: 'Only your groups, with their names, colours and websites.' },
      { label: 'Synced', text: 'If browser sync is on, your groups come along to your other computers through your own browser account.' },
      { label: 'Access', text: 'It compares the address of a tab with your list, and never reads what is on the page.' },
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
    metaDescription: 'Free browser extension that keeps Twitch, YouTube and Spotify floating on top while you work, and shows when a streamer goes live.',
    availability: 'Free browser extension for Chrome, Edge and Brave. Not in the Chrome Web Store yet; the steps to install it are on GitHub.',
    features: [
      {
        title: 'Plays on top of everything',
        text: 'Click a favourite and it starts playing in a small window on top of everything. You just stay on the tab you were on.',
        image: shot('quickwatchpip-floating', 800, 600, 'A stream playing in a small floating window on top of a project plan'),
      },
      {
        title: 'Know who is live',
        text: 'Add Twitch and YouTube channels and you see a red badge on the ones that are live. When a stream starts you get a number on the icon, so you do not have to keep a tab open to check.',
        image: shot('quickwatchpip-favourites', 715, 536, 'The popup with favourites as cards; three of them have a red Live badge'),
      },
      {
        title: 'Music and podcasts too',
        text: 'You can also add Spotify playlists, albums, tracks and episodes. They open in a mini player that stays on top.',
        image: shot('quickwatchpip-spotify', 732, 680, 'Spotify favourites in the popup, with the mini player below it'),
      },
    ],
    challenges: [
      {
        problem: 'A video may only float right after a click',
        solution: 'But the popup closes as soon as you leave it, so the video cannot play there. The stream opens in its own tab, starts floating while your click still counts, and then you are back where you were.',
      },
      {
        problem: 'Live status without an account or API key',
        solution: 'Twitch shows a placeholder image for a channel that is offline, and YouTube marks a running stream in its page. That is all it has to check.',
      },
      {
        problem: 'Spotify has no picture to float',
        solution: "So Spotify's own Miniplayer opens instead. If Spotify does not offer it, you get a small player from the extension itself.",
      },
    ],
    privacy: [
      { label: 'Stored', text: 'Your favourites are in your own browser.' },
      { label: 'Synced', text: 'If browser sync is on, your favourites sync through your own browser account.' },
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
