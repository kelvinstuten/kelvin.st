import type { IconDefinition } from '@fortawesome/free-solid-svg-icons'

/**
 * Draws one Font Awesome icon as a plain SVG, in the size and colour of the text around it (see .icon in globals.css).
 * Replaces Font Awesome's own React package, which sends 30 KB of script to do the same. Always decorative:
 * the link or button around it carries the name.
 */
export default function Icon({ icon, className = '' }: { icon: IconDefinition; className?: string }) {
  const [width, height, , , path] = icon.icon
  return (
    <svg className={`icon ${className}`} viewBox={`0 0 ${width} ${height}`} aria-hidden>
      {[path].flat().map((d) => (
        <path key={d} fill="currentColor" d={d} />
      ))}
    </svg>
  )
}
