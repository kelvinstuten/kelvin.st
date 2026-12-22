'use client'

import { useSyncExternalStore } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faChevronLeft } from '@fortawesome/free-solid-svg-icons'
import { SIDEBAR_KEY } from './sidebarScript'

const isMini = () => document.documentElement.dataset.sidebar === 'mini'

const subscribe = (onChange: () => void) => {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributeFilter: ['data-sidebar'] })
  return () => observer.disconnect()
}

/** Round button on the edge of the sidebar that collapses it to icons; the choice is remembered. Not on phones. */
export default function SidebarToggle() {
  const mini = useSyncExternalStore(subscribe, isMini, () => false)

  const toggle = () => {
    if (mini) delete document.documentElement.dataset.sidebar
    else document.documentElement.dataset.sidebar = 'mini'
    try {
      if (mini) localStorage.removeItem(SIDEBAR_KEY)
      else localStorage.setItem(SIDEBAR_KEY, 'mini')
    } catch {
      // Storage can be blocked; the button still works, only the choice is not remembered
    }
  }

  const label = mini ? 'Expand sidebar' : 'Collapse sidebar'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-expanded={!mini}
      aria-label={label}
      title={label}
      className="absolute -right-3.5 top-[50dvh] z-20 -translate-y-1/2 hidden size-7 cursor-pointer place-items-center rounded-full bg-white text-xs text-[#012030] shadow-md ring-1 ring-black/15 transition-colors hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-500 md:grid dark:bg-[#0b3347] dark:text-white dark:ring-white/25 dark:hover:bg-[#124560]"
    >
      <FontAwesomeIcon icon={faChevronLeft} className="transition-transform duration-200 mini:rotate-180 motion-reduce:transition-none" aria-hidden />
    </button>
  )
}
