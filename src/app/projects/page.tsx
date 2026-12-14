import type { Metadata } from 'next'
import Image from 'next/image'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faChrome } from '@fortawesome/free-brands-svg-icons'
import { projects, type Project } from '@/data/projects'
import { projectsJsonLd } from '@/data/structuredData'
import { projectsMetadata } from '@/data/pageMetadata'

export const metadata: Metadata = projectsMetadata

function ProjectCard({ project }: { project: Project }) {
  const big = project.featured
  return (
    <article className="flex flex-col overflow-hidden rounded-xl bg-black/25 ring-1 ring-white/10">
      <Image
        src={project.image}
        alt={`${project.name}, screenshot of the extension`}
        width={1400}
        height={560}
        sizes={big ? '(max-width: 768px) 100vw, 60vw' : '(max-width: 768px) 100vw, 30vw'}
        className="h-auto w-full"
        priority={big}
      />
      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className={big ? 'text-2xl' : 'text-xl'}>{project.name}</h3>
          <p className="text-white/90">{project.tagline}</p>
        </div>
        <p className="text-sm text-white/65">{project.description}</p>
        <div className="mt-auto flex flex-wrap items-center gap-2 pt-1">
          <a
            href={project.storeUrl ?? project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#012030] transition-colors hover:bg-white/85"
          >
            <FontAwesomeIcon icon={project.storeUrl ? faChrome : faGithub} aria-hidden />
            {project.storeUrl ? 'Add to Chrome' : 'Install from GitHub'}
          </a>
          {project.storeUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-white/30 transition-colors hover:bg-white/10"
            >
              <FontAwesomeIcon icon={faGithub} aria-hidden />
              Source
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function ProjectsPage() {
  // The featured project goes first and large; the rest in a grid underneath
  const featured = projects.find((project) => project.featured) ?? projects[0]
  const others = projects.filter((project) => project !== featured)
  return (
    <div className="grid w-full max-w-5xl gap-6">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(projectsJsonLd(projects)) }} />
      <section className="grid gap-2" aria-labelledby="projects-heading">
        <h2 id="projects-heading" className="text-3xl md:text-4xl 2xl:text-5xl">
          Projects
        </h2>
        <p className="text-lg md:text-xl 2xl:text-2xl">Browser tools that run on your device. No account. No server. No tracking.</p>
        <p className="text-white/70">Your prices, tabs and favourites never leave your browser.</p>
      </section>
      <ProjectCard project={featured} />
      <div className="grid gap-6 md:grid-cols-2">
        {others.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  )
}
