# kelvin.st

![kelvin.st](.github/social-preview-1280x640.png)

The personal website of Kelvin Stuten, DevOps Tech Lead, live at **[kelvin.st](https://kelvin.st)**. A small, static site: a short intro with an interactive terminal that shows my skills and answers to commands, pages about my projects, and a look behind the scenes.

- **The terminal types itself**: on load it runs `skills --all` and lists my skills in six groups. The text is in the HTML from the start; only the typing is a CSS animation.
- **Type your own commands**: click inside and try `help`. There are commands for my projects, hobbies, favourites, tools and how to reach me. Tab completes, ↑/↓ walks the history, `ls` and `cat` browse it like files.
- **Or tap**: on phones, buttons under the terminal run the most useful commands.
- **Share a command**: the address follows what you run, so [kelvin.st/?cmd=hobbies](https://kelvin.st/?cmd=hobbies) opens with that command. Only a fixed list of commands works in a link.
- **Hidden until you ask**: hobbies, favourites and tools only appear through a command, but are in the HTML so search engines can still read them.
- **Projects**: my browser extensions at [/projects](https://kelvin.st/projects), each with its own page: screenshots, how it works under the hood and what happens with your data.
- **Lab**: how this site grew since 2023, the DevOps behind it and the apps I try out in my homelab, at [/lab](https://kelvin.st/lab).
- **Contact**: a form at [/contact](https://kelvin.st/contact), with spam protection that visitors never notice. On wide screens the mail types along next to the form. A small Cloudflare Worker mails the message to me, see [workers/contact](workers/contact).
- **Menu in reach**: Home, Projects and Lab sit in the sidebar under my name; on phones a small menu bar slides in once you scroll past it.
- **Collapsible sidebar**: the arrow on its edge folds the sidebar to icons on tablet and desktop, and the site remembers your choice. Open, it adapts to the height of the window, and so do the text and spacing of every page. On phones the profile fills the first screen.
- **Moving background**: thin lines drift slowly behind every page and bend around the mouse. Every visit gets one of six patterns at random, from height lines to dunes, and keeps it from page to page.
- **Light or dark**: follows your system setting. The button on my photo overrides it; switching back to your system's choice follows the system again.
- **Fast and private**: statically rendered, images are served as AVIF/WebP, no cookies, and security headers.
- **Works everywhere**: desktop, tablet and phone, with no sideways scrolling; respects reduced motion.

## Screenshots

<p>
  <img src=".github/readme/screenshot-1-dark.png" width="100%" alt="The homepage in dark mode, with the terminal listing the skill groups">
  <img src=".github/readme/screenshot-2-light.png" width="49%" alt="The homepage in light mode">
  <img src=".github/readme/screenshot-3-terminal.png" width="49%" alt="The terminal after running help and whoami">
  <img src=".github/readme/screenshot-5-projects.png" width="49%" alt="The projects page with Auto Tab Groups featured">
  <img src=".github/readme/screenshot-6-lab.png" width="49%" alt="The Lab page: this site in 2023 and 2026, the DevOps behind it, and my homelab">
</p>
<p align="center">
  <img src=".github/readme/screenshot-4-mobile.png" width="30%" alt="The homepage on a phone">
</p>

## Run it locally

Requires Node.js 26 (see `.nvmrc`; with nvm or fnm run `nvm use` / `fnm use`).

```bash
git clone git@github.com:kelvinstuten/kelvin.st.git
cd kelvin.st
npm ci --ignore-scripts
npm run dev
```

Then open http://localhost:3000.

`.npmrc` makes npm skip package install scripts and only pick releases that are at least 3 days old (needs npm 11.10 or newer, which comes with Node 26).

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (every page is static) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type check |
| `npm test` | Unit tests: terminal commands, backgrounds, projects data, the menu and the contact form |

## Changing the content

| What | Where |
|---|---|
| Skills in the terminal | `src/data/skills.ts` |
| Projects (page and terminal), with images in `public/images/projects/` | `src/data/projects.ts` |
| Hobbies, favourites (games, cars, websites) and tools | `src/data/about.ts` |
| Menu pages | `src/data/navigation.ts` |
| Terminal commands, their buttons, shareable links and the `help` text | `src/components/terminal/commands.ts` |
| Intro text | `src/app/page.tsx` |
| Limits of the contact form | `src/data/contact.ts` |
| Texts on the page of a project | `src/data/projectDetails.ts` |
| Lab: the pages, daily apps and homelab | `src/data/lab.ts`, texts in `src/app/lab/` |
| Title and description of the site, mail address and social links | `src/data/site.ts` |
| Titles and descriptions of the other pages | `src/data/pageMetadata.ts` |
| Photo | `src/components/sidebar.tsx` |

## Code

```
src/
  app/                the pages, one folder each, plus sitemap, web app manifest, icons and /llms.txt
    layout.tsx        the frame around every page: sidebar, main panel and background
  components/
    sidebar.tsx       photo, name, menu and links; SidebarNav and SidebarToggle (fold to icons) belong to it
    StickyMobileNav.tsx  phones: the menu bar that slides in once the sidebar menu scrolls away
    SkillsTerminal.tsx   the terminal: draws the output, handles typing, history and the intro
    terminal/         what each command does: plain functions without React
    background/       the six moving backgrounds, and the canvas that draws them
    ContactForm.tsx   the contact form
    LabArticle.tsx    the frame of every page below /lab
    ui.tsx            small building blocks: links, buttons, headers and lists
  data/               all content, and what is made from it: metadata, structured data and llms.txt
  styles/globals.css  colours, how the sidebar fits the window, and the animations
workers/contact/      the Cloudflare Worker that mails a message from the form, with its own README
public/               images, icons, robots.txt and .well-known/security.txt
next.config.js        security headers and image settings
.github/              CI, Dependabot and the screenshots above
```

How it fits together: the content lives in `src/data/`, the terminal logic in `commands.ts`, and `SkillsTerminal.tsx` only draws what a command returns. The first output (`skills --all`) is part of the server-rendered HTML; everything after that runs in the browser, and nothing a visitor types is ever executed: commands are matched against a fixed list.

## Tests

```bash
npm test
```

They cover every terminal command, Tab completion and shareable links, the Worker behind the contact form (including bots, wrong addresses and failing mail), the backgrounds, the structured data and llms.txt. They also check that every project and Lab page has its images, and that every link in the menu leads to a page.

## Quality and security

- **CI** ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) runs lint, typecheck, tests, build and `npm audit` on every pull request and push to `main`. Actions are pinned to commit SHAs and the workflow can only read the repository.
- **Dependabot** proposes weekly updates for npm packages and GitHub Actions, only for releases at least 3 days old. Major updates of TypeScript and `@types/node` are done by hand.
- **Security headers**: Content-Security-Policy, Permissions-Policy, Referrer-Policy and frame protection, set in `next.config.js`; HSTS comes from the edge.

## Contact

Questions or feedback? Email [hello@kelvin.st](mailto:hello@kelvin.st) or open an issue.
