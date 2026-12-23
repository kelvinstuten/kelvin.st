'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Icon from './Icon'
import { faTerminal, faLayerGroup, faFlask, type IconDefinition } from '@fortawesome/free-solid-svg-icons'
import { currentPage, pages } from '@/data/navigation'
import { onMenuClick } from './menuScroll'
import { sidebarItem, sidebarLabel } from './sidebarItem'

/** Also used by the menu bar on phones */
export const pageIcons: Record<(typeof pages)[number]['href'], IconDefinition> = { '/': faTerminal, '/projects': faLayerGroup, '/lab': faFlask }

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
                onClick={(event) => onMenuClick(event, href, pathname)}
                aria-current={active}
                className={`${sidebarItem} text-left ${active ? 'bg-black/[0.06] dark:bg-white/10' : ''}`}
              >
                <Icon className="text-[1.65rem]" icon={pageIcons[href]} />
                <span className={sidebarLabel}>{label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
