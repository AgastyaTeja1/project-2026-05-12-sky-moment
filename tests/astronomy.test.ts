import { describe, it, expect } from 'vitest'
import {
  julianDay,
  greenwichMeanSiderealTime,
  localSiderealTime,
  equatorialToAltAz,
  projectToCanvas,
  angularSeparation,
  magToOpacity,
  formatCoords,
  formatDate,
} from '../src/lib/astronomy'

describe('julianDay', () => {
  it('computes JD for J2000.0 epoch correctly', () => {
    // J2000.0 = 2000-01-01 12:00 UTC → JD 2451545.0
    const date = new Date('2000-01-01T12:00:00Z')
    expect(julianDay(date)).toBeCloseTo(2451545.0, 1)
  })

  it('computes JD for a known date', () => {
    // 2024-03-20 00:00 UTC → approx JD 2460389.5
    const date = new Date('2024-03-20T00:00:00Z')
    expect(julianDay(date)).toBeCloseTo(2460389.5, 0)
  })

  it('returns increasing values for increasing dates', () => {
    const d1 = new Date('2020-01-01T00:00:00Z')
    const d2 = new Date('2021-01-01T00:00:00Z')
    expect(julianDay(d2)).toBeGreaterThan(julianDay(d1))
  })

  it('advances by 1 per day', () => {
    const d1 = new Date('2023-06-15T12:00:00Z')
    const d2 = new Date('2023-06-16T12:00:00Z')
    expect(julianDay(d2) - julianDay(d1)).toBeCloseTo(1, 3)
  })
})

describe('greenwichMeanSiderealTime', () => {
  it('returns GMST in the range 0-24 hours', () => {
    const jd = julianDay(new Date('2024-01-15T00:00:00Z'))
    const gmst = greenwichMeanSiderealTime(jd)
    expect(gmst).toBeGreaterThanOrEqual(0)
    expect(gmst).toBeLessThan(24)
  })

  it('is approximately 18.697h at J2000.0', () => {
    // At J2000.0 (JD 2451545.0), GMST ≈ 18.697374h
    const gmst = greenwichMeanSiderealTime(2451545.0)
    expect(gmst).toBeCloseTo(18.697, 0)
  })
})

describe('localSiderealTime', () => {
  it('returns LST in the range 0-24 hours', () => {
    const date = new Date('2024-06-21T21:00:00Z')
    const lst = localSiderealTime(date, -74.0) // New York longitude
    expect(lst).toBeGreaterThanOrEqual(0)
    expect(lst).toBeLessThan(24)
  })

  it('shifts by 1h per 15° of longitude', () => {
    const date = new Date('2024-01-01T00:00:00Z')
    const lst0 = localSiderealTime(date, 0)
    const lst15 = localSiderealTime(date, 15)
    const diff = ((lst15 - lst0) + 24) % 24
    expect(diff).toBeCloseTo(1, 1)
  })
})

describe('equatorialToAltAz', () => {
  it('Polaris is near the zenith at the North Pole', () => {
    // Polaris: RA 2.53h, Dec 89.26°
    // At North Pole (lat=90), Polaris should be near altitude 89°
    const lst = 2.53 * 15  // LST in degrees that makes HA ≈ 0
    const { alt } = equatorialToAltAz(2.53 * 15, 89.264, lst, 90)
    expect(alt).toBeGreaterThan(85)
  })

  it('star on meridian (HA=0) has maximum altitude', () => {
    // A star at the meridian should have alt = 90 - |lat - dec|
    const lat = 45
    const dec = 30
    const ra = 6 * 15 // arbitrary RA
    const lst = ra // set LST = RA so HA = 0

    const { alt } = equatorialToAltAz(ra, dec, lst, lat)
    const expectedAlt = 90 - Math.abs(lat - dec)
    expect(alt).toBeCloseTo(expectedAlt, 0)
  })

  it('returns azimuth in range 0-360', () => {
    const { az } = equatorialToAltAz(180, 0, 90, 45)
    expect(az).toBeGreaterThanOrEqual(0)
    expect(az).toBeLessThan(360)
  })

  it('star below horizon has negative altitude', () => {
    // A circumpolar star that happens to be below horizon for southern lat
    const { alt } = equatorialToAltAz(0, 89, 0, -45)
    expect(alt).toBeLessThan(0)
  })
})

describe('projectToCanvas', () => {
  it('zenith (alt=90) maps to origin', () => {
    const { x, y } = projectToCanvas(90, 0, 100)
    expect(x).toBeCloseTo(0, 5)
    expect(y).toBeCloseTo(0, 5)
  })

  it('horizon (alt=0) maps to full radius', () => {
    const { x, y } = projectToCanvas(0, 0, 100)
    const dist = Math.sqrt(x * x + y * y)
    expect(dist).toBeCloseTo(100, 1)
  })

  it('north (az=0) maps to negative y (top of screen)', () => {
    const { x, y } = projectToCanvas(45, 0, 100)
    expect(x).toBeCloseTo(0, 1)
    expect(y).toBeLessThan(0)
  })

  it('east (az=90) maps to positive x (right side)', () => {
    const { x, y } = projectToCanvas(45, 90, 100)
    expect(x).toBeGreaterThan(0)
    expect(y).toBeCloseTo(0, 1)
  })
})

describe('angularSeparation', () => {
  it('same point has zero separation', () => {
    expect(angularSeparation(6 * 15, 30, 6 * 15, 30)).toBeCloseTo(0, 5)
  })

  it('antipodal points have 180° separation', () => {
    expect(angularSeparation(0, 90, 0, -90)).toBeCloseTo(180, 1)
  })

  it('equatorial points 1h apart are 15° apart', () => {
    expect(angularSeparation(0, 0, 15, 0)).toBeCloseTo(15, 1)
  })
})

describe('magToOpacity', () => {
  it('star brighter than limit has positive opacity', () => {
    expect(magToOpacity(0, 5.5)).toBeGreaterThan(0)
  })

  it('star at exactly limit has some opacity', () => {
    expect(magToOpacity(5.5, 5.5)).toBeGreaterThanOrEqual(0)
  })

  it('star dimmer than limit has zero opacity', () => {
    expect(magToOpacity(6.5, 5.5)).toBe(0)
  })

  it('bright stars have higher opacity than dim stars', () => {
    expect(magToOpacity(0, 5.5)).toBeGreaterThan(magToOpacity(4, 5.5))
  })
})

describe('formatCoords', () => {
  it('formats positive lat/lon as N/E', () => {
    expect(formatCoords(40.7128, 74.0060)).toBe('40.71°N, 74.01°E')
  })

  it('formats negative lat/lon as S/W', () => {
    expect(formatCoords(-33.8688, -70.6693)).toBe('33.87°S, 70.67°W')
  })
})

describe('formatDate', () => {
  it('formats a known date', () => {
    const date = new Date('2024-07-04T00:00:00Z')
    const formatted = formatDate(date)
    expect(formatted).toContain('2024')
    expect(formatted).toContain('July')
  })
})
