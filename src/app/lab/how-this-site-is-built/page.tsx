import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { ciSteps, thenAndNow, labPages } from '@/data/lab'
import { pageMetadata } from '@/data/pageMetadata'
import { labJsonLd } from '@/data/structuredData'
import CompareSlider from '@/components/CompareSlider'
import PageTransition from '@/components/PageTransition'
import { BackLink, Block, ButtonLink, PageHeader, PageNav, Rows } from '@/components/ui'

export const metadata = pageMetadata({
  path: '/lab/how-this-site-is-built',
  title: 'Kelvin Stuten | Then and now',
  description: 'How Kelvin Stuten built kelvin.st: by hand since 2023, later with AI. About speed, SEO, structured data and the checks before every release.',
  image: labPages.find(({ slug }) => slug === 'how-this-site-is-built')!.socialImage,
})

// Everything below comes from the git history of this site
const REPO = 'https://github.com/kelvinstuten/kelvin.st'

const changes = [
  { what: 'My job', then: 'DevOps Engineer', now: 'DevOps Tech Lead' },
  { what: 'Built', then: 'By hand', now: 'With Claude as a buddy' },
  { what: 'On the site', then: 'One page about me', now: 'My projects and homelab too' },
  { what: 'When I work on it', then: 'In the evening', now: 'Still in the evening' },
]

const history = [
  {
    when: 'August 2023',
    commit: '6efdeb9',
    message: 'initial website added',
    text: 'The first version. The design, the CSS and the two columns are done by hand. I wanted to rank well on Google, so it had a sitemap from day one.',
  },
  {
    when: 'April 2024',
    commit: '7615fb9',
    message: 'Create dependabot.yml',
    text: 'Since then I get a pull request when a package has an update, and I decide whether it goes in.',
  },
  {
    when: 'May 2026',
    commit: 'a65918d',
    message: 'Add dark/light mode support with next-themes integration',
    text: 'A dark and a light theme. The site follows your device, unless you choose one yourself.',
  },
  {
    when: 'November 2026',
    commit: '2c9c628',
    message: 'feat: interactive skills terminal, SEO headings and full-height layout',
    text: 'My skills used to be one long list. Together with Claude I turned them into a terminal you can type in.',
  },
  {
    when: 'December 2026',
    commit: '4766137',
    message: 'feat: add projects page with project cards and sidebar navigation',
    text: 'The browser extensions I make got their own place on the site.',
  },
]

const seo = [
  {
    title: 'Speed',
    text: 'Every page is a static file, so nobody waits for a server to build it. The homepage is about 15 KB of HTML, and my photo is sent in the size your screen needs.',
  },
  {
    title: 'Structured data',
    text: 'Each page tells Google in schema.org data (JSON-LD) what it is about: me and my job, my projects, and where the page sits in the site.',
  },
  {
    title: 'The basics',
    text: 'Every page has its own title, description, link preview and canonical address. New pages end up in the sitemap.',
  },
  {
    title: 'AI search',
    text: 'More and more people ask ChatGPT or Claude instead of Google. For them there is an llms.txt, a plain summary of the whole site.',
  },
]

const choices = [
  {
    title: 'Security',
    text: 'There is no login, database or form, so there is not much to attack. Security headers limit what the browser is allowed to load.',
  },
  {
    title: 'Few packages',
    text: 'The terminal and the page transitions are built with what React and the browser already have. New versions of packages have to be at least three days old before I install them.',
  },
  {
    title: 'Accessibility',
    text: 'You can use everything with just a keyboard. If you turned off animations on your device, they are off here too.',
  },
]

const next = labPages.find(({ slug }) => slug === 'homelab')!

export default function ThisSitePage() {
  return (
    <PageTransition>
      <article className="grid w-full max-w-4xl gap-12">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(labJsonLd('how-this-site-is-built')) }} />
        <div className="grid gap-6">
          <BackLink href="/lab">Lab</BackLink>
          <PageHeader title="Then and now">
            <p>I got my homepage from August 2023 running again and put it next to the one from today. In between are three years of evenings, first by hand and later with some help from Claude.</p>
          </PageHeader>
          <ButtonLink href={REPO} icon={faGithub}>
            Read the code
          </ButtonLink>
        </div>

        <CompareSlider before={thenAndNow[0]} after={thenAndNow[1]} />

        <table className="w-full table-fixed text-left text-sm sm:text-base">
          <thead>
            <tr>
              <td className="w-[27%]" />
              <th scope="col" className="pb-3 pr-4 font-semibold text-white/70">{thenAndNow[0].year}</th>
              <th scope="col" className="pb-3 font-semibold text-emerald-300">{thenAndNow[1].year}</th>
            </tr>
          </thead>
          <tbody>
            {changes.map(({ what, then, now }) => (
              <tr key={what} className="border-t border-white/15 align-top">
                <th scope="row" className="py-3.5 pr-4 font-normal text-white/70">{what}</th>
                <td className="py-3.5 pr-4">{then}</td>
                <td className="py-3.5">{now}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <Block title="First by hand, then with a buddy" intro="Five commits from the git history.">
          <ol className="ml-1.5 border-l border-white/20">
            {history.map(({ when, commit, message, text }) => (
              <li key={commit} className="relative grid gap-2 pb-9 pl-7 last:pb-0">
                <span className="absolute -left-1.5 top-1.5 size-3 rounded-full bg-emerald-400" aria-hidden />
                <h4 className="font-semibold">{when}</h4>
                <a
                  href={`${REPO}/commit/${commit}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-fit max-w-full rounded-md bg-black/40 px-3 py-1.5 font-mono text-sm ring-1 ring-white/10 transition-colors hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span className="text-amber-300">{commit}</span> {message}
                </a>
                <p className="max-w-2xl text-pretty text-white/75">{text}</p>
              </li>
            ))}
          </ol>
          <p className="max-w-2xl text-pretty text-lg">
            Claude is my buddy for this site now. We discuss ideas and build them together, and I decide what goes live.
          </p>
        </Block>

        <Block title="SEO and speed" intro="Being easy to find is why I started this site.">
          <Rows items={seo} />
        </Block>

        <Block title="From push to live" intro="These six checks run on every push.">
          <div className="overflow-hidden rounded-xl bg-black/40 font-mono text-sm ring-1 ring-white/10">
            <p className="border-b border-white/10 px-4 py-3 text-white/70">
              <span className="text-emerald-400">kelvin@st</span>:<span className="text-sky-400">~</span>$ git push origin main
            </p>
            <ol className="grid gap-3 p-4 sm:gap-2">
              {ciSteps.map(({ name, what }) => (
                <li key={name} className="grid grid-cols-[1.5rem_1fr] sm:grid-cols-[1.5rem_7rem_1fr]">
                  <span className="text-emerald-400" aria-hidden>
                    ✓
                  </span>
                  <span className="font-semibold">{name}</span>
                  <span className="col-start-2 text-white/65 sm:col-start-3">{what}</span>
                </li>
              ))}
            </ol>
          </div>
          <p className="max-w-2xl text-pretty text-white/75">
            Vercel builds the site at the same time and puts it live, behind Cloudflare. If the build fails, the old version stays online.
          </p>
        </Block>

        <Block title="Other choices">
          <Rows items={choices} />
        </Block>

        <PageNav back={{ href: '/lab', name: 'Lab' }} next={{ href: `/lab/${next.slug}`, name: next.title }} />
      </article>
    </PageTransition>
  )
}
