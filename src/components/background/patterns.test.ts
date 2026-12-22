import assert from 'node:assert/strict'
import { test } from 'node:test'
import { patterns } from './patterns.ts'

/** Draws one frame on a canvas that only remembers the points */
function pointsOf(pattern: (typeof patterns)[number], time: number) {
  const points: [number, number][] = []
  const add = (x: number, y: number) => points.push([x, y])
  const nothing = () => {}
  const pen = { beginPath: nothing, closePath: nothing, stroke: nothing, fill: nothing, moveTo: add, lineTo: add }
  pattern(pen as unknown as CanvasRenderingContext2D, {
    width: 960, height: 900, time,
    mouse: (x, y, reach) => Math.exp(-((x - 400) ** 2 + (y - 300) ** 2) / reach ** 2),
  })
  return points
}

for (const pattern of patterns) {
  test(`background "${pattern.name}" fills the screen and moves`, () => {
    const points = pointsOf(pattern, 10)
    assert.ok(points.length > 500, `only ${points.length} points`)
    assert.ok(points.flat().every(Number.isFinite))
    assert.notDeepEqual(points, pointsOf(pattern, 11))
  })
}
