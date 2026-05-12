import { describe, it, expect } from 'vitest'
import { CONSTELLATIONS } from '../src/data/constellations'

describe('CONSTELLATIONS', () => {
  it('has at least 15 constellations', () => {
    expect(CONSTELLATIONS.length).toBeGreaterThanOrEqual(15)
  })

  it('all constellations have a name and abbreviation', () => {
    for (const con of CONSTELLATIONS) {
      expect(con.name).toBeTruthy()
      expect(con.abbr).toBeTruthy()
      expect(con.abbr.length).toBeGreaterThanOrEqual(2)
    }
  })

  it('all constellation lines have valid coordinates', () => {
    for (const con of CONSTELLATIONS) {
      for (const line of con.lines) {
        const [fromRa, fromDec] = line.from
        const [toRa, toDec] = line.to

        expect(fromRa).toBeGreaterThanOrEqual(0)
        expect(fromRa).toBeLessThan(24)
        expect(toRa).toBeGreaterThanOrEqual(0)
        expect(toRa).toBeLessThan(24)

        expect(fromDec).toBeGreaterThanOrEqual(-90)
        expect(fromDec).toBeLessThanOrEqual(90)
        expect(toDec).toBeGreaterThanOrEqual(-90)
        expect(toDec).toBeLessThanOrEqual(90)
      }
    }
  })

  it('all constellation label positions are valid', () => {
    for (const con of CONSTELLATIONS) {
      const [ra, dec] = con.labelPos
      expect(ra).toBeGreaterThanOrEqual(0)
      expect(ra).toBeLessThan(24)
      expect(dec).toBeGreaterThanOrEqual(-90)
      expect(dec).toBeLessThanOrEqual(90)
    }
  })

  it('includes Orion', () => {
    const orion = CONSTELLATIONS.find(c => c.abbr === 'Ori')
    expect(orion).toBeDefined()
    expect(orion!.name).toBe('Orion')
  })

  it('Orion has multiple line segments', () => {
    const orion = CONSTELLATIONS.find(c => c.abbr === 'Ori')!
    expect(orion.lines.length).toBeGreaterThan(5)
  })

  it('includes Ursa Major (Big Dipper)', () => {
    const uma = CONSTELLATIONS.find(c => c.abbr === 'UMa')
    expect(uma).toBeDefined()
  })

  it('includes Cassiopeia', () => {
    const cas = CONSTELLATIONS.find(c => c.abbr === 'Cas')
    expect(cas).toBeDefined()
    expect(cas!.lines.length).toBeGreaterThan(2)
  })

  it('includes Scorpius', () => {
    const sco = CONSTELLATIONS.find(c => c.abbr === 'Sco')
    expect(sco).toBeDefined()
  })

  it('abbreviations are unique', () => {
    const abbrs = CONSTELLATIONS.map(c => c.abbr)
    const unique = new Set(abbrs)
    expect(unique.size).toBe(abbrs.length)
  })
})
