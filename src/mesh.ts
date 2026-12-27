// Design coordinates in CSS pixels. Resizing the canvas only changes the visible crop.
const geometry = {
  width: 1280,
  height: 272,
  folds: 197,
  depth: 212,
  steps: 120,
  anchorX: 0.26, // Keep the bright fold in view on narrow screens.
}

export const meshPalettes = [
  { name: 'Periwinkle', base: '#aaa6cd', midpoint: '#ead2ad' },
  { name: 'Honey', base: '#f6c36c', midpoint: '#ffe184' },
  { name: 'Apricot', base: '#f29876', midpoint: '#ffca76' },
] as const

type MeshPalette = (typeof meshPalettes)[number]
type MeshOptions = { palette: MeshPalette; glare?: HTMLCanvasElement }

export function mesh(canvas: HTMLCanvasElement, options: MeshOptions) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  let bounds: DOMRectReadOnly | undefined
  const paint = () => {
    if (!bounds) return
    const { width, height } = bounds
    if (!width || !height) return

    const scale = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
    ctx.scale(scale, scale)
    ctx.translate((width - geometry.width) * geometry.anchorX, (height - geometry.height) / 2)
    drawMesh(ctx, options.palette)

    // CSS sweeps a mask over this copy without redrawing the folds each frame.
    const { glare } = options
    if (glare) {
      glare.width = canvas.width
      glare.height = canvas.height
      glare.getContext('2d')?.drawImage(canvas, 0, 0)
    }
  }

  const observer = new ResizeObserver(([entry]) => {
    bounds = entry.contentRect
    paint()
  })
  observer.observe(canvas)
  return {
    update(next: MeshOptions) {
      options = next
      paint()
    },
    destroy: () => observer.disconnect(),
  }
}

// Interpolate six-digit sRGB colors across adjacent folds.
function mix(from: string, to: string, amount: number) {
  const channels = [1, 3, 5].map((i) => {
    const a = parseInt(from.slice(i, i + 2), 16)
    const b = parseInt(to.slice(i, i + 2), 16)
    return Math.round(a * (1 - amount) + b * amount)
      .toString(16)
      .padStart(2, '0')
  })
  return '#' + channels.join('')
}

// The Doop mesh is a series of folded lines with dots sampled along each fold.
function drawMesh(ctx: CanvasRenderingContext2D, palette: MeshPalette) {
  const { width, height, folds, depth, steps } = geometry
  const spark = getComputedStyle(ctx.canvas).getPropertyValue('--color-spark').trim()
  const { cos, sin, abs, PI } = Math
  let previousFold: { x: number; y: number }[] = []

  // Continue the pattern beyond both ends so the outer folds can bleed into the margins.
  for (let j = -Math.ceil(folds * 0.3); j <= folds * 1.3; j++) {
    const u = j / folds
    const angle = 4.4 * u + 0.18
    const originX = width * u
    const originY = height * (0.45 + 0.32 * cos(2 * PI * u * 1.52 + 0.95))
    const shade = ctx.createLinearGradient(originX - 100, height * 0.8, originX + 115, height * 0.2)
    const warmth = 0.5 + 0.5 * cos(2 * PI * (u * 1.26 - 0.47))
    const tone =
      warmth < 0.5
        ? mix(palette.base, palette.midpoint, 2 * warmth)
        : mix(palette.midpoint, spark, 2 * warmth - 1)
    shade.addColorStop(0, mix('#17181c', tone, 0.25))
    shade.addColorStop(0.4, tone)
    shade.addColorStop(0.61, mix(tone, '#fff7dd', 0.16 + 0.28 * warmth))
    shade.addColorStop(1, mix(tone, '#716052', 0.2 * (1 - warmth)))

    const point = (v: number) => {
      const b = (v - 0.5) * 2
      return {
        x: originX + 0.52 * depth * b * cos(angle) + depth * 0.24 * abs(2 * b),
        y: originY + depth * (b * sin(angle) + 0.46 * abs(b - 0.42)),
      }
    }

    const fold = Array.from({ length: steps + 1 }, (_, i) => point(i / steps))
    ctx.beginPath()
    for (const { x, y } of fold) ctx.lineTo(x, y)
    ctx.strokeStyle = shade
    ctx.globalAlpha = 0.45 + 0.21 * cos(u * 21)
    ctx.lineWidth = 0.72
    ctx.stroke()

    ctx.fillStyle = shade
    for (let i = 0; i <= steps; i += 2) {
      const v = i / steps
      const { x, y } = fold[i]
      const energy = (0.5 + 0.5 * cos(16 * u + 3.4 * v)) ** 2

      // Taper dots as the fold compresses or the gap to its neighbor closes.
      const before = fold[i - 1] ?? fold[0]
      const after = fold[i + 1] ?? fold[steps]
      const dx = after.x - before.x
      const dy = after.y - before.y
      let size = Math.min(0.52 + 1.95 * energy, 0.45 * Math.hypot(dx, dy))
      const neighbor = previousFold[i]
      if (neighbor) {
        // The cross product gives the projected area available to one dot.
        const area = abs(dx * (y - neighbor.y) - dy * (x - neighbor.x))
        size = Math.min(size, 0.29 * Math.sqrt(area))
      }
      ctx.globalAlpha = 0.26 + 0.7 * (0.5 + 0.5 * sin(u * 9 - v * 2)) + 0.12 * energy
      ctx.fillRect(x - size / 2, y - size / 2, size, size)
    }
    previousFold = fold
  }
}
