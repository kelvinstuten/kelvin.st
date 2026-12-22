import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { homelabGroups, labPages } from '@/data/lab'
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

export default function HomelabPage() {
  return (
    <PageTransition>
      <article className="grid w-full max-w-4xl gap-16">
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

        <Block title="What I have tried">
          <ul className="grid gap-2">
            {homelabGroups.map(({ name, what, color, apps }) => (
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
