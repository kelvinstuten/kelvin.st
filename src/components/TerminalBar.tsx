// The window bar on top of a terminal: on the homepage and on the 404 page
export default function TerminalBar({ title }: { title: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2.5" aria-hidden>
      <span className="h-3 w-3 rounded-full bg-rose-400/80" />
      <span className="h-3 w-3 rounded-full bg-amber-300/80" />
      <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
      <span className="ml-2 text-xs text-white/50">{title}</span>
    </div>
  )
}
