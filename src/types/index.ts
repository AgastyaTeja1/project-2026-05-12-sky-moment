export type SpectralClass = 'O' | 'B' | 'A' | 'F' | 'G' | 'K' | 'M'

export interface StarData {
  id: number
  ra: number // right ascension in decimal hours
  dec: number // declination in decimal degrees
  mag: number // apparent visual magnitude
  sp: SpectralClass
  name?: string // proper name
  con: string // constellation abbreviation
}

export interface ConstellationLine {
  from: readonly [number, number] // [ra_hours, dec_degrees]
  to: readonly [number, number]
}

export interface Constellation {
  abbr: string
  name: string
  lines: ConstellationLine[]
  labelPos: readonly [number, number] // approx center [ra, dec]
}

export interface CartesianPoint {
  x: number
  y: number
}

export interface AltAz {
  alt: number // altitude in degrees (-90 to 90)
  az: number // azimuth in degrees (0=N, 90=E, 180=S, 270=W)
}

export type MapTheme = 'navy' | 'sepia' | 'aurora' | 'minimal'

export interface ThemeColors {
  background: string
  backgroundGradient: string
  borderColor: string
  borderGlow: string
  gridColor: string
  constellationLine: string
  constellationLabel: string
  starGlow: string
  compassText: string
  titleText: string
  subtitleText: string
}

export interface MapSettings {
  date: Date
  latitude: number
  longitude: number
  locationName: string
  theme: MapTheme
  showConstellations: boolean
  showConstellationLabels: boolean
  showStarLabels: boolean
  showGrid: boolean
  showHorizon: boolean
  title: string
  subtitle: string
  limitMagnitude: number
}

export interface GeoResult {
  name: string
  lat: number
  lon: number
  country: string
  admin1?: string
}

export interface ProjectedStar {
  star: StarData
  x: number
  y: number
  visible: boolean
  altDeg: number
}
