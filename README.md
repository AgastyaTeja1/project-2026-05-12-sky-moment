# Sky Moment ✦

![TypeScript](https://img.shields.io/badge/TypeScript-5.4-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18.3-61DAFB?style=flat-square&logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-5.2-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11-FF0055?style=flat-square&logo=framer&logoColor=white)
![Tests](https://img.shields.io/badge/tests-52_passing-22c55e?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

> **Generate beautiful personalized star maps for any date, time, and location — freeze any moment in the night sky.**

The sky the night you were born. The stars above when you said yes. The constellation that watched over your first steps. Sky Moment renders the exact night sky for any moment in history or the future using real astronomical calculations — complete with spectral star colors, 20+ constellation asterisms, and poster-quality PNG export.

---

## Problem Statement

Commercial star map services charge $30–$80 for what amounts to a data lookup and canvas render. They lock you into a handful of preset styles, hide the science behind the art, and generate raster images with no way to understand or verify what you're actually seeing.

Sky Moment is fully open-source, runs entirely in your browser with no server needed, and implements the real math: Julian Day computation, Greenwich Mean Sidereal Time, Local Sidereal Time, and the equatorial-to-horizontal coordinate transform — the same algorithms used by professional planetarium software. Every star is colored by its actual spectral class (O/B/A/F/G/K/M), ranging from blue-white supergiants to orange giants to red dwarfs.

The result is a scientifically accurate, visually stunning star map you can generate in seconds, customize completely, and download at any resolution — for free.

---

## Features

- **Accurate Astronomical Calculations** — Real Julian Day, GMST, LST, and equatorial-to-horizontal coordinate transforms (Meeus algorithm). Stars appear where they actually were.
- **170+ Named Stars** — Curated catalog with proper names, accurate RA/Dec, visual magnitudes, and spectral classes from the Yale Bright Star Catalogue.
- **Spectral Star Colors** — Stars are tinted by type: O (blue-violet), B (blue-white), A (white), F (warm white), G (yellow), K (orange), M (red-orange). Bright stars have atmospheric glow and diffraction spikes.
- **21 Constellation Asterisms** — Orion, Ursa Major/Minor, Cassiopeia, Scorpius, Cygnus, Leo, Sagittarius, Gemini, Taurus, Auriga, Perseus, Boötes, Virgo, Lyra, Aquila, Hercules, Andromeda, Pegasus, Ophiuchus, Canis Major, and more — each drawn with historically standard line patterns.
- **4 Color Themes** — Deep Navy (midnight blue), Warm Sepia (amber astronomical), Aurora (emerald night), and Minimal (clean light mode).
- **City Geocoding** — Type any city name; the Open-Meteo free geocoding API resolves it to precise coordinates instantly.
- **Adjustable Star Limit** — Slider from magnitude 2 (only brightest visible stars) to 6 (very faint, dense sky). Real-time canvas re-render.
- **Personalized Text** — Custom title ("The night we met") and subtitle below the map, or let it auto-format date + coordinates.
- **High-Res PNG Export** — Downloads a crisp 1200×1200 render regardless of your screen size. Suitable for printing at 8×8 inches at 150 DPI.
- **Shareable URL** — All settings encoded into query params; paste the link and anyone sees your exact map.
- **Orthographic Projection** — Zenith at center, horizon at edge, north at top — the classic planisphere view astronomers use.
- **Glassmorphism UI** — Frosted-glass control panel with smooth Framer Motion slide-in animation and micro-interaction toggles.

---

## Tech Stack

| Technology | Purpose | Why Chosen |
|---|---|---|
| **TypeScript 5.4 (strict)** | Full-stack language | Type-safe astronomy math, zero runtime surprises |
| **React 18.3** | UI framework | Hooks for reactive settings → re-render pipeline |
| **Vite 5.2** | Build tool | Sub-3s builds, instant HMR during development |
| **Tailwind CSS 3.4** | Styling | Utility-first, dark-mode-first, zero CSS files needed |
| **Framer Motion 11** | Animations | Panel slide, theme selection, toast notifications |
| **Canvas 2D API** | Star rendering | No WebGL needed — fast 2D canvas is perfect for 2D star charts |
| **Open-Meteo Geocoding** | City search | Free, no API key, CORS-enabled, returns lat/lon |
| **Vitest 1.6** | Unit testing | Vite-native, instant, no separate config needed |
| **Nginx (Docker)** | Production serving | Static site with proper SPA fallback and caching headers |

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         Browser                                  │
│  ┌──────────────────┐         ┌──────────────────────────────┐  │
│  │  Control Panel   │         │        Star Map Canvas        │  │
│  │  (React/Framer)  │ settings│   Canvas 2D API renderer     │  │
│  │                  │────────▶│                              │  │
│  │  • Date/time     │         │  1. computeStarPosition()    │  │
│  │  • City search   │         │     - julianDay()            │  │
│  │  • Theme picker  │         │     - localSiderealTime()    │  │
│  │  • Toggles       │         │     - equatorialToAltAz()    │  │
│  │  • Text fields   │         │     - projectToCanvas()      │  │
│  └──────────────────┘         │                              │  │
│          │                    │  2. drawStars()              │  │
│          │ city query         │     - spectral color/glow    │  │
│          ▼                    │     - magnitude sizing       │  │
│  ┌───────────────────┐        │                              │  │
│  │  Open-Meteo API   │        │  3. drawConstellationLines() │  │
│  │  (geocoding)      │        │     - dashed polylines       │  │
│  └───────────────────┘        │                              │  │
│                               │  4. drawBorder/Compass/Title │  │
│                               └──────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

**Data flow:**
1. User changes any setting → React state update → `useEffect` triggers `renderStarMap()`
2. `renderStarMap()` calls `localSiderealTime(date, longitude)` → LST in hours
3. For each star: `computeStarPosition(ra, dec, lst, lat, radius)` → `{x, y, alt}`
4. Stars projected with orthographic projection; clipped to circular horizon boundary
5. Canvas `toDataURL()` used for PNG export

---

## Project Structure

```
sky-moment/
├── index.html                    # Entry point with Google Fonts
├── package.json                  # Dependencies and scripts
├── tsconfig.json                 # Strict TypeScript config
├── vite.config.ts                # Vite + Vitest config
├── tailwind.config.js            # Extended cosmos color palette
├── postcss.config.js             # Autoprefixer config
├── eslint.config.js              # ESLint with React Hooks rules
├── .prettierrc                   # Code formatting config
├── .env.example                  # Environment variable documentation
├── .gitignore                    # Standard ignores
├── Dockerfile                    # Multi-stage: deps → build → nginx
├── docker-compose.yml            # Production: port 3000
├── docker-compose.dev.yml        # Dev with volume mount + hot reload
├── nginx.conf                    # SPA routing + gzip + cache headers
│
├── src/
│   ├── main.tsx                  # React root mount
│   ├── App.tsx                   # Layout: panel + canvas + toast
│   ├── index.css                 # Tailwind base + custom utilities
│   │
│   ├── types/
│   │   └── index.ts              # All shared TypeScript interfaces
│   │                             # (StarData, MapSettings, ThemeColors, etc.)
│   │
│   ├── data/
│   │   ├── stars.ts              # 170+ star catalog (RA, Dec, mag, sp, name, con)
│   │   └── constellations.ts     # 21 constellation asterisms as [ra,dec] polylines
│   │
│   ├── lib/
│   │   ├── astronomy.ts          # Core coordinate math (julianDay, LST, AltAz, etc.)
│   │   └── renderer.ts           # Canvas rendering engine (all draw* functions)
│   │
│   └── components/
│       ├── StarMap.tsx           # Canvas + export/share buttons
│       ├── Controls.tsx          # Full left-panel form
│       └── LocationInput.tsx     # City autocomplete with Open-Meteo geocoding
│
└── tests/
    ├── astronomy.test.ts         # 26 tests for all astronomy functions
    ├── stars.test.ts             # 16 tests for star catalog integrity
    └── constellations.test.ts    # 10 tests for constellation data validity
```

---

## Quick Start (Docker)

```bash
git clone https://github.com/AgastyaTeja1/project-2026-05-12-sky-moment.git
cd project-2026-05-12-sky-moment
cp .env.example .env
docker-compose up -d
```

Open [http://localhost:3000](http://localhost:3000) — the star map loads instantly, no database or API keys needed.

---

## Local Dev Setup

### Prerequisites
- Node.js 20+
- npm 9+

### Install & Run

```bash
# Clone
git clone https://github.com/AgastyaTeja1/project-2026-05-12-sky-moment.git
cd project-2026-05-12-sky-moment

# Install dependencies
npm install

# Start dev server with hot reload
npm run dev
# → http://localhost:5173
```

### Build for Production

```bash
npm run build
# Output in dist/ — pure static files, serve with any web server
```

### Run Tests

```bash
npm test
# 52 tests across 3 suites — runs in ~700ms
```

### Lint & Format

```bash
npm run lint      # ESLint with TypeScript rules
npm run format    # Prettier formatting
```

### Dev with Docker (hot reload)

```bash
docker-compose -f docker-compose.dev.yml up
# → http://localhost:5173 with volume-mounted source
```

---

## Environment Variables

| Variable | Required | Default | Description | Example |
|---|---|---|---|---|
| `VITE_APP_TITLE` | No | `Sky Moment` | Browser tab title | `My Star Maps` |
| `VITE_APP_URL` | No | `http://localhost:5173` | Base URL for share links | `https://skymoment.app` |

No API keys required. The app uses the Open-Meteo geocoding API which is free and open.

---

## API / Data Reference

### Astronomical Functions (`src/lib/astronomy.ts`)

| Function | Signature | Description |
|---|---|---|
| `julianDay` | `(date: Date) → number` | Julian Day Number using Meeus algorithm |
| `greenwichMeanSiderealTime` | `(jd: number) → number` | GMST in decimal hours |
| `localSiderealTime` | `(date: Date, lon: number) → number` | LST in decimal hours |
| `equatorialToAltAz` | `(raDeg, decDeg, lstDeg, latDeg) → {alt, az}` | Equatorial → Horizontal coords |
| `projectToCanvas` | `(alt, az, radius) → {x, y}` | Orthographic projection to 2D |
| `computeStarPosition` | `(ra, dec, lst, lat, r) → {x, y, alt} \| null` | Full pipeline per star |
| `angularSeparation` | `(ra1, dec1, ra2, dec2) → number` | Great-circle distance in degrees |
| `magToOpacity` | `(mag, limitMag) → number` | Brightness-to-opacity mapping |
| `formatCoords` | `(lat, lon) → string` | `"40.71°N, 74.01°W"` formatting |
| `formatDate` | `(date) → string` | `"July 4, 2024"` formatting |

### Coordinate Transform (Mathematical Detail)

```
1. Hour Angle:  HA = LST - RA  (in degrees)

2. Altitude:
   sin(alt) = sin(dec)·sin(lat) + cos(dec)·cos(lat)·cos(HA)

3. Azimuth:
   cos(az) = [sin(dec) - sin(alt)·sin(lat)] / [cos(alt)·cos(lat)]
   if sin(HA) > 0: az = 360° - az

4. Orthographic projection:
   r = R · sin(90° - alt)   // zenith angle
   x = r · sin(az)
   y = -r · cos(az)          // y flipped (screen coords)
```

---

## Star Catalog

The catalog in `src/data/stars.ts` contains 170+ stars from the Yale Bright Star Catalogue (BSC5), covering all naked-eye stars and key constellation anchor points.

### Schema

```typescript
interface StarData {
  id: number        // sequential index
  ra: number        // right ascension (decimal hours, 0–24)
  dec: number       // declination (decimal degrees, –90 to +90)
  mag: number       // apparent visual magnitude
  sp: SpectralClass // 'O'|'B'|'A'|'F'|'G'|'K'|'M'
  name?: string     // proper name (for ~80 brightest named stars)
  con: string       // constellation abbreviation (e.g. 'Ori', 'UMa')
}
```

### Spectral Class → Color Mapping

| Class | Color | Examples |
|---|---|---|
| O | `#9bb0ff` (blue-violet) | — (none in catalog, very rare) |
| B | `#aabfff` (blue-white) | Rigel, Spica, Achernar |
| A | `#ffffff` (white) | Sirius, Vega, Deneb, Altair |
| F | `#fff4e0` (warm white) | Canopus, Procyon, Polaris |
| G | `#ffd966` (yellow) | Capella, Alpha Centauri |
| K | `#ffb347` (orange) | Arcturus, Aldebaran, Pollux |
| M | `#ff6b35` (red-orange) | Betelgeuse, Antares, Gacrux |

---

## Constellation Data

Constellations in `src/data/constellations.ts` are defined as arrays of `ConstellationLine` segments:

```typescript
interface ConstellationLine {
  from: readonly [number, number]  // [ra_hours, dec_degrees]
  to: readonly [number, number]
}

interface Constellation {
  abbr: string           // IAU abbreviation
  name: string           // Full name
  lines: ConstellationLine[]
  labelPos: readonly [number, number]  // label center [ra, dec]
}
```

The 21 implemented constellations span all major sky regions visible from mid-northern latitudes:

**Northern sky:** Ursa Major, Ursa Minor, Cassiopeia, Perseus, Auriga, Cygnus, Lyra, Hercules, Andromeda, Pegasus, Ophiuchus

**Equatorial belt:** Orion, Gemini, Taurus, Leo, Virgo, Aquila, Boötes

**Southern sky:** Scorpius, Sagittarius, Canis Major

---

## Design System

### Color Themes

| Theme | Background | Accent | Best For |
|---|---|---|---|
| Deep Navy | `#020714` | `#3a6fd8` | Classic astronomical |
| Warm Sepia | `#120a00` | `#c8943a` | Vintage/gift |
| Aurora | `#030d0a` | `#30d5a0` | Modern emerald |
| Minimal | `#f5f5f0` | `#333344` | Print/light backgrounds |

### Design Trends Implemented

1. **Glassmorphism** — `backdrop-blur-md bg-white/5 border border-white/10` control panel; frosted glass dropdowns in city autocomplete
2. **Motion UI** — Framer Motion spring animation for panel slide (`stiffness: 300, damping: 30`), AnimatePresence for toast and autocomplete dropdown, layout animation for theme-check indicator
3. **Micro-interactions** — Toggle switches with spring-animated thumb, `active:scale-95` on all buttons, `whileHover/whileTap` on theme cards and action buttons
4. **Gradient accents** — Radial gradient background that changes per theme, star glow radial gradients, border glow halo ring
5. **Skeleton/loading states** — Spinning ring indicator on city search input while geocoding
6. **Neubrutalism elements** — Strong compass text, bold Playfair Display italic title font, high-contrast star labels

### Typography

- **Display/Title**: Playfair Display (serif, italic) — map title
- **UI**: Inter (sans-serif) — all controls, labels, star names
- **Monospace**: JetBrains Mono — coordinate inputs

---

## Performance

- **Canvas re-render**: <16ms for 170 stars + 21 constellation sets at 60fps (single rAF is not even needed — instant synchronous render)
- **Bundle size**: 295 KB JS / 96 KB gzip — includes React + Framer Motion
- **No network required** at render time — all star/constellation data is bundled
- **Geocoding**: Only network request; debounced at 350ms, cached by browser
- **PNG export**: Synchronous Canvas `toDataURL()` — no server round trip
- **Vite build**: 2.4s cold build, <100ms HMR updates

---

## Security

- **No server** — fully static SPA; no authentication, no database, no secrets
- **API boundary**: Only outbound fetch is to `geocoding-api.open-meteo.com` (read-only, CORS-enabled)
- **Input validation**: Latitude clamped `-90..90`, longitude `-180..180`, magnitude `2..6`, text inputs have `maxLength`
- **No user data stored** — nothing persisted beyond browser memory; share URLs use query params only
- **Security headers** (Nginx): `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`
- **CSP-friendly**: No `eval`, no inline scripts beyond React hydration

---

## Known Limitations

- **No precession correction** — Uses J2000.0 coordinates without precessing to the observation epoch (error < 1° for dates 1900–2100)
- **No refraction** — Atmospheric refraction can shift stars near the horizon by up to 0.5°
- **No proper motion** — Very fast-moving nearby stars (Barnard's Star, etc.) will be slightly off for observations far from 2000
- **~170 catalog stars** — Very faint stars (mag > 5.5) are not included; the sky will look sparser than real life
- **No Moon or planets** — Current version shows stars only
- **No DST handling** — Time input is always UTC; users must convert local time to UTC manually

---

## Deployment

### Railway

```bash
railway login
railway new sky-moment
railway up
```

### Fly.io

```bash
fly launch --image $(docker build -q .)
fly deploy
```

### DigitalOcean App Platform

Push to GitHub → Create App → Select repo → Auto-detected as Docker → Deploy.

### VPS (nginx)

```bash
npm run build
scp -r dist/ user@server:/var/www/sky-moment/
# Configure nginx to serve dist/ with try_files for SPA routing
```

---

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/my-feature`
3. Make your changes with tests: `npm test`
4. Ensure build passes: `npm run build`
5. Submit a PR with a clear description

**Coding standards:**
- TypeScript strict mode — no `any`, no `!` non-null assertions without good reason
- All astronomy functions must have unit tests
- Keep star catalog data in compact array format for readability
- Follow existing Prettier config (single quotes, no semicolons, 100 char width)

---

## License

MIT © 2026 AgastyaTeja1

The star catalog data is derived from the Yale Bright Star Catalogue (BSC5), which is in the public domain.
