import Link from 'next/link'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { labPages, nextLabPage, thenAndNow } from '@/data/lab'
import { pageMetadata } from '@/data/pageMetadata'
import { labJsonLd } from '@/data/structuredData'
import CompareSlider from '@/components/CompareSlider'
import JsonLd from '@/components/JsonLd'
import PageTransition from '@/components/PageTransition'
import { BackLink, Block, ButtonLink, PageHeader, PageNav, Rows } from '@/components/ui'

const page = labPages.find(({ slug }) => slug === 'how-this-site-is-built')!

export const metadata = pageMetadata({
  path: '/lab/how-this-site-is-built',
  title: `${page.title} | Kelvin Stuten`,
  description: 'How Kelvin Stuten built kelvin.st: by hand since 2023, later with AI. About speed, SEO, structured data and accessibility.',
  image: page.socialImage,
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
    text: 'My first version. I did the design, the CSS and the two columns by hand, and there was a sitemap from day one.',
  },
  {
    when: 'April 2024',
    commit: '7615fb9',
    message: 'Create dependabot.yml',
    text: 'Ever since, I get a pull request when a package has an update.',
  },
  {
    when: 'May 2026',
    commit: 'a65918d',
    message: 'Add dark/light mode support with next-themes integration',
    text: 'A dark and a light theme. The site follows your device, unless you pick one yourself.',
  },
  {
    when: 'November 2026',
    commit: '2c9c628',
    message: 'feat: interactive skills terminal, SEO headings and full-height layout',
    text: 'My skills used to be one long list. Claude and I turned them into a terminal you can type in.',
  },
  {
    when: 'December 2026',
    commit: '4766137',
    message: 'feat: add projects page with project cards and sidebar navigation',
    text: 'My browser extensions got their own page.',
  },
]

const seo = [
  {
    title: 'Speed',
    text: 'All pages are ready before you visit, so there is no waiting for a server. The homepage is about 15 KB of HTML, and you get my photo in the size your screen needs.',
  },
  {
    title: 'Structured data',
    text: 'Every page has some extra data for Google (schema.org, in JSON-LD) that says what it is about.',
  },
  {
    title: 'The basics',
    text: 'Every page has its own title, description, link preview and canonical address, and new pages end up in the sitemap.',
  },
  {
    title: 'AI search',
    text: 'A lot of people ask ChatGPT or Claude these days instead of Google. For them there is an llms.txt, a summary of my site in plain text.',
  },
  {
    title: 'Accessibility',
    text: 'Everything works with just your keyboard. If you turned off animations on your device, they are off here too.',
  },
]

const next = nextLabPage('how-this-site-is-built')

export default function ThisSitePage() {
  return (
    <PageTransition>
      <article className="grid w-full max-w-4xl gap-12">
        <JsonLd data={labJsonLd('how-this-site-is-built')} />
        <div className="grid gap-6">
          <BackLink href="/lab">Lab</BackLink>
          <PageHeader title={page.title}>
            <p>
              I started this site in 2023 to learn Next.js, React, TypeScript and Tailwind CSS, and most of all to have a business card that is easy to find on Google. That first version was built completely by hand.
              Now I have a creative AI buddy to build it with: Claude.
            </p>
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
                <h3 className="font-semibold">{when}</h3>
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
            Claude and I discuss ideas and build them together, and I decide what goes live.
          </p>
        </Block>

        <Block title="SEO, speed and accessibility" intro="Being easy to find is why I started this site.">
          <Rows items={seo} />
        </Block>

        <Block title="From push to live">
          <p className="max-w-2xl text-pretty text-white/75">
            Every push goes through{' '}
            <Link href="/lab/devops" className="rounded font-semibold text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              six checks
            </Link>
            , and Vercel and Cloudflare do the rest.
          </p>
        </Block>

        <PageNav back={{ href: '/lab', name: 'Lab' }} next={{ href: `/lab/${next.slug}`, name: next.title }} />
      </article>
    </PageTransition>
  )
}
