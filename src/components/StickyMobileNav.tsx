'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { currentPage, pages } from '@/data/navigation'

// Phones only: once the sidebar menu has scrolled out of view, a small menu bar slides in at the top.
// On a page below a menu page (a project, an article) the sidebar is left out, see globals.css, and the bar is always there.
export default function StickyMobileNav() {
  const pathname = usePathname()
  const [scrolledPast, setScrolledPast] = useState(false)
  const subpage = pages.some(({ href }) => currentPage(href, pathname) === 'true')
  const visible = subpage || scrolledPast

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

  return (
    <div
      aria-hidden={!visible}
      data-subpage={subpage || undefined}
      className={`fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#012030]/95 text-white backdrop-blur transition-transform duration-200 motion-reduce:transition-none md:hidden ${
        visible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="flex h-16 items-center justify-between gap-3 pl-4 pr-16">
        <Link href="/" tabIndex={visible ? 0 : -1} className="flex items-center gap-3 font-semibold">
          <Image src="/images/kelvin-stuten-2026.jpg" alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
          {/* The name gives way to the menu on narrow phones */}
          <span className="sr-only min-[480px]:not-sr-only">Kelvin Stuten</span>
        </Link>
        <nav aria-label="Pages (compact)" className="flex gap-3 text-sm min-[400px]:gap-5 min-[400px]:text-base">
          {pages.map(({ href, label }) => {
            const active = currentPage(href, pathname)
            return (
              <Link
                key={href}
                href={href}
                tabIndex={visible ? 0 : -1}
                aria-current={active}
                className={active ? 'font-semibold underline decoration-2 underline-offset-8' : 'opacity-70'}
              >
                {label}
              </Link>
            )
          })}
        </nav>
      </div>
    </div>
  )
}
