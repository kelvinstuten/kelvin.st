'use client'

import { useState, type PointerEvent } from 'react'
import Image from 'next/image'

type Side = { year: string; src: string; alt: string }

/** Two screenshots of the same size on top of each other: drag the line, or use the arrow keys, to show more of one. */
export default function CompareSlider({ before, after }: { before: Side; after: Side }) {
  const [at, setAt] = useState(50)

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    const { left, width } = event.currentTarget.getBoundingClientRect()
    setAt(Math.round(Math.min(100, Math.max(0, ((event.clientX - left) / width) * 100)) * 10) / 10)
  }

  return (
    <div
      className="relative aspect-16/10 w-full cursor-ew-resize touch-pan-y select-none overflow-hidden rounded-lg ring-1 ring-white/20"
      onPointerDown={(event) => {
        event.currentTarget.setPointerCapture(event.pointerId)
        follow(event)
      }}
      onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && follow(event)}
    >
      {[before, after].map(({ year, src, alt }, i) => (
        <div key={year} className="absolute inset-0" style={{ clipPath: i === 1 ? `inset(0 0 0 ${at}%)` : undefined }}>
          <Image src={src} alt={alt} fill sizes="(max-width: 768px) 100vw, 896px" className="object-cover object-top" draggable={false} loading="eager" />
          <span className={`absolute bottom-3 rounded-full bg-black px-3 py-0.5 text-sm font-semibold ${i === 0 ? 'left-3' : 'right-3'}`}>{year}</span>
        </div>
      ))}
      {/* For the keyboard and screen readers; the pointer is handled above */}
      <input
        type="range"
        min={0}
        max={100}
        step={5}
        value={at}
        onChange={(event) => setAt(Number(event.target.value))}
        aria-label={`Compare ${before.year} with ${after.year}`}
        aria-valuetext={`${Math.round(at)}% ${before.year}`}
        className="peer pointer-events-none absolute inset-0 size-full opacity-0"
      />
      <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-emerald-400 peer-focus-visible:[&>span]:outline-3" style={{ left: `${at}%` }} aria-hidden>
        <span className="absolute left-1/2 top-1/2 grid size-11 -translate-1/2 place-items-center rounded-full bg-emerald-400 text-slate-950 shadow-lg outline-offset-3 outline-emerald-400">
          <svg viewBox="0 0 24 24" className="size-6 fill-none stroke-current stroke-2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 7l-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </div>
    </div>
  )
}
