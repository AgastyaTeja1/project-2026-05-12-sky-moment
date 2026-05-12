import type { MapSettings, ThemeColors } from '../types'
import { STARS, STAR_COLORS, STAR_GLOW_COLORS } from '../data/stars'
import { CONSTELLATIONS } from '../data/constellations'
import {
  localSiderealTime,
  computeStarPosition,
  formatDate,
  formatCoords,
} from './astronomy'

export const THEMES: Record<string, ThemeColors> = {
  navy: {
    background: '#020714',
    backgroundGradient: 'radial-gradient(ellipse at center, #0a1a3a 0%, #020714 70%)',
    borderColor: '#3a6fd8',
    borderGlow: 'rgba(58, 111, 216, 0.5)',
    gridColor: 'rgba(74, 127, 212, 0.12)',
    constellationLine: 'rgba(120, 170, 255, 0.4)',
    constellationLabel: 'rgba(140, 185, 255, 0.7)',
    starGlow: 'rgba(200, 220, 255, 0.8)',
    compassText: 'rgba(200, 220, 255, 0.9)',
    titleText: '#ffffff',
    subtitleText: 'rgba(200, 220, 255, 0.7)',
  },
  sepia: {
    background: '#120a00',
    backgroundGradient: 'radial-gradient(ellipse at center, #2a1800 0%, #120a00 70%)',
    borderColor: '#c8943a',
    borderGlow: 'rgba(200, 148, 58, 0.5)',
    gridColor: 'rgba(200, 148, 58, 0.10)',
    constellationLine: 'rgba(220, 170, 90, 0.35)',
    constellationLabel: 'rgba(230, 190, 120, 0.7)',
    starGlow: 'rgba(255, 230, 180, 0.8)',
    compassText: 'rgba(230, 210, 170, 0.9)',
    titleText: '#f5deb3',
    subtitleText: 'rgba(200, 180, 140, 0.7)',
  },
  aurora: {
    background: '#030d0a',
    backgroundGradient: 'radial-gradient(ellipse at center, #051a14 0%, #030d0a 70%)',
    borderColor: '#30d5a0',
    borderGlow: 'rgba(48, 213, 160, 0.5)',
    gridColor: 'rgba(48, 213, 160, 0.08)',
    constellationLine: 'rgba(80, 220, 170, 0.4)',
    constellationLabel: 'rgba(100, 230, 180, 0.7)',
    starGlow: 'rgba(180, 255, 230, 0.7)',
    compassText: 'rgba(180, 255, 220, 0.9)',
    titleText: '#b0ffdc',
    subtitleText: 'rgba(140, 220, 190, 0.7)',
  },
  minimal: {
    background: '#f5f5f0',
    backgroundGradient: 'radial-gradient(ellipse at center, #e8e8e0 0%, #f5f5f0 70%)',
    borderColor: '#333344',
    borderGlow: 'rgba(51, 51, 68, 0.3)',
    gridColor: 'rgba(100, 100, 130, 0.10)',
    constellationLine: 'rgba(80, 80, 110, 0.35)',
    constellationLabel: 'rgba(60, 60, 90, 0.7)',
    starGlow: 'rgba(50, 50, 80, 0.4)',
    compassText: 'rgba(50, 50, 80, 0.9)',
    titleText: '#111120',
    subtitleText: 'rgba(60, 60, 90, 0.7)',
  },
}

export interface RenderOptions {
  settings: MapSettings
  canvas: HTMLCanvasElement
  dpr?: number
}

