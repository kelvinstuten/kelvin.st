'use client'

import { useEffect, useRef } from 'react'
import { patterns } from './patterns'

const FRAME_MS = 1000 / 30

/**
 * Slowly moving lines behind the content of <main>, that react to the mouse.
 * Lives in the layout, so it carries on while you go from page to page. Every visit gets one of the patterns.
 */
export default function MovingBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const pen = canvas?.getContext('2d')
    const area = canvas?.closest('main')
    if (!canvas || !pen || !area) return

    const drawPattern = patterns[Math.floor(Math.random() * patterns.length)]
    // Follows the mouse with a small delay, and fades out when the mouse leaves
    const mouse = { x: 0, y: 0, strength: 0, toX: 0, toY: 0, toStrength: 0 }
    const mouseAt = (x: number, y: number, reach: number) =>
      mouse.strength * Math.exp(-((x - mouse.x) ** 2 + (y - mouse.y) ** 2) / (reach * reach))

    let width = 0
    let height = 0
    const draw = (now: number) => {
      pen.clearRect(0, 0, width, height)
      drawPattern(pen, { width, height, time: now / 1000, mouse: mouseAt })
    }

    let request = 0
    let last = 0
    const loop = (now: number) => {
      request = requestAnimationFrame(loop)
      if (now - last < FRAME_MS - 4) return
      last = now
      mouse.x += (mouse.toX - mouse.x) * 0.12
      mouse.y += (mouse.toY - mouse.y) * 0.12
      mouse.strength += (mouse.toStrength - mouse.strength) * 0.06
      draw(now)
    }

    const resize = new ResizeObserver(() => {
      width = canvas.clientWidth
      height = canvas.clientHeight
      const ratio = Math.min(devicePixelRatio, 2)
      canvas.width = width * ratio
      canvas.height = height * ratio
      pen.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw(last)
    })
    resize.observe(canvas)

    const stop = new AbortController()
    const { signal } = stop
    // Stands still while it is out of view; browsers already pause it in a hidden tab
    const inView = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(request)
      if (entry.isIntersecting) request = requestAnimationFrame(loop)
    })

    // Without motion the picture of the first draw stays
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      inView.observe(canvas)
      area.addEventListener('pointermove', (event) => {
        if (event.pointerType === 'touch') return
        const box = canvas.getBoundingClientRect()
        mouse.toX = event.clientX - box.left
        mouse.toY = event.clientY - box.top
        if (mouse.strength < 0.05) {
          mouse.x = mouse.toX
          mouse.y = mouse.toY
        }
        mouse.toStrength = 1
      }, { signal })
      area.addEventListener('pointerleave', () => { mouse.toStrength = 0 }, { signal })
    }

    return () => {
      stop.abort()
      cancelAnimationFrame(request)
      resize.disconnect()
      inView.disconnect()
    }
  }, [])

  // As high as the screen and sticky, so the lines stay in place while a long page scrolls over them
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <canvas ref={canvasRef} className="sticky top-0 block h-lvh max-h-full w-full" />
    </div>
  )
}
