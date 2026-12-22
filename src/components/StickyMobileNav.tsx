'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useLayoutEffect, useState, type MouseEvent } from 'react'
import Icon from './Icon'
import { currentPage, pages } from '@/data/navigation'
import { onMenuClick, onPageShown, opensNewTab, scrollBehavior } from './menuScroll'
import { pageIcons } from './SidebarNav'

// Phones only: once the sidebar menu has scrolled out of view, a small menu bar slides in at the top.
// On every other page (a project, an article, the 404) the sidebar is left out, see globals.css, and the bar is always there.
export default function StickyMobileNav() {
  const pathname = usePathname()
  const [scrolledPast, setScrolledPast] = useState(false)
  const subpage = !pages.some(({ href }) => href === pathname)
  const visible = subpage || scrolledPast

  useLayoutEffect(() => onPageShown(pathname), [pathname])

  useEffect(() => {
    const target = document.getElementById('sidebar-nav')
    if (!target) return
    const observer = new IntersectionObserver(([entry]) => {
      // Only when the sidebar menu is above the screen, not when it is still below
      setScrolledPast(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    observer.observe(target)
    return () => observer.disconnect()
    // Start again when the sidebar returns after a subpage: hidden and scrolled past look the same to the observer
  }, [subpage])

  // The photo leads to the profile: at the top of this page, or of Home from a subpage, which has no profile
  const toTop = (event: MouseEvent<HTMLAnchorElement>) => {
    if (opensNewTab(event)) return
    event.currentTarget.blur()
    if (!subpage) event.preventDefault()
    window.scrollTo({ top: 0, behavior: subpage ? 'instant' : scrollBehavior() })
  }

  return (
    <nav
      aria-label="Pages (compact)"
      inert={!visible}
      data-subpage={subpage || undefined}
      className={`fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#012030]/95 text-white backdrop-blur transition-transform duration-200 motion-reduce:transition-none md:hidden ${
        visible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="flex h-16 items-center gap-2 px-3 min-[360px]:gap-3 min-[360px]:px-4">
        <Link
          href="/"
          // Next would scroll to the page's title; toTop already put us at the very top
          scroll={false}
          onClick={toTop}
          aria-label="Kelvin Stuten, to my profile at the top"
          className="-m-1.5 shrink-0 rounded-full p-1.5"
        >
          <Image src="/images/kelvin-stuten-2026.jpg" alt="" width={32} height={32} className="size-8 rounded-full object-cover" />
        </Link>
        <div className="grid flex-1 grid-cols-[auto_auto_auto] gap-1 text-[0.9375rem] font-semibold">
          {pages.map(({ href, label }) => {
            const active = currentPage(href, pathname)
            return (
              <Link
                key={href}
                href={href}
                onClick={(event) => onMenuClick(event, href, pathname)}
                aria-current={active}
                className={`flex h-11 items-center justify-center gap-1.5 rounded-lg px-2 transition-colors ${active ? 'bg-white/15' : 'text-white/75 hover:bg-white/10'}`}
              >
                <Icon icon={pageIcons[href as keyof typeof pageIcons]} />
                {label}
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
