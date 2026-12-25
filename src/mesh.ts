// Design coordinates in CSS pixels. Resizing the canvas only changes the visible crop.
const geometry = {
  width: 1280,
  height: 272,
  folds: 197,
  depth: 212,
  steps: 120,
  anchorX: 0.26, // Keep the bright fold in view on narrow screens.
}

export function mesh(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const observer = new ResizeObserver(([{ contentRect }]) => {
    const { width, height } = contentRect
    if (!width || !height) return

    const scale = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = Math.round(width * scale)
    canvas.height = Math.round(height * scale)
    ctx.scale(scale, scale)
    ctx.translate((width - geometry.width) * geometry.anchorX, (height - geometry.height) / 2)
    drawMesh(ctx)
  })
  observer.observe(canvas)
  return { destroy: () => observer.disconnect() }
}

// The Doop mesh is a series of folded lines with dots sampled along each fold.
function drawMesh(ctx: CanvasRenderingContext2D) {
  const { width, height, folds, depth, steps } = geometry
  const styles = getComputedStyle(ctx.canvas)
  const color = (name: string) => styles.getPropertyValue(`--color-${name}`).trim()
  const { cos, sin, abs, PI } = Math

  // Continue the pattern beyond both ends so the outer folds can bleed into the margins.
  for (let j = -Math.ceil(folds * 0.3); j <= folds * 1.3; j++) {
    const u = j / folds
    const angle = 4.4 * u + 0.18
    const originX = width * u
    const originY = height * (0.45 + 0.32 * cos(2 * PI * u * 1.52 + 0.95))
    const shade = ctx.createLinearGradient(originX - 100, height * 0.8, originX + 115, height * 0.2)
    const warmth = 0.5 + 0.5 * cos(2 * PI * (u * 1.26 - 0.47))
    shade.addColorStop(0, color(warmth > 0.66 ? 'oxide' : 'crossing'))
    shade.addColorStop(0.4, color(warmth > 0.55 ? 'apricot' : 'mist'))
    shade.addColorStop(0.61, color(warmth > 0.32 ? 'chalk' : 'mist'))
    shade.addColorStop(1, color(warmth > 0.54 ? 'apricot' : 'faint'))

    const point = (v: number) => {
      const b = (v - 0.5) * 2
      return {
        x: originX + 0.52 * depth * b * cos(angle) + depth * 0.24 * abs(2 * b),
        y: originY + depth * (b * sin(angle) + 0.46 * abs(b - 0.42)),
      }
    }

    ctx.beginPath()
    for (let i = 0; i <= steps; i++) {
      const { x, y } = point(i / steps)
      ctx.lineTo(x, y)
    }
    ctx.strokeStyle = shade
    ctx.globalAlpha = 0.45 + 0.21 * cos(u * 21)
    ctx.lineWidth = 0.72
    ctx.stroke()

    ctx.fillStyle = shade
    for (let i = 0; i <= steps; i += 2) {
      const v = i / steps
      const { x, y } = point(v)
      const energy = (0.5 + 0.5 * cos(16 * u + 3.4 * v)) ** 2
      const size = 0.52 + 1.95 * energy
      ctx.globalAlpha = 0.26 + 0.7 * (0.5 + 0.5 * sin(u * 9 - v * 2)) + 0.12 * energy
      ctx.fillRect(x - size / 2, y - size / 2, size, size)
    }
  }
}
