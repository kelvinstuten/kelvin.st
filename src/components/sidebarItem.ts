// Looks of one link in the sidebar. `mini:` applies when the sidebar is collapsed to icons, see globals.css.
export const sidebarItem =
  'group relative -mx-3 flex min-h-11 items-center gap-2 rounded-lg px-3 py-1.5 md:min-h-0 transition-colors hover:bg-black/[0.06] dark:hover:bg-white/10 mini:mx-0 mini:size-12 mini:justify-center mini:p-0'

/** The text next to the icon; collapsed it becomes a tooltip */
export const sidebarLabel =
  'whitespace-nowrap transition-opacity delay-100 mini:transition-none mini:pointer-events-none mini:absolute mini:left-full mini:z-50 mini:ml-3 mini:rounded-md mini:bg-white mini:px-2.5 mini:py-1 mini:text-sm mini:text-[#012030] mini:opacity-0 mini:shadow-lg mini:ring-1 mini:ring-black/10 mini:group-hover:opacity-100 mini:group-focus-visible:opacity-100'
