import { describe, it, expect } from 'vitest'
import { STARS, STAR_COLORS, STAR_GLOW_COLORS } from '../src/data/stars'
import type { SpectralClass } from '../src/types'

const SPECTRAL_CLASSES: SpectralClass[] = ['O', 'B', 'A', 'F', 'G', 'K', 'M']

describe('STARS catalog', () => {
  it('has entries', () => {
    expect(STARS.length).toBeGreaterThan(50)
  })

  it('all stars have valid RA (0-24 hours)', () => {
    for (const star of STARS) {
      expect(star.ra).toBeGreaterThanOrEqual(0)
      expect(star.ra).toBeLessThan(24)
    }
  })

  it('all stars have valid Dec (-90 to 90 degrees)', () => {
    for (const star of STARS) {
      expect(star.dec).toBeGreaterThanOrEqual(-90)
      expect(star.dec).toBeLessThanOrEqual(90)
    }
  })

  it('all stars have valid spectral class', () => {
    for (const star of STARS) {
      expect(SPECTRAL_CLASSES).toContain(star.sp)
    }
  })

  it('all stars have a constellation code', () => {
    for (const star of STARS) {
      expect(star.con).toBeTruthy()
      expect(star.con.length).toBeGreaterThanOrEqual(2)
    }
  })

  it('magnitudes are in a reasonable range', () => {
    for (const star of STARS) {
      expect(star.mag).toBeGreaterThan(-5)
      expect(star.mag).toBeLessThan(7)
    }
  })

  it('Sirius is the brightest star', () => {
    const sirius = STARS.find(s => s.name === 'Sirius')
    expect(sirius).toBeDefined()
    expect(sirius!.mag).toBeLessThan(-1)
  })

  it('Sirius has correct spectral class A', () => {
    const sirius = STARS.find(s => s.name === 'Sirius')
    expect(sirius!.sp).toBe('A')
  })

  it('Betelgeuse has spectral class M (red)', () => {
    const star = STARS.find(s => s.name === 'Betelgeuse')
    expect(star).toBeDefined()
    expect(star!.sp).toBe('M')
  })

  it('all stars have unique IDs', () => {
    const ids = STARS.map(s => s.id)
    const uniqueIds = new Set(ids)
    expect(uniqueIds.size).toBe(ids.length)
  })

  it('Polaris is near the north celestial pole', () => {
    const polaris = STARS.find(s => s.name === 'Polaris')
    expect(polaris).toBeDefined()
    expect(polaris!.dec).toBeGreaterThan(88)
  })

  it('Vega has correct RA around 18.6h', () => {
    const vega = STARS.find(s => s.name === 'Vega')
    expect(vega).toBeDefined()
    expect(vega!.ra).toBeCloseTo(18.6, 0)
  })
})

describe('STAR_COLORS', () => {
  it('has a color for every spectral class', () => {
    for (const cls of SPECTRAL_CLASSES) {
      expect(STAR_COLORS[cls]).toBeTruthy()
      expect(STAR_COLORS[cls]).toMatch(/^#[0-9a-f]{6}$/i)
    }
  })

  it('O-type stars are blue', () => {
    // Blue stars have higher blue component
    const color = STAR_COLORS['O']
    const r = parseInt(color.slice(1, 3), 16)
    const b = parseInt(color.slice(5, 7), 16)
    expect(b).toBeGreaterThan(r)
  })

  it('M-type stars are red', () => {
    const color = STAR_COLORS['M']
    const r = parseInt(color.slice(1, 3), 16)
    const b = parseInt(color.slice(5, 7), 16)
    expect(r).toBeGreaterThan(b)
  })
})

describe('STAR_GLOW_COLORS', () => {
  it('has a glow color for every spectral class', () => {
    for (const cls of SPECTRAL_CLASSES) {
      expect(STAR_GLOW_COLORS[cls]).toBeTruthy()
    }
  })
})
