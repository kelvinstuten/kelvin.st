import type { Metadata } from 'next'
import Link from 'next/link'
import Icon from '@/components/Icon'
import MissingPath from '@/components/MissingPath'
import TerminalBar from '@/components/TerminalBar'
import { faRotateLeft } from '@fortawesome/free-solid-svg-icons'

export const metadata: Metadata = {
  title: 'Page not found | Kelvin Stuten',
  robots: { index: false },
}

export default function NotFound() {
  return (
    <div className="mx-auto grid max-w-2xl gap-6">
      <div className="grid gap-2">
        <p className="text-sm font-semibold uppercase tracking-widest text-white/60">Error 404</p>
        <h1 className="text-3xl md:text-4xl 2xl:text-5xl">This page got lost in the pipeline</h1>
        <p className="text-lg md:text-xl 2xl:text-2xl text-white/80">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
      </div>

      <div aria-hidden className="overflow-hidden rounded-xl bg-black/30 font-mono ring-1 ring-white/10">
        <TerminalBar title="visitor@kelvin.st: ~" />
        <pre className="whitespace-pre-wrap break-words p-4 text-xs leading-relaxed text-white/80 md:text-sm">
          <span className="text-emerald-400">visitor@kelvin.st</span>:<span className="text-sky-400">~</span>$ kubectl get page <MissingPath />
          {'\n'}
          <span className="text-rose-400">Error from server (NotFound)</span>: pages &quot;<MissingPath />&quot; not found
          {'\n'}
          <span className="text-emerald-400">visitor@kelvin.st</span>:<span className="text-sky-400">~</span>$ <span className="animate-pulse">▍</span>
        </pre>
      </div>

      <Link
        href="/"
        className="inline-flex w-fit items-center gap-2 justify-self-center rounded-full bg-white px-5 py-2.5 font-semibold text-[#012030] transition-colors
          hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <Icon icon={faRotateLeft} className="text-sm" />
        Roll back to home
      </Link>
    </div>
  )
}
