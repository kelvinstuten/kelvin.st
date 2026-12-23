import { ciSteps, route } from '@/data/lab'
import { labMetadata } from '@/data/pageMetadata'
import LabArticle from '@/components/LabArticle'
import { Block, Rows } from '@/components/ui'

export const metadata = labMetadata(
  'devops',
  'How kelvin.st goes from a git push to live: checks in GitHub Actions, builds on Vercel, Cloudflare in front and updates from Dependabot.',
)

const upkeep = [
  {
    title: 'Updates',
    text: 'Every week Dependabot opens a pull request with new versions. They have to be at least three days old, and then I decide what goes in.',
  },
  {
    title: 'Going back',
    text: 'If I break something, the previous version can go right back. Vercel still has it, so it does not need a new build.',
  },
  {
    title: 'Security',
    text: 'There is no login or database, so there is not much to break into. The contact form runs apart from the site, in a small script at Cloudflare that can only send mail to me. Packages cannot run scripts while they install, and security headers limit what your browser can load.',
  },
  {
    title: 'Few packages',
    text: 'The terminal, the slider and the page transitions only use what React and the browser already have. That saves me some updates too.',
  },
]

export default function DevOpsPage() {
  return (
    <LabArticle
      slug="devops"
      intro="DevOps is my job, so of course my own site has a pipeline too. I push to main and the rest happens by itself."
      source={{ href: 'https://github.com/kelvinstuten/kelvin.st/tree/main/.github', label: 'See the workflow' }}
    >
      <Block title="From push to live" intro="GitHub and Vercel start at the same time.">
        <ol className="grid items-center gap-9 @2xl:grid-cols-3 @2xl:gap-12">
          {route.map((step, i) => (
            <li key={step[0].name} className="relative grid gap-3">
              {step.map(({ name, what, color }) => (
                <div key={name} className="grid gap-1 rounded-xl border-l-4 bg-black/25 p-5" style={{ borderColor: color }}>
                  <h3 className="text-lg font-semibold">{name}</h3>
                  <p className="text-pretty text-sm text-white/75">{what}</p>
                </div>
              ))}
              {i < route.length - 1 && (
                <span className="absolute -bottom-7.5 left-1/2 -translate-x-1/2 rotate-90 text-xl leading-none text-white/50 @2xl:-right-8.5 @2xl:bottom-auto @2xl:left-auto @2xl:top-1/2 @2xl:-translate-y-1/2 @2xl:translate-x-0 @2xl:rotate-0" aria-hidden>
                  →
                </span>
              )}
            </li>
          ))}
        </ol>
        <p className="max-w-2xl text-pretty text-white/75">If the build fails, the old version stays online.</p>
      </Block>

      <Block title="The six checks" intro="They run on every push, usually in under a minute.">
        <div className="overflow-hidden rounded-xl bg-black/40 font-mono text-sm ring-1 ring-white/10">
          <p className="border-b border-white/10 px-4 py-3 text-white/70">
            <span className="text-emerald-400">kelvin@st</span>:<span className="text-sky-400">~</span>$ git push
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
      </Block>

      <Block title="Keeping it running">
        <Rows items={upkeep} />
      </Block>
    </LabArticle>
  )
}
