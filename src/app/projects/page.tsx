import type { Metadata } from 'next'
import Image from 'next/image'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faGithub, faChrome } from '@fortawesome/free-brands-svg-icons'
import { projects, type Project } from '@/data/projects'
import { projectsJsonLd } from '@/data/structuredData'

export const metadata: Metadata = {
  title: 'Projects | Kelvin Stuten',
  description: 'Browser extensions by Kelvin Stuten: PriceWatchy, AutoTabGroups and QuickWatchPiP. Everything runs in your own browser.',
  alternates: { canonical: '/projects' },
}

function ProjectCard({ project }: { project: Project }) {
  const big = project.featured
  return (
    <article className="overflow-hidden rounded-xl bg-black/25 ring-1 ring-white/10">
      <Image
        src={project.image}
        alt={`${project.name}, screenshot of the extension`}
        width={1400}
        height={560}
        sizes={big ? '(max-width: 768px) 100vw, 60vw' : '(max-width: 768px) 100vw, 30vw'}
        className="h-auto w-full"
        priority={big}
      />
      <div className="grid gap-3 p-5">
        <div>
          <h3 className={big ? 'text-2xl' : 'text-xl'}>{project.name}</h3>
          <p className="text-white/80">{project.tagline}</p>
        </div>
        {big && <p className="text-sm text-white/65">{project.description}</p>}
        <ul className="flex flex-wrap gap-2 text-xs">
          {project.tags.map((tag) => (
            <li key={tag} className="rounded-full bg-white/10 px-3 py-1 text-white/80">
              {tag}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2 pt-1">
          {project.storeUrl && (
            <a
              href={project.storeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#012030] transition-colors hover:bg-white/85"
            >
              <FontAwesomeIcon icon={faChrome} aria-hidden />
              Chrome Web Store
            </a>
          )}
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold ring-1 ring-white/30 transition-colors hover:bg-white/10"
          >
            <FontAwesomeIcon icon={faGithub} aria-hidden />
            GitHub
          </a>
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
        <p className="text-lg md:text-xl 2xl:text-2xl text-white/80">
          Browser extensions I build in my spare time. Everything runs in your own browser: no server, no account.
        </p>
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
