// Small building blocks shared by the project and lab pages
import type { ReactNode } from 'react'
import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import type { IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { faArrowLeft, faArrowRight } from '@fortawesome/free-solid-svg-icons'

const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white'

export function BackLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={`inline-flex w-fit items-center gap-2 rounded text-sm text-white/70 transition-colors hover:text-white ${focus}`}>
      <FontAwesomeIcon icon={faArrowLeft} className="text-xs" aria-hidden />
      {children}
    </Link>
  )
}

export function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={`group inline-flex w-fit items-center gap-2 rounded font-semibold ${focus}`}>
      <span className="underline decoration-white/30 underline-offset-4 transition-colors group-hover:decoration-white">{children}</span>
      <FontAwesomeIcon icon={faArrowRight} className="text-xs" aria-hidden />
    </Link>
  )
}

/** Link to another site, shaped like a button */
export function ButtonLink({ href, icon, primary, children }: { href: string; icon: IconDefinition; primary?: boolean; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${focus} ${
        primary ? 'bg-white text-[#012030] hover:bg-white/85' : 'ring-1 ring-white/30 hover:bg-white/10'
      }`}
    >
      <FontAwesomeIcon icon={icon} aria-hidden />
      {children}
    </a>
  )
}

export function PageHeader({ title, children }: { title: string; children: ReactNode }) {
  return (
    <header className="grid gap-3">
      <h2 className="text-balance text-3xl md:text-4xl 2xl:text-5xl">{title}</h2>
      <div className="max-w-2xl text-pretty text-lg text-white/80">{children}</div>
    </header>
  )
}

export function Block({ title, intro, children }: { title: string; intro?: string; children: ReactNode }) {
  return (
    <section className="grid gap-6">
      <div className="grid gap-1">
        <h3 className="text-2xl md:text-3xl">{title}</h3>
        {intro && <p className="max-w-2xl text-pretty text-white/70">{intro}</p>}
      </div>
      {children}
    </section>
  )
}

/** A list with the short name on the left and the explanation on the right, stacked when there is little room */
export function Rows({ items }: { items: { title: string; text: string }[] }) {
  return (
    <dl className="@container border-t border-white/15">
      {items.map(({ title, text }) => (
        <div key={title} className="grid gap-1 border-b border-white/15 py-5 last:border-b-0 last:pb-0 @2xl:grid-cols-[2fr_3fr] @2xl:gap-8">
          <dt className="text-balance text-lg font-semibold leading-snug">{title}</dt>
          <dd className="text-pretty text-white/75">{text}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Name of an app with a dot in the colour of its group */
export function AppChip({ name, color }: { name: string; color: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-md bg-black/40 px-3 py-1.5 text-sm ring-1 ring-white/10">
      <span className="size-2 rounded-full" style={{ backgroundColor: color }} aria-hidden />
      {name}
    </span>
  )
}

/** One line at the bottom of a page: back to the overview on the left, the next page on the right */
export function PageNav({ back, next }: { back: { href: string; name: string }; next: { href: string; name: string } }) {
  return (
    <nav aria-label="More pages" className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/15 pt-6">
      <BackLink href={back.href}>{back.name}</BackLink>
      <Link href={next.href} className={`inline-flex items-center gap-2 rounded text-sm text-white/70 transition-colors hover:text-white ${focus}`}>
        {next.name}
        <FontAwesomeIcon icon={faArrowRight} className="text-xs" aria-hidden />
      </Link>
    </nav>
  )
}
