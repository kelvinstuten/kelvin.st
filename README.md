# kelvin.st

![kelvin.st](.github/social-preview-1280x640.png)

The personal website of Kelvin Stuten, DevOps Tech Lead, live at **[kelvin.st](https://kelvin.st)**. One fast, static page: a short intro, and an interactive terminal that shows my skills and answers to commands.

- **The terminal types itself**: on load it runs `skills --all` and lists my skills in six groups. The text is in the HTML from the start; only the typing is a CSS animation.
- **Type your own commands**: click inside and try `help`. There are commands for my projects, hobbies, favourites, tools and how to reach me. Tab completes, ↑/↓ walks the history, `ls` and `cat` browse it like files.
- **Hidden until you ask**: projects, hobbies and favourites only appear through a command, but are in the HTML so search engines can still read them.
- **Light or dark**: follows your system setting. The toggle in the corner overrides it; switching back to your system's choice follows the system again.
- **Fast and private**: statically rendered, the photo is served as AVIF/WebP, no cookies, and strict security headers.
- **Works everywhere**: desktop, tablet and phone, with no sideways scrolling; respects reduced motion.

## Screenshots

<p>
  <img src=".github/readme/screenshot-1-dark.png" width="100%" alt="The homepage in dark mode, with the terminal listing the skill groups">
  <img src=".github/readme/screenshot-2-light.png" width="49%" alt="The homepage in light mode">
  <img src=".github/readme/screenshot-3-terminal.png" width="49%" alt="The terminal after typing help and projects">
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

Install with `--ignore-scripts` so package install scripts never run on your machine. When adding or updating packages, only use releases that are at least 3 days old.

| Command | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (every page is static) |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript type check |
| `npm test` | Unit tests for the terminal commands |

## Changing the content

| What | Where |
|---|---|
| Skills in the terminal | `src/data/skills.ts` |
| Projects, hobbies, favourites (games, cars, websites) and tools | `src/data/about.ts` |
| Terminal commands and the `help` text | `src/components/terminal/commands.ts` |
| Intro text | `src/app/page.tsx` |
| Photo and social links | `src/components/sidebar.tsx` |
| Title, description and structured data for search engines | `src/app/layout.tsx` |

## Code

```
src/
  app/
    layout.tsx        the page frame: sidebar + main panel, metadata and structured data (WebSite, ProfilePage, Person)
    page.tsx          the intro and the terminal
    not-found.tsx     the 404 page ("This page got lost in the pipeline")
    manifest.ts       web app manifest: name, colours and icons for a home screen
    sitemap.ts        sitemap.xml
  components/
    SkillsTerminal.tsx  the terminal: renders output, input, history, the CSS intro animation
    terminal/
      commands.ts       what each command does: plain functions without React
      commands.test.ts  tests for every command, run with Node's built-in test runner
    sidebar.tsx       photo, name and links
    ThemeProvider.tsx light/dark, following the system (next-themes)
    ThemeToggle.tsx   the sun/moon button
  data/
    skills.ts         skill groups (also used for search engines' "knowsAbout")
    about.ts          projects, hobbies, favourites and tools
  styles/
    globals.css       colours, the terminal's typing animation and scrollbar
public/               photo, favicons, robots.txt
next.config.js        security headers and image settings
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

They cover `help`, `skills`, `projects`, `hobbies`, `favorites`, `tools`, `credits`, `ls` and `cat`, Tab completion and unknown commands, and check that the favourite websites and projects link out over https.

## Quality and security

- **CI** ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) runs lint, typecheck, tests, build and `npm audit` on every pull request and push to `main`. Actions are pinned to commit SHAs and the workflow can only read the repository.
- **Dependabot** proposes weekly updates for npm packages and GitHub Actions, only for releases at least 3 days old. Major updates of TypeScript and `@types/node` are done by hand.
- **Security headers**: Content-Security-Policy, Permissions-Policy, Referrer-Policy and frame protection, set in `next.config.js`; HSTS comes from the edge.

## Contact

Questions or feedback? Email [hello@kelvin.st](mailto:hello@kelvin.st) or open an issue.
