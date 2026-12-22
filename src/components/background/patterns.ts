// The six moving backgrounds. Each one draws a single frame of thin, slowly moving lines.

export type Scene = {
  width: number
  height: number
  /** Seconds */
  time: number
  /** How strong the mouse is felt here: 1 at the mouse, 0 far away or without a mouse */
  mouse: (x: number, y: number, reach: number) => number
}

type Pen = CanvasRenderingContext2D
export type Pattern = (pen: Pen, scene: Scene) => void

const { sin, abs, exp, ceil, max, min, hypot } = Math

// Barely lighter than the page, so the text keeps all the attention
const FAINT = 0.054
const CLEAR = 0.1
const ink = (strength: number) => `rgb(70 130 160 / ${strength})`

const CELL = 18 // Contour lines are found on a grid. Smaller cells are smoother but slower.

type ContourOptions = {
  /** One in how many lines is clearer */
  clearEvery: number
  /** No lines below this height */
  from?: number
  faint?: number
  clear?: number
}

/** Lines of equal height through the landscape `heightAt`: one for every whole number */
function contours(
  pen: Pen,
  { width, height }: Scene,
  heightAt: (x: number, y: number) => number,
  { clearEvery, from = -Infinity, faint = FAINT, clear = CLEAR }: ContourOptions,
) {
  const columns = ceil(width / CELL)
  const rows = ceil(height / CELL)
  const stride = columns + 1
  const heights: number[] = []
  for (let row = 0; row <= rows; row++) {
    for (let column = 0; column <= columns; column++) heights.push(heightAt(column * CELL, row * CELL))
  }

  const drawLines = (isClear: boolean) => {
    pen.beginPath()
    for (let row = 0; row < rows; row++) {
      for (let column = 0; column < columns; column++) {
        const at = row * stride + column
        const a = heights[at]
        const b = heights[at + 1]
        const c = heights[at + stride]
        const d = heights[at + stride + 1]
        const highest = max(a, b, c, d)
        for (let level = max(from, ceil(min(a, b, c, d))); level <= highest; level++) {
          if ((level % clearEvery === 0) !== isClear) continue
          // Where the line crosses the four sides of this cell
          const points: [number, number][] = []
          if (a < level !== b < level) points.push([column + (level - a) / (b - a), row])
          if (b < level !== d < level) points.push([column + 1, row + (level - b) / (d - b)])
          if (c < level !== d < level) points.push([column + (level - c) / (d - c), row + 1])
          if (a < level !== c < level) points.push([column, row + (level - a) / (c - a)])
          for (let i = 0; i + 1 < points.length; i += 2) {
            pen.moveTo(points[i][0] * CELL, points[i][1] * CELL)
            pen.lineTo(points[i + 1][0] * CELL, points[i + 1][1] * CELL)
          }
        }
      }
    }
    pen.strokeStyle = ink(isClear ? clear : faint)
    pen.stroke()
  }
  pen.lineWidth = 1.1
  drawLines(false)
  drawLines(true)
}

/** Height lines, like on a map */
const heightLines: Pattern = (pen, scene) => {
  const { width, height, mouse } = scene
  const t = scene.time / 9
  contours(
    pen,
    scene,
    (x, y) =>
      (sin(x * 0.0062 + t) +
        sin(y * 0.0081 - t * 0.8) +
        sin((x + y) * 0.0043 + t * 0.5) +
        sin(hypot(x - width * 0.7, y - height * 0.35) * 0.009 - t) +
        mouse(x, y, 160) * 1.1) /
      0.36,
    { clearEvery: 3 },
  )
}

/** Sand dunes: long lines that bend and squeeze together */
const dunes: Pattern = (pen, scene) => {
  const t = scene.time
  contours(
    pen,
    scene,
    (x, y) =>
      y / 30 +
      x / 170 +
      2.6 * sin(x * 0.0042 + t * 0.13 + 1.3 * sin(y * 0.0045 - t * 0.07)) +
      1.1 * sin(x * 0.0083 - y * 0.005 - t * 0.17) -
      scene.mouse(x, y, 130) * 2.6,
    { clearEvery: 4 },
  )
}

