import type { MouseEvent } from 'react'

// Phones: a tap in the menu always ends at the title of the page. Next.js itself does not scroll when the new title
// is already somewhere on the screen, and then you would be left halfway the profile.
let destination: string | null = null

export const opensNewTab = (event: MouseEvent) => event.metaKey || event.ctrlKey || event.shiftKey

export const scrollBehavior = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth')

const scrollToTitle = (behavior: ScrollBehavior) => document.querySelector('main h1')?.scrollIntoView({ behavior })

/** For the links in the menu; `pathname` is the page you are on */
export function onMenuClick(event: MouseEvent, href: string, pathname: string) {
  if (opensNewTab(event) || !window.matchMedia('(max-width: 767px)').matches) return
  if (href === pathname) {
    event.preventDefault()
    scrollToTitle(scrollBehavior())
  } else {
    destination = href
  }
}

/** When a new page is shown. Back and forward keep the position the browser remembers. */
export function onPageShown(pathname: string) {
  if (destination === pathname) scrollToTitle('instant')
  destination = null
}
