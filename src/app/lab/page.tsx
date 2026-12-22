import type { ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowRight } from '@fortawesome/free-solid-svg-icons'
import { ciSteps, homelabGroups, labPages, thenAndNow } from '@/data/lab'
import { pageMetadata } from '@/data/pageMetadata'
import { labJsonLd } from '@/data/structuredData'
import PageTransition from '@/components/PageTransition'
import { AppChip, PageHeader } from '@/components/ui'

export const metadata = pageMetadata({
  path: '/lab',
  title: 'Kelvin Stuten | Lab',
  description: 'Kelvin Stuten on how things work behind the scenes: how this site is built, the DevOps behind it, and a homelab on Kubernetes.',
  image: labPages[0].socialImage,
})

// Decorative picture per page, made from the same data as the page itself
const pictures: Record<string, ReactNode> = {
  'how-this-site-is-built': (
    // One screen, cut in two: 2023 on the left, today on the right of a slanted white line
    <div className="relative aspect-16/10 h-full w-full overflow-hidden">
      {thenAndNow.map(({ year, src }, i) => (
        <div key={year} className={`absolute inset-0 ${i === 1 ? '[clip-path:polygon(58%_0,100%_0,100%_100%,42%_100%)]' : ''}`}>
          <Image src={src} alt="" fill sizes="(max-width: 768px) 100vw, 620px" className="object-cover object-top" priority />
          <span className={`absolute bottom-3 rounded-full bg-black px-3 py-0.5 text-sm font-semibold ${i === 0 ? 'left-3' : 'right-3'}`}>{year}</span>
        </div>
      ))}
      <div className="absolute inset-0 bg-white [clip-path:polygon(57.7%_0,58.3%_0,42.3%_100%,41.7%_100%)]" />
    </div>
  ),
  devops: (
    <div className="grid h-full w-full grid-cols-1 content-center gap-4 p-6 font-mono text-sm @2xl:px-8">
      <p>
        <span className="text-emerald-400">kelvin@st</span>:<span className="text-sky-400">~</span>$ git push
      </p>
      <ul className="grid grid-cols-1 gap-1.5">
        {ciSteps.map(({ name, what }) => (
          <li key={name} className="flex gap-3">
            <span className="text-emerald-400">✓</span>
            <span className="w-20 shrink-0 font-semibold">{name}</span>
            <span className="hidden truncate text-white/55 @md:block">{what}</span>
          </li>
        ))}
      </ul>
      <p className="text-amber-300">→ kelvin.st is live</p>
    </div>
  ),
  homelab: (
    <ul className="flex flex-wrap justify-center gap-2">
      {homelabGroups.flatMap(({ color, apps }) =>
        apps.slice(0, 3).map((app) => (
          <li key={app}>
            <AppChip name={app} color={color} />
          </li>
        )),
      )}
    </ul>
  ),
}

const backdrops: Record<string, string> = {
  devops: 'bg-black/50',
  homelab: 'bg-linear-to-br from-violet-500/30 to-amber-500/20 p-6',
}

export default function LabPage() {
  return (
    <PageTransition>
      <div className="@container grid w-full max-w-5xl gap-8">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(labJsonLd()) }} />
        <PageHeader title="Lab">
          <p>How I build and run this site, and what I try out at home.</p>
        </PageHeader>
        <ul className="grid grid-cols-1 gap-6">
          {labPages.map(({ slug, title, summary }) => (
            <li key={slug}>
              <Link
                href={`/lab/${slug}`}
                className="group grid grid-cols-1 overflow-hidden rounded-xl bg-black/25 ring-1 ring-white/10 transition-shadow hover:ring-white/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white @2xl:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]"
              >
                <div className={`grid grid-cols-1 place-items-center @2xl:min-h-72 ${backdrops[slug] ?? ''}`} aria-hidden>
                  {pictures[slug]}
                </div>
                <div className="grid content-center gap-3 p-6 @2xl:p-8">
                  <h3 className="text-balance text-2xl md:text-3xl">{title}</h3>
                  <p className="text-pretty text-white/75">{summary}</p>
                  <p className="flex items-center gap-2 font-semibold" aria-hidden>
                    <span className="underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-white">Read more</span>
                    <FontAwesomeIcon icon={faArrowRight} className="text-xs transition-transform group-hover:translate-x-1 motion-reduce:transition-none" />
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PageTransition>
  )
}