/** Islands: height lines above sea level only, with a clear coast and calm water in between */
const islands: Pattern = (pen, scene) => {
  const t = scene.time
  contours(
    pen,
    scene,
    (x, y) => {
      const u = x + 60 * sin(y * 0.005 + t * 0.09)
      const v = y + 60 * sin(x * 0.0045 - t * 0.08)
      const large = sin(u * 0.0066 + t * 0.05) * sin(v * 0.0074 - t * 0.06)
      const small = sin(u * 0.0121 - t * 0.08 + 1) * sin(v * 0.0112 + t * 0.07)
      return 5.8 * (large + 0.55 * small) + scene.mouse(x, y, 120) * 5.4
    },
    { clearEvery: 100, from: 0, faint: 0.088, clear: 0.132 },
  )
}

// Knots in the wood: across and down, as a part of the screen
const KNOTS = [[0.16, 0.24], [0.72, 0.13], [0.93, 0.62], [0.05, 0.78], [0.5, 0.97]]

/** Wood grain: tall lines that flow round knots */
const grain: Pattern = (pen, scene) => {
  const t = scene.time
  contours(
    pen,
    scene,
    (x, y) => {
      let value = x / 30 + 1.8 * sin(y * 0.0034 + t * 0.1 + x * 0.0022) + 0.7 * sin(y * 0.009 - t * 0.13 + x * 0.004)
      for (const [across, down] of KNOTS) {
        const dx = x - across * scene.width
        const dy = (y - down * scene.height - sin(t * 0.15 + across * 9) * 18) * 0.45
        value += 5.5 * exp(-(dx * dx + dy * dy) / 4200)
      }
      return value + scene.mouse(x, y, 110) * 5
    },
    { clearEvery: 4 },
  )
}

/** Rows of waves */
const waves: Pattern = (pen, { width, height, time: t, mouse }) => {
  pen.lineWidth = 1.2
  for (let y = 0; y < height + 60; y += 26) {
    pen.beginPath()
    for (let x = 0; x <= width + 10; x += 10) {
      const swell = sin(x * 0.006 + t * 0.5 + y * 0.011) * sin(x * 0.0023 - t * 0.28 + y * 0.02) * 24
      const ripple = sin(x * 0.017 - t * 0.7 + y * 0.05) * 5
      const rise = mouse(x, y, 120) * 46 * (0.75 + 0.25 * sin(x * 0.07 + y + t * 3))
      pen.lineTo(x, y + swell + ripple - rise)
    }
    pen.strokeStyle = ink(0.043 + 0.043 * (0.5 + 0.5 * sin(y * 0.012 + t * 0.35)))
    pen.stroke()
  }
}

/** Mountain ranges: every ridge hides what is behind it */
const ridges: Pattern = (pen, { width, height, time: t, mouse }) => {
  const gap = 34
  pen.lineWidth = 1.2
  for (let i = 0; i * gap < height + 130; i++) {
    const y = i * gap
    pen.beginPath()
    for (let x = -5; x <= width + 9; x += 9) {
      const along = x + i * 137 + t * (5 + (i % 3) * 2)
      const peaks = abs(sin(along * 0.0051)) * 38 + abs(sin(along * 0.0117 + i)) * 20 + sin(along * 0.031 + i * 2) * 4
      const size = 0.35 + 0.65 * sin(x * 0.0031 + i * 1.9) ** 2
      pen.lineTo(x, y - peaks * size - mouse(x, y, 130) * 44)
    }
    // Wipe out the ridges behind this one before drawing its own line
    pen.lineTo(width + 20, y + gap * 3)
    pen.lineTo(-20, y + gap * 3)
    pen.closePath()
    pen.globalCompositeOperation = 'destination-out'
    pen.fillStyle = '#000'
    pen.fill()
    pen.globalCompositeOperation = 'source-over'
    pen.strokeStyle = ink(i % 3 === 0 ? CLEAR : 0.073)
    pen.stroke()
  }
}

export const patterns: Pattern[] = [heightLines, waves, dunes, islands, ridges, grain]
