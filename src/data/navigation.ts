// Site pages, shared by the sidebar menu and the sticky menu bar on phones.
export const pages = [
  { href: '/', label: 'Home' },
  { href: '/projects', label: 'Projects' },
  { href: '/lab', label: 'Lab' },
] as const

/** 'page' on the page itself, 'true' on a page below it (such as /projects/pricewatchy) */
export function currentPage(href: string, pathname: string): 'page' | 'true' | undefined {
  if (pathname === href) return 'page'
  return href !== '/' && pathname.startsWith(`${href}/`) ? 'true' : undefined
}
