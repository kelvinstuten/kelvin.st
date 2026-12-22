import { ViewTransition } from 'react'
import type { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { faChrome, faGithub } from '@fortawesome/free-brands-svg-icons'
import { projectsInOrder } from '@/data/projects'
import { projectDetails } from '@/data/projectDetails'
import { projectJsonLd } from '@/data/structuredData'
import { pageMetadata } from '@/data/pageMetadata'
import PageTransition from '@/components/PageTransition'
import { BackLink, Block, ButtonLink, PageNav, Rows } from '@/components/ui'

type Props = { params: Promise<{ slug: string }> }

const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })

export const dynamicParams = false
export const generateStaticParams = () => projectsInOrder.map(({ slug }) => ({ slug }))

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = projectsInOrder.find((p) => p.slug === slug)
  if (!project) return {}
  return pageMetadata({
    path: `/projects/${slug}`,
    title: `Kelvin Stuten | ${project.name}`,
    description: projectDetails[slug].metaDescription ?? project.description,
    image: { url: projectDetails[slug].socialImage, width: 1280, height: 640, alt: project.name },
  })
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const index = projectsInOrder.findIndex((p) => p.slug === slug)
  const project = projectsInOrder[index]
  const details = projectDetails[slug]
  if (!project || !details) notFound()
  const next = projectsInOrder[(index + 1) % projectsInOrder.length]

  return (
    <PageTransition>
      <article className="@container grid w-full gap-12">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd(project)) }} />

        <header className="grid gap-6">
          <BackLink href="/projects">Projects</BackLink>
          <ViewTransition name={`project-${slug}`} share="morph" default="none">
            <Image
              src={project.image}
              alt={`${project.name}, screenshot of the extension`}
              width={1400}
              height={560}
              sizes="(max-width: 768px) 100vw, 60vw"
              className="h-auto w-full rounded-xl"
              priority
            />
          </ViewTransition>
          <div className="grid gap-3">
            <p className="font-semibold" style={{ color: details.accent }}>
              {project.name}
            </p>
            <h2 className="max-w-3xl text-balance text-3xl leading-tight md:text-4xl 2xl:text-5xl">{project.tagline}</h2>
            <p className="max-w-2xl text-pretty text-lg text-white/80">{project.description}</p>
          </div>
          <div className="grid gap-3">
            <div className="flex flex-wrap gap-2">
              {project.storeUrl && (
                <ButtonLink href={project.storeUrl} icon={faChrome} primary>
                  Add to Chrome
                </ButtonLink>
              )}
              <ButtonLink href={project.githubUrl} icon={faGithub} primary={!project.storeUrl}>
                {project.storeUrl ? 'Source' : 'Install from GitHub'}
              </ButtonLink>
            </div>
            <p className="text-sm text-white/60">{details.availability}</p>
          </div>
        </header>

        <section aria-label={`What ${project.name} does`} className="grid gap-12 @3xl:gap-16">
          {details.features.map(({ title, text, image }, i) => (
            <div key={title} className="grid items-center gap-5 @3xl:grid-cols-2 @3xl:gap-12">
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(max-width: 1279px) 90vw, 32vw"
                className={`h-auto w-full rounded-xl ring-1 ring-white/10 ${i % 2 ? '@3xl:order-last' : ''}`}
              />
              <div className="grid gap-2">
                <h3 className="text-balance text-2xl leading-snug">{title}</h3>
                <p className="max-w-prose text-pretty text-white/75">{text}</p>
              </div>
            </div>
          ))}
        </section>

        <Block title="Under the hood" intro="What was tricky to build.">
          <Rows items={details.challenges.map(({ problem, solution }) => ({ title: problem, text: solution }))} />
        </Block>

        <Block title="Your data" intro="No account, no server, no tracking. Nothing is ever sent to me.">
          <dl className="grid gap-6 @2xl:grid-cols-3 @2xl:gap-8">
            {details.privacy.map(({ label, text }) => (
              <div key={label} className="grid content-start gap-1 border-t-2 pt-3" style={{ borderColor: details.accent }}>
                <dt className="font-semibold">{label}</dt>
                <dd className="text-pretty text-sm text-white/75">{text}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block title="What's new">
          <ol className="@container border-t border-white/15">
            {details.updates.map(({ version, date, text }) => (
              <li key={version} className="grid gap-1 border-b border-white/15 py-4 last:border-b-0 last:pb-0 @2xl:grid-cols-[12rem_1fr] @2xl:gap-8">
                <p className="flex items-baseline gap-3">
                  <span className="font-semibold tabular-nums">{version}</span>
                  <time dateTime={date} className="text-sm text-white/60">
                    {dateFormat.format(new Date(date))}
                  </time>
                </p>
                <p className="max-w-prose text-pretty text-white/75">{text}</p>
              </li>
            ))}
          </ol>
        </Block>

        <footer className="grid gap-6">
          <PageNav back={{ href: '/projects', name: 'Projects' }} next={{ href: `/projects/${next.slug}`, name: next.name }} />
          {details.note && <p className="text-xs text-white/60">{details.note}</p>}
        </footer>
      </article>
    </PageTransition>
  )
}
