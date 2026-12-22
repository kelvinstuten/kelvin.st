'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faTerminal, faLayerGroup, faFlask } from '@fortawesome/free-solid-svg-icons'
import { currentPage, pages } from '@/data/navigation'
import { sidebarItem, sidebarLabel } from './sidebarItem'

const icons = { '/': faTerminal, '/projects': faLayerGroup, '/lab': faFlask } as const

// Page menu under the name, styled like the sidebar's social lists; the current page gets a soft highlight.
// StickyMobileNav watches this element (#sidebar-nav) to know when it has scrolled out of view.
export default function SidebarNav() {
  const pathname = usePathname()
  return (
    <nav id="sidebar-nav" aria-label="Pages" className="mt-10 mini:mt-6">
      <ul className="grid place-content-center gap-1.5">
        {pages.map(({ href, label }) => {
          const active = currentPage(href, pathname)
          return (
            <li key={href} className="font-bold">
              <Link
                href={href}
                aria-current={active}
                className={`${sidebarItem} text-left ${active ? 'bg-black/[0.06] dark:bg-white/10' : ''}`}
              >
                <FontAwesomeIcon className="text-[1.65rem]" fixedWidth icon={icons[href as keyof typeof icons]} />
                <span className={sidebarLabel}>{label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
