'use client'

import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { pages } from '@/data/navigation'

// Phones only: once the sidebar menu has scrolled out of view, a small menu bar slides in at the top
export default function StickyMobileNav() {
  const pathname = usePathname()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const target = document.getElementById('sidebar-nav')
    if (!target) return
    const observer = new IntersectionObserver(([entry]) => {
      // Only when the sidebar menu is above the screen, not when it is still below
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 top-0 z-40 border-b border-white/10 bg-[#012030]/95 text-white backdrop-blur transition-transform duration-200 motion-reduce:transition-none md:hidden ${
        visible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="flex h-16 items-center justify-between gap-3 pl-5 pr-16">
        <Link href="/" tabIndex={visible ? 0 : -1} className="flex items-center gap-3 font-semibold">
          <Image src="/images/kelvin-stuten-2026.jpg" alt="" width={32} height={32} className="h-8 w-8 rounded-full object-cover" />
          Kelvin Stuten
        </Link>
        <nav aria-label="Pages (compact)" className="flex gap-5">
          {pages.map(({ href, label }) => {
            const active = pathname === href
            return (
              <Link
                key={href}
                href={href}
                tabIndex={visible ? 0 : -1}
                aria-current={active ? 'page' : undefined}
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
