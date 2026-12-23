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
- **Say hello**: a contact form at [/contact](https://kelvin.st/contact), with spam protection that visitors never notice. A small Cloudflare Worker mails the message to me, see [workers/contact](workers/contact).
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
| Photo and social links | `src/components/sidebar.tsx` |
| Title, description and structured data for search engines | `src/app/layout.tsx` |

## Code

```
src/
  app/
    layout.tsx        the page frame: sidebar + main panel, metadata and structured data (WebSite, Person)
    page.tsx          the intro and the terminal
    projects/page.tsx the projects page: one featured card, the rest in a grid, each with its install button
    projects/[slug]/  a page per project
    lab/              behind the scenes: how this site is built, its DevOps, and the homelab
    contact/          the contact form; the script that sends the mail is in workers/contact
    not-found.tsx     the 404 page ("This page got lost in the pipeline")
    manifest.ts       web app manifest: name, colours and icons for a home screen
    sitemap.ts        sitemap.xml
    favicon.ico       browser-tab icon (16, 32, 48 px); icon.png (192 px) for Google; apple-icon.png for iPhone
    llms.txt/route.ts /llms.txt, a summary of the site for AI assistants (built from the data files)
  components/
    SkillsTerminal.tsx  the terminal: renders output, input, history, the CSS intro animation
    terminal/
      commands.ts       what each command does: plain functions without React
      commands.test.ts  tests for every command, run with Node's built-in test runner
    background/
      patterns.ts       the six moving backgrounds, one function each
      MovingBackground.tsx  picks one per visit and draws it; stands still with reduced motion
    sidebar.tsx       photo, name and links
    SidebarNav.tsx    the Home / Projects menu in the sidebar
    SidebarToggle.tsx    the arrow that folds the sidebar to icons (sidebarScript.ts restores the choice before the first paint)
    sidebarItem.ts       the shared look of the sidebar links, open and folded
    menuScroll.ts        phones: a tap in the menu always ends at the title of the page
    StickyMobileNav.tsx  phones: a small menu bar that slides in once the sidebar menu scrolls away
    CompareSlider.tsx    the 2023 and 2026 slider on the Lab page
    Icon.tsx             draws a Font Awesome icon as plain SVG, without its React package
    JsonLd.tsx           structured data in the page, safely escaped
    PageTransition.tsx   the soft fade between Home and Projects (motion in globals.css)
    ThemeProvider.tsx light/dark, following the system (next-themes)
    ThemeToggle.tsx   the sun/moon button
  data/
    skills.ts         skill groups (also used for search engines' "knowsAbout")
    projectDetails.ts the story on each project's own page: features, problems solved, privacy, updates
    lab.ts            the pages listed on /lab
    projects.ts       projects: the single source for the projects page and the terminal's `projects` command
    projects.test.ts  tests for the projects data and that every menu page exists
    about.ts          hobbies, favourites and tools (the projects section is derived from projects.ts)
    navigation.ts     the pages in the menu
    site.ts           site address, description and the structured-data ids
    structuredData.ts structured data for the homepage (ProfilePage) and /projects (apps, breadcrumb)
    llms.ts           the text of /llms.txt
  styles/
    globals.css       colours, the terminal's typing animation and scrollbar
public/               photo, project images, link-preview image, Android icons, robots.txt, .well-known/security.txt
next.config.js        security headers and image settings
.npmrc                no install scripts, only releases at least 3 days old
.github/
  workflows/ci.yml    lint, typecheck, tests, build and npm audit on every pull request
  dependabot.yml      weekly updates with a 3-day cooldown
  readme/             the screenshots above
```

How it fits together: the content lives in `src/data/`, the terminal logic in `commands.ts`, and `SkillsTerminal.tsx` only draws what a command returns. The first output (`skills --all`) is part of the server-rendered HTML; everything after that runs in the browser, and nothing a visitor types is ever executed: commands are matched against a fixed list.

## Tests

```bash
npm test
```

They cover `help`, `skills`, `projects`, `hobbies`, `favorites`, `tools`, `credits`, `ls` and `cat`, Tab completion, shareable links and unknown commands, and check that the favourite websites and projects link out over https. The projects tests also check that every project has an image, that exactly one is featured, that the terminal and the page list the same projects, and that every menu page exists.

## Quality and security

- **CI** ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) runs lint, typecheck, tests, build and `npm audit` on every pull request and push to `main`. Actions are pinned to commit SHAs and the workflow can only read the repository.
- **Dependabot** proposes weekly updates for npm packages and GitHub Actions, only for releases at least 3 days old. Major updates of TypeScript and `@types/node` are done by hand.
- **Security headers**: Content-Security-Policy, Permissions-Policy, Referrer-Policy and frame protection, set in `next.config.js`; HSTS comes from the edge.

## Contact

Questions or feedback? Email [hello@kelvin.st](mailto:hello@kelvin.st) or open an issue.