export function renderStarMap({ settings, canvas, dpr = 1 }: RenderOptions): void {
  const ctx = canvas.getContext('2d')
  if (!ctx) return

  const W = canvas.width / dpr
  const H = canvas.height / dpr
  const cx = W / 2
  const cy = H / 2
  const mapRadius = Math.min(W, H) * 0.42

  const theme = THEMES[settings.theme] ?? THEMES.navy
  const lst = localSiderealTime(settings.date, settings.longitude)

  ctx.clearRect(0, 0, W * dpr, H * dpr)
  ctx.scale(dpr, dpr)

  // === Background ===
  const bgGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, mapRadius)
  if (settings.theme === 'navy') {
    bgGrad.addColorStop(0, '#0d1f45')
    bgGrad.addColorStop(0.5, '#050e24')
    bgGrad.addColorStop(1, '#020714')
  } else if (settings.theme === 'sepia') {
    bgGrad.addColorStop(0, '#2a1800')
    bgGrad.addColorStop(0.5, '#1a0d00')
    bgGrad.addColorStop(1, '#120a00')
  } else if (settings.theme === 'aurora') {
    bgGrad.addColorStop(0, '#071f18')
    bgGrad.addColorStop(0.5, '#051410')
    bgGrad.addColorStop(1, '#030d0a')
  } else {
    bgGrad.addColorStop(0, '#e5e5e0')
    bgGrad.addColorStop(0.5, '#ebebea')
    bgGrad.addColorStop(1, '#f5f5f0')
  }

  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, mapRadius, 0, Math.PI * 2)
  ctx.fillStyle = bgGrad
  ctx.fill()
  ctx.restore()

  // Clip everything inside the circle
  ctx.save()
  ctx.beginPath()
  ctx.arc(cx, cy, mapRadius, 0, Math.PI * 2)
  ctx.clip()

  // === Grid ===
  if (settings.showGrid) {
    drawGrid(ctx, cx, cy, mapRadius, theme)
  }

  // === Milky Way band (stylized) ===
  drawMilkyWay(ctx, cx, cy, mapRadius, settings, lst, theme)

  // === Constellation lines ===
  if (settings.showConstellations) {
    drawConstellationLines(ctx, cx, cy, mapRadius, settings, lst, theme)
  }

  // === Stars ===
  drawStars(ctx, cx, cy, mapRadius, settings, lst, theme)

  // === Constellation labels ===
  if (settings.showConstellationLabels && settings.showConstellations) {
    drawConstellationLabels(ctx, cx, cy, mapRadius, settings, lst, theme)
  }

  ctx.restore() // end clip

  // === Border ring ===
  drawBorder(ctx, cx, cy, mapRadius, theme)

  // === Compass directions ===
  drawCompass(ctx, cx, cy, mapRadius, theme)

  // === Title text ===
  drawTitle(ctx, W, cy, mapRadius, settings, theme)

  ctx.setTransform(1, 0, 0, 1, 0, 0)
}

function drawGrid(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  theme: ThemeColors
): void {
  ctx.strokeStyle = theme.gridColor
  ctx.lineWidth = 0.5

  // Concentric altitude circles: every 30°
  for (const alt of [0, 30, 60]) {
    const zenithAngle = (90 - alt) * (Math.PI / 180)
    const circleR = r * Math.sin(zenithAngle)
    ctx.beginPath()
    ctx.arc(cx, cy, circleR, 0, Math.PI * 2)
    ctx.stroke()
  }

  // Azimuth spokes every 30°
  for (let az = 0; az < 360; az += 30) {
    const rad = az * (Math.PI / 180)
    ctx.beginPath()
    ctx.moveTo(cx, cy)
    ctx.lineTo(cx + r * Math.sin(rad), cy - r * Math.cos(rad))
    ctx.stroke()
  }
}

function drawMilkyWay(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  settings: MapSettings,
  lst: number,
  _theme: ThemeColors
): void {
  // Simplified Milky Way: a band of very faint stars along galactic plane
  // We'll draw a subtle glowing arc-like smear in the galactic plane direction
  if (settings.theme === 'minimal') return

  const opacity = 0.06
  const color = settings.theme === 'sepia' ? `rgba(255, 220, 140, ${opacity})` :
                settings.theme === 'aurora' ? `rgba(100, 255, 200, ${opacity})` :
                `rgba(160, 190, 255, ${opacity})`

  // Galactic center: RA 17.76h, Dec -29.0°
  // Galactic anti-center: RA 5.76h, Dec +28.0°
  const lstDeg = lst * 15

  const gcRa = 17.76 * 15
  const gcDec = -29.0
  const haGc = ((lstDeg - gcRa + 360) % 360) * (Math.PI / 180)
  const decGc = gcDec * (Math.PI / 180)
  const latRad = settings.latitude * (Math.PI / 180)

  const sinAlt = Math.sin(decGc) * Math.sin(latRad) + Math.cos(decGc) * Math.cos(latRad) * Math.cos(haGc)
  const gcAlt = Math.asin(Math.max(-1, Math.min(1, sinAlt))) * (180 / Math.PI)

  if (gcAlt > 10) {
    // Draw a faint glowing blob near galactic center
    const gcAz = computeAz(haGc, decGc, latRad, gcAlt)
    const gcX = cx + r * 0.7 * Math.sin(gcAz * Math.PI / 180) * Math.sin((90 - gcAlt) * Math.PI / 180)
    const gcY = cy - r * 0.7 * Math.cos(gcAz * Math.PI / 180) * Math.sin((90 - gcAlt) * Math.PI / 180)

    const grad = ctx.createRadialGradient(gcX, gcY, 0, gcX, gcY, r * 0.4)
    grad.addColorStop(0, color.replace(`${opacity}`, `${opacity * 3}`))
    grad.addColorStop(1, 'transparent')
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.ellipse(gcX, gcY, r * 0.4, r * 0.15, gcAz * Math.PI / 180, 0, Math.PI * 2)
    ctx.fill()
  }
}

