import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { dailyApps, figuresFrom, homelabGroups, labPages } from '@/data/lab'
import { pageMetadata } from '@/data/pageMetadata'
import { labJsonLd } from '@/data/structuredData'
import PageTransition from '@/components/PageTransition'
import { AppChip, BackLink, Block, ButtonLink, PageHeader, PageNav } from '@/components/ui'

export const metadata = pageMetadata({
  path: '/lab/homelab',
  title: 'Kelvin Stuten | Homelab',
  description: 'The homelab of Kelvin Stuten: Kubernetes at home, and the apps tried out on it, from smart home and photos to local AI.',
  image: labPages.find(({ slug }) => slug === 'homelab')!.socialImage,
})

const next = labPages.find(({ slug }) => slug === 'how-this-site-is-built')!

// The rest: everything that is not already shown under the daily apps
const daily = dailyApps.flatMap(({ apps }) => apps)
const otherGroups = homelabGroups.map((group) => ({ ...group, apps: group.apps.filter((app) => !daily.includes(app)) }))

export default function HomelabPage() {
  return (
    <PageTransition>
      <article className="grid w-full max-w-4xl gap-12">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(labJsonLd('homelab')) }} />
        <div className="grid gap-6">
          <BackLink href="/lab">Lab</BackLink>
          <PageHeader title="My homelab">
            <p>My Kubernetes setup at home, where I try out a lot of apps. Some I use every day, others were just to see how they work.</p>
          </PageHeader>
          <ButtonLink href="https://github.com/kelvinstuten/kubernetes-homelab-examples" icon={faGithub}>
            See the configuration
          </ButtonLink>
        </div>

        <Block title="What I use every day">
          <ul className="grid gap-4 lg:grid-cols-2">
            {dailyApps.map(({ name, color, text, figures }) => (
              <li key={name} className={`grid content-start gap-5 rounded-xl border-l-4 bg-black/25 p-5 ${figures.length > 0 ? 'md:p-6 lg:col-span-2' : ''}`} style={{ borderColor: color }}>
                <div className="grid gap-1">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
                    <h4 className="text-xl font-semibold">{name}</h4>
                    {figures.length > 0 && <p className="text-sm text-white/60">Snapshot, {figuresFrom}</p>}
                  </div>
                  <p className="max-w-2xl text-pretty text-white/75">{text}</p>
                </div>
                {figures.length > 0 && (
                  <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-3">
                    {figures.map(({ figure, text }) => (
                      <li key={text} className="flex items-baseline justify-between gap-3 sm:block">
                        <p className="text-2xl font-semibold tabular-nums md:text-3xl" style={{ color }}>
                          {figure}
                        </p>
                        <p className="text-sm text-white/70">{text}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </Block>

        <Block title="What else I have tried (and many more)">
          <ul className="grid gap-2">
            {otherGroups.map(({ name, what, color, apps }) => (
              <li key={name} className="grid gap-3 rounded-xl bg-black/25 p-4 ring-1 ring-white/10 sm:grid-cols-[13rem_1fr] sm:items-center">
                <div>
                  <h4 className="font-semibold">{name}</h4>
                  <p className="text-sm text-white/60">{what}</p>
                </div>
                <ul className="flex flex-wrap gap-2">
                  {apps.map((app) => (
                    <li key={app}>
                      <AppChip name={app} color={color} />
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </Block>

        <PageNav back={{ href: '/lab', name: 'Lab' }} next={{ href: `/lab/${next.slug}`, name: next.title }} />
      </article>
    </PageTransition>
  )
}
