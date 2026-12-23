// The window bar and the prompt of every terminal: homepage, 404 page and contact form
export default function TerminalBar({ title = 'visitor@kelvin.st: ~' }: { title?: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2.5" aria-hidden>
      <span className="h-3 w-3 rounded-full bg-rose-400/80" />
      <span className="h-3 w-3 rounded-full bg-amber-300/80" />
      <span className="h-3 w-3 rounded-full bg-emerald-400/80" />
      <span className="ml-2 text-xs text-white/50">{title}</span>
    </div>
  )
}

export function Prompt() {
  return (
    <span className="select-none whitespace-pre">
      <span className="text-emerald-400">visitor@kelvin.st</span>
      <span className="text-white/50">:</span>
      <span className="text-sky-400">~</span>
      <span className="text-white/50">$ </span>
    </span>
  )
}