function computeAz(haRad: number, decRad: number, latRad: number, alt: number): number {
  const altRad = alt * (Math.PI / 180)
  const cosAz = (Math.sin(decRad) - Math.sin(altRad) * Math.sin(latRad)) /
    (Math.cos(altRad) * Math.cos(latRad))
  let az = Math.acos(Math.max(-1, Math.min(1, cosAz))) * (180 / Math.PI)
  if (Math.sin(haRad) > 0) az = 360 - az
  return az
}

function drawConstellationLines(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  settings: MapSettings,
  lst: number,
  theme: ThemeColors
): void {
  ctx.strokeStyle = theme.constellationLine
  ctx.lineWidth = 0.8
  ctx.setLineDash([3, 4])

  for (const con of CONSTELLATIONS) {
    for (const line of con.lines) {
      const p1 = computeStarPosition(line.from[0], line.from[1], lst, settings.latitude, r, true)
      const p2 = computeStarPosition(line.to[0], line.to[1], lst, settings.latitude, r, true)

      if (!p1 || !p2) continue
      if (p1.alt < -20 || p2.alt < -20) continue

      // Fade lines near horizon
      const minAlt = Math.min(p1.alt, p2.alt)
      const fade = minAlt < 0 ? Math.max(0, 1 + minAlt / 20) : 1

      ctx.globalAlpha = fade * 0.7
      ctx.beginPath()
      ctx.moveTo(cx + p1.x, cy + p1.y)
      ctx.lineTo(cx + p2.x, cy + p2.y)
      ctx.stroke()
    }
  }

  ctx.setLineDash([])
  ctx.globalAlpha = 1
}

function drawStars(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  settings: MapSettings,
  lst: number,
  _theme: ThemeColors
): void {
  // Sort stars by magnitude (dim first, bright on top)
  const sorted = [...STARS].sort((a, b) => b.mag - a.mag)
  const isMinimal = settings.theme === 'minimal'

  for (const star of sorted) {
    if (star.mag > settings.limitMagnitude) continue

    const pos = computeStarPosition(star.ra, star.dec, lst, settings.latitude, r)
    if (!pos) continue

    const px = cx + pos.x
    const py = cy + pos.y

    // Distance from center for atmospheric fade at horizon
    const altFade = pos.alt < 5 ? Math.max(0.1, pos.alt / 5) : 1

    // Star radius based on magnitude
    const maxR = Math.min(r * 0.025, 8)
    const starR = magToRadius(star.mag, maxR)

    const starColor = isMinimal ? '#222233' : (STAR_COLORS[star.sp] ?? '#ffffff')
    const glowColor = isMinimal ? 'rgba(30,30,60,0.3)' : (STAR_GLOW_COLORS[star.sp] ?? 'rgba(255,255,255,0.5)')

    ctx.globalAlpha = altFade

    // Glow for bright stars
    if (star.mag < 2.0 && !isMinimal) {
      const glowR = starR * 5
      const glow = ctx.createRadialGradient(px, py, 0, px, py, glowR)
      glow.addColorStop(0, glowColor)
      glow.addColorStop(1, 'transparent')
      ctx.fillStyle = glow
      ctx.beginPath()
      ctx.arc(px, py, glowR, 0, Math.PI * 2)
      ctx.fill()
    }

    // Diffraction spikes for very bright stars (mag < 0.5)
    if (star.mag < 0.5 && !isMinimal) {
      const spikeLen = starR * 8
      ctx.strokeStyle = glowColor
      ctx.lineWidth = 0.5
      ctx.globalAlpha = 0.3 * altFade
      for (let angle = 0; angle < 4; angle++) {
        const rad = (angle * Math.PI) / 4
        ctx.beginPath()
        ctx.moveTo(px - Math.cos(rad) * spikeLen, py - Math.sin(rad) * spikeLen)
        ctx.lineTo(px + Math.cos(rad) * spikeLen, py + Math.sin(rad) * spikeLen)
        ctx.stroke()
      }
      ctx.globalAlpha = altFade
    }

    // Star disc
    const grad = ctx.createRadialGradient(px, py, 0, px, py, starR)
    grad.addColorStop(0, '#ffffff')
    grad.addColorStop(0.4, starColor)
    grad.addColorStop(1, starColor.replace(')', ', 0.6)').replace('rgb', 'rgba'))
    ctx.fillStyle = grad
    ctx.beginPath()
    ctx.arc(px, py, starR, 0, Math.PI * 2)
    ctx.fill()

    // Star name label
    if (settings.showStarLabels && star.name && star.mag < 1.8) {
      ctx.globalAlpha = altFade * 0.85
      ctx.fillStyle = isMinimal ? 'rgba(60,60,90,0.8)' : 'rgba(200, 220, 255, 0.8)'
      ctx.font = `${Math.max(9, 10 - star.mag * 0.5)}px Inter, sans-serif`
      ctx.textAlign = 'left'
      ctx.textBaseline = 'middle'
      ctx.fillText(star.name, px + starR + 3, py)
    }
  }

  ctx.globalAlpha = 1
}

