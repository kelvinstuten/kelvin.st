import type { ReactNode } from 'react'
import { faGithub } from '@fortawesome/free-brands-svg-icons'
import { labPage, nextLabPage } from '@/data/lab'
import { labJsonLd } from '@/data/structuredData'
import JsonLd from './JsonLd'
import PageTransition from './PageTransition'
import { BackLink, ButtonLink, PageHeader, PageNav } from './ui'

type Props = { slug: string; intro: ReactNode; source: { href: string; label: string }; children: ReactNode }

/** The frame of every page below /lab: title and link to GitHub at the top, the way to the next page at the bottom */
export default function LabArticle({ slug, intro, source, children }: Props) {
  const next = nextLabPage(slug)
  return (
    <PageTransition>
      <article className="@container grid w-full max-w-4xl gap-12">
        <JsonLd data={labJsonLd(slug)} />
        <div className="grid gap-6">
          <BackLink href="/lab">Lab</BackLink>
          <PageHeader title={labPage(slug).title}>
            <p>{intro}</p>
          </PageHeader>
          <ButtonLink href={source.href} icon={faGithub}>
            {source.label}
          </ButtonLink>
        </div>
        {children}
        <PageNav back={{ href: '/lab', name: 'Lab' }} next={{ href: `/lab/${next.slug}`, name: next.title }} />
      </article>
    </PageTransition>
  )
}
