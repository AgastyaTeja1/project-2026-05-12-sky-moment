import type { AltAz, CartesianPoint } from '../types'

const DEG = Math.PI / 180
const RAD = 180 / Math.PI

/** Julian Day Number for a given Date (Meeus algorithm) */
export function julianDay(date: Date): number {
  let y = date.getUTCFullYear()
  let m = date.getUTCMonth() + 1
  const d =
    date.getUTCDate() +
    date.getUTCHours() / 24 +
    date.getUTCMinutes() / 1440 +
    date.getUTCSeconds() / 86400

  // For Jan/Feb, treat as months 13/14 of the previous year
  if (m <= 2) {
    y -= 1
    m += 12
  }

  const A = Math.floor(y / 100)
  const B = 2 - A + Math.floor(A / 4)
  return Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + d + B - 1524.5
}

/** Greenwich Mean Sidereal Time in decimal hours */
export function greenwichMeanSiderealTime(jd: number): number {
  const T = (jd - 2451545.0) / 36525
  let gmst = 280.46061837 + 360.98564736629 * (jd - 2451545.0) + 0.000387933 * T * T
  gmst = ((gmst % 360) + 360) % 360
  return gmst / 15 // convert to hours
}

/** Local Sidereal Time in decimal hours */
export function localSiderealTime(date: Date, longitudeDeg: number): number {
  const jd = julianDay(date)
  const gmst = greenwichMeanSiderealTime(jd)
  let lst = gmst + longitudeDeg / 15
  lst = ((lst % 24) + 24) % 24
  return lst
}

/** Convert equatorial (RA/Dec) to horizontal (Alt/Az) coordinates */
export function equatorialToAltAz(
  raDeg: number, // RA in degrees
  decDeg: number,
  lstDeg: number, // LST in degrees
  latDeg: number
): AltAz {
  const ha = ((lstDeg - raDeg + 360) % 360) * DEG
  const dec = decDeg * DEG
  const lat = latDeg * DEG

  const sinAlt = Math.sin(dec) * Math.sin(lat) + Math.cos(dec) * Math.cos(lat) * Math.cos(ha)
  const alt = Math.asin(Math.max(-1, Math.min(1, sinAlt))) * RAD

  const cosAz =
    (Math.sin(dec) - Math.sin(alt * DEG) * Math.sin(lat)) /
    (Math.cos(alt * DEG) * Math.cos(lat))

  let az = Math.acos(Math.max(-1, Math.min(1, cosAz))) * RAD
  if (Math.sin(ha) > 0) az = 360 - az

  return { alt, az }
}

/** Project Alt/Az to 2D canvas coordinates using orthographic projection */
export function projectToCanvas(
  alt: number,
  az: number,
  radius: number
): CartesianPoint {
  // Orthographic projection: r proportional to zenith angle (90° - alt)
  const zenithAngle = (90 - alt) * DEG
  const r = radius * Math.sin(zenithAngle)
  const azRad = az * DEG

  // North at top, East to the right (standard astronomical orientation)
  const x = r * Math.sin(azRad)
  const y = -r * Math.cos(azRad)

  return { x, y }
}

/**
 * Compute all positional data for a star given observer settings.
 * Returns null if the star is below the horizon.
 */
export function computeStarPosition(
  raHours: number,
  decDeg: number,
  lst: number, // LST in decimal hours
  latDeg: number,
  mapRadius: number,
  showBelowHorizon = false
): { x: number; y: number; alt: number } | null {
  const lstDeg = lst * 15
  const raDeg = raHours * 15

  const { alt, az } = equatorialToAltAz(raDeg, decDeg, lstDeg, latDeg)

  if (!showBelowHorizon && alt < -5) return null

  const { x, y } = projectToCanvas(alt, az, mapRadius)
  return { x, y, alt }
}

/** Angular separation between two points on the celestial sphere (degrees) */
export function angularSeparation(
  ra1: number, dec1: number,
  ra2: number, dec2: number
): number {
  const ra1r = ra1 * DEG
  const dec1r = dec1 * DEG
  const ra2r = ra2 * DEG
  const dec2r = dec2 * DEG

  const cosSep =
    Math.sin(dec1r) * Math.sin(dec2r) +
    Math.cos(dec1r) * Math.cos(dec2r) * Math.cos(ra1r - ra2r)

  return Math.acos(Math.max(-1, Math.min(1, cosSep))) * RAD
}

/** Map a visual magnitude to a canvas radius in pixels */
export function magToRadius(mag: number, baseRadius: number): number {
  // Stars: mag -1.5 (Sirius) to mag 5.5
  // Map to radius 1 to baseRadius
  const normalized = Math.max(0, Math.min(1, (5.5 - mag) / 7.0))
  return baseRadius * normalized * normalized + 0.5
}

/** Map a visual magnitude to opacity */
export function magToOpacity(mag: number, limitMag: number): number {
  if (mag > limitMag) return 0
  const brightness = (limitMag - mag) / (limitMag + 2)
  return Math.max(0.2, Math.min(1, brightness))
}

/** Format a date for display */
export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

/** Format coordinates for display */
export function formatCoords(lat: number, lon: number): string {
  const latStr = `${Math.abs(lat).toFixed(2)}°${lat >= 0 ? 'N' : 'S'}`
  const lonStr = `${Math.abs(lon).toFixed(2)}°${lon >= 0 ? 'E' : 'W'}`
  return `${latStr}, ${lonStr}`
}
