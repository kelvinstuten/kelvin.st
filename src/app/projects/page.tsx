import { ViewTransition } from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import Image from 'next/image'
import { faGithub, faChrome } from '@fortawesome/free-brands-svg-icons'
import { projects, projectsInOrder, type Project } from '@/data/projects'
import { projectsJsonLd } from '@/data/structuredData'
import { projectsMetadata, PROJECTS_TAGLINE } from '@/data/pageMetadata'
import JsonLd from '@/components/JsonLd'
import PageTransition from '@/components/PageTransition'
import { ArrowLink, ButtonLink } from '@/components/ui'

export const metadata: Metadata = projectsMetadata

function ProjectCard({ project }: { project: Project }) {
  const big = project.featured
  const page = `/projects/${project.slug}`
  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-black/25 ring-1 ring-white/10">
      <Link href={page} tabIndex={-1} aria-hidden className="block overflow-hidden">
        <ViewTransition name={`project-${project.slug}`} share="morph" default="none">
          <Image
            src={project.image}
            alt=""
            width={1400}
            height={560}
            sizes={big ? '(max-width: 768px) 100vw, 60vw' : '(max-width: 768px) 100vw, 30vw'}
            className="h-auto w-full"
            loading={big ? 'eager' : 'lazy'}
          />
        </ViewTransition>
      </Link>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h2 className={big ? 'text-2xl' : 'text-xl'}>
            <Link href={page} className="decoration-white/40 underline-offset-4 hover:underline">
              {project.name}
            </Link>
          </h2>
          <p className="text-white/90">{project.tagline}</p>
        </div>
        <p className="text-sm text-white/65">{project.description}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
          <ButtonLink href={project.storeUrl ?? project.githubUrl} icon={project.storeUrl ? faChrome : faGithub} primary>
            {project.storeUrl ? 'Add to Chrome' : 'Install from GitHub'}
          </ButtonLink>
          <span className="text-sm">
            <ArrowLink href={page}>
              How it works<span className="sr-only">: {project.name}</span>
            </ArrowLink>
          </span>
        </div>
      </div>
    </article>
  )
}

export default function ProjectsPage() {
  // The featured project goes first and large; the rest in a grid underneath
  const [featured, ...others] = projectsInOrder
  return (
    <PageTransition>
      <div className="grid w-full max-w-5xl gap-6">
        <JsonLd data={projectsJsonLd(projects)} />
        <section className="grid gap-2" aria-labelledby="projects-heading">
          <h1 id="projects-heading" className="text-3xl md:text-4xl 2xl:text-5xl">
            Projects
          </h1>
          <p className="text-pretty text-lg md:text-xl 2xl:text-2xl">Browser extensions I built because they are handy in my own day-to-day work.</p>
          <p className="text-white/70">{PROJECTS_TAGLINE}</p>
        </section>
        <ProjectCard project={featured} />
        <div className="grid gap-6 md:grid-cols-2">
          {others.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </PageTransition>
  )
}
