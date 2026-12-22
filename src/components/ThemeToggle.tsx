'use client'

import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'
import Icon from './Icon'
import { faSun, faMoon } from '@fortawesome/free-solid-svg-icons'

const noopSubscribe = () => () => {}

/** Sun/moon button. The place, size, colours and display (grid or hidden) come from where it is used. */
export default function ThemeToggle({ className }: { className: string }) {
  const { resolvedTheme, systemTheme, setTheme } = useTheme()
  // true on the client, false during SSR: the theme is only known in the browser
  const mounted = useSyncExternalStore(noopSubscribe, () => true, () => false)

  // Before hydration the theme is unknown: render the empty button shell so it doesn't pop in later
  const isDark = mounted && resolvedTheme === 'dark'
  const showSun = mounted && !isDark
  const showMoon = mounted && isDark
  const next = isDark ? 'light' : 'dark'

  // Picking the same theme as the OS clears the override, so the site keeps following the system
  const toggle = () => setTheme(next === systemTheme ? 'system' : next)

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={!mounted}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className={`cursor-pointer place-items-center overflow-hidden transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${className}`}
    >
      <Icon
        icon={faSun}
        className={`col-start-1 row-start-1 transition-all duration-300 ease-out motion-reduce:transition-none
          ${showSun ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'}`}
      />
      <Icon
        icon={faMoon}
        className={`col-start-1 row-start-1 transition-all duration-300 ease-out motion-reduce:transition-none
          ${showMoon ? 'rotate-0 scale-100 opacity-100' : 'rotate-90 scale-50 opacity-0'}`}
      />
    </button>
  )
}