function magToRadius(mag: number, maxR: number): number {
  const normalized = Math.max(0, Math.min(1, (5.5 - mag) / 7.5))
  return maxR * normalized * normalized + 0.5
}

function drawConstellationLabels(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  settings: MapSettings,
  lst: number,
  theme: ThemeColors
): void {
  ctx.font = '10px Inter, sans-serif'
  ctx.fillStyle = theme.constellationLabel
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  for (const con of CONSTELLATIONS) {
    const pos = computeStarPosition(
      con.labelPos[0], con.labelPos[1], lst, settings.latitude, r
    )
    if (!pos || pos.alt < 5) continue

    ctx.globalAlpha = Math.min(1, (pos.alt - 5) / 20)
    ctx.fillText(con.name.toUpperCase(), cx + pos.x, cy + pos.y)
  }

  ctx.globalAlpha = 1
}

function drawBorder(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  theme: ThemeColors
): void {
  // Outer glow ring
  const glow = ctx.createRadialGradient(cx, cy, r - 8, cx, cy, r + 8)
  glow.addColorStop(0, theme.borderGlow)
  glow.addColorStop(1, 'transparent')
  ctx.fillStyle = glow
  ctx.beginPath()
  ctx.arc(cx, cy, r + 8, 0, Math.PI * 2)
  ctx.fill()

  // Border ring
  ctx.strokeStyle = theme.borderColor
  ctx.lineWidth = 1.5
  ctx.beginPath()
  ctx.arc(cx, cy, r, 0, Math.PI * 2)
  ctx.stroke()

  // Inner thin ring
  ctx.strokeStyle = theme.borderColor.replace(')', ', 0.4)').replace('rgb', 'rgba')
    .replace('#', 'rgba(')
  ctx.lineWidth = 0.5
  ctx.beginPath()
  ctx.arc(cx, cy, r - 4, 0, Math.PI * 2)
  ctx.stroke()
}

function drawCompass(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  r: number,
  theme: ThemeColors
): void {
  const dirs = [
    { label: 'N', az: 0 },
    { label: 'E', az: 90 },
    { label: 'S', az: 180 },
    { label: 'W', az: 270 },
  ]

  ctx.font = 'bold 12px Inter, sans-serif'
  ctx.fillStyle = theme.compassText
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  for (const { label, az } of dirs) {
    const rad = az * (Math.PI / 180)
    const dist = r + 20
    const x = cx + dist * Math.sin(rad)
    const y = cy - dist * Math.cos(rad)
    ctx.fillText(label, x, y)
  }
}

function drawTitle(
  ctx: CanvasRenderingContext2D,
  W: number,
  cy: number,
  r: number,
  settings: MapSettings,
  theme: ThemeColors
): void {
  const bottomY = cy + r + 50

  // Main title
  if (settings.title) {
    ctx.font = `italic bold 20px 'Playfair Display', serif`
    ctx.fillStyle = theme.titleText
    ctx.textAlign = 'center'
    ctx.textBaseline = 'top'
    ctx.fillText(settings.title, W / 2, bottomY)
  }

  // Subtitle (date + location)
  const sub = settings.subtitle || `${formatDate(settings.date)} · ${formatCoords(settings.latitude, settings.longitude)}`
  ctx.font = '11px Inter, sans-serif'
  ctx.fillStyle = theme.subtitleText
  ctx.textAlign = 'center'
  ctx.textBaseline = 'top'
  ctx.fillText(sub, W / 2, bottomY + (settings.title ? 28 : 0))
}
