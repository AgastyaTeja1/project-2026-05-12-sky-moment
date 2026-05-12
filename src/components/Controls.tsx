import { motion } from 'framer-motion'
import type { MapSettings, MapTheme, GeoResult } from '../types'
import LocationInput from './LocationInput'

interface ControlsProps {
  settings: MapSettings
  onUpdate: (updates: Partial<MapSettings>) => void
  onThemeChange: (theme: MapTheme) => void
  onExportSuccess: () => void
}

const THEMES: { id: MapTheme; label: string; bg: string; accent: string }[] = [
  { id: 'navy', label: 'Deep Navy', bg: '#020714', accent: '#3a6fd8' },
  { id: 'sepia', label: 'Warm Sepia', bg: '#120a00', accent: '#c8943a' },
  { id: 'aurora', label: 'Aurora', bg: '#030d0a', accent: '#30d5a0' },
  { id: 'minimal', label: 'Minimal', bg: '#f5f5f0', accent: '#333344' },
]

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h3 className="text-xs font-semibold uppercase tracking-widest text-white/40 mb-3">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  )
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean
  onChange: (v: boolean) => void
}) {
  return (
    <label className="flex items-center justify-between gap-3 cursor-pointer group">
      <span className="text-sm text-white/70 group-hover:text-white/90 transition-colors">{label}</span>
      <button
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative w-9 h-5 rounded-full transition-colors duration-200 flex-shrink-0
                    ${checked ? 'bg-blue-500' : 'bg-white/15'}`}
      >
        <motion.span
          animate={{ x: checked ? 18 : 2 }}
          transition={{ type: 'spring', stiffness: 500, damping: 35 }}
          className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm block"
        />
      </button>
    </label>
  )
}

export default function Controls({
  settings,
  onUpdate,
  onThemeChange,
}: ControlsProps) {
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const [y, m, d] = e.target.value.split('-').map(Number)
    const newDate = new Date(settings.date)
    newDate.setUTCFullYear(y, m - 1, d)
    onUpdate({ date: newDate })
  }

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const [h, min] = e.target.value.split(':').map(Number)
    const newDate = new Date(settings.date)
    newDate.setUTCHours(h, min, 0, 0)
    onUpdate({ date: newDate })
  }

  const handleLocation = (result: GeoResult) => {
    const label = result.admin1
      ? `${result.name}, ${result.country}`
      : `${result.name}, ${result.country}`
    onUpdate({
      latitude: result.lat,
      longitude: result.lon,
      locationName: label,
    })
  }

  const dateValue = settings.date.toISOString().slice(0, 10)
  const timeValue = `${String(settings.date.getUTCHours()).padStart(2, '0')}:${String(settings.date.getUTCMinutes()).padStart(2, '0')}`

  return (
    <div className="space-y-1">
      {/* Date & Time */}
      <Section title="Date & Time">
        <div>
          <label className="block text-xs text-white/50 mb-1.5">Date</label>
          <input
            type="date"
            value={dateValue}
            onChange={handleDateChange}
            className="w-full bg-white/5 border border-white/15 rounded-lg px-3 py-2 text-sm
                       text-white focus:outline-none focus:border-blue-400/60 transition-all"
          />
        </div>
        <div>
          <label className="block text-xs text-white/50 mb-1.5">Time (UTC)</label>
          <input
            type="time"
            value={timeValue}
            onChange={handleTimeChange}
            className="w-full bg-white/5 border border-white/15 rounded-lg px-3 py-2 text-sm
                       text-white focus:outline-none focus:border-blue-400/60 transition-all"
          />
        </div>
      </Section>

      {/* Location */}
      <Section title="Location">
        <div>
          <label className="block text-xs text-white/50 mb-1.5">City</label>
          <LocationInput value={settings.locationName} onSelect={handleLocation} />
        </div>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs text-white/50 mb-1.5">Latitude</label>
            <input
              type="number"
              step="0.0001"
              min="-90"
              max="90"
              value={settings.latitude.toFixed(4)}
              onChange={e => onUpdate({ latitude: parseFloat(e.target.value) || 0 })}
              className="w-full bg-white/5 border border-white/15 rounded-lg px-2.5 py-2 text-sm
                         text-white focus:outline-none focus:border-blue-400/60 transition-all"
            />
          </div>
          <div>
            <label className="block text-xs text-white/50 mb-1.5">Longitude</label>
            <input
              type="number"
              step="0.0001"
              min="-180"
              max="180"
              value={settings.longitude.toFixed(4)}
              onChange={e => onUpdate({ longitude: parseFloat(e.target.value) || 0 })}
              className="w-full bg-white/5 border border-white/15 rounded-lg px-2.5 py-2 text-sm
                         text-white focus:outline-none focus:border-blue-400/60 transition-all"
            />
          </div>
        </div>
      </Section>

      {/* Theme */}
      <Section title="Style">
        <div>
          <label className="block text-xs text-white/50 mb-2">Color Theme</label>
          <div className="grid grid-cols-2 gap-2">
            {THEMES.map(t => (
              <motion.button
                key={t.id}
                onClick={() => onThemeChange(t.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className={`relative rounded-xl overflow-hidden border-2 transition-all duration-200
                             h-14 flex flex-col items-center justify-center gap-1 text-xs font-medium
                             ${settings.theme === t.id
                               ? 'border-white/60 shadow-lg shadow-black/30'
                               : 'border-white/10 hover:border-white/25'}`}
                style={{ background: t.bg }}
                aria-pressed={settings.theme === t.id}
              >
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ background: t.accent, boxShadow: `0 0 8px ${t.accent}` }}
                />
                <span style={{ color: t.id === 'minimal' ? '#333' : '#fff', fontSize: '10px' }}>
                  {t.label}
                </span>
                {settings.theme === t.id && (
                  <motion.div
                    layoutId="theme-check"
                    className="absolute top-1.5 right-1.5 w-3 h-3 rounded-full bg-white/90
                               flex items-center justify-center text-black text-[8px] font-bold"
                  >
                    ✓
                  </motion.div>
                )}
              </motion.button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-xs text-white/50 mb-1.5">
            Star limit (magnitude {settings.limitMagnitude.toFixed(1)})
          </label>
          <input
            type="range"
            min="2"
            max="6"
            step="0.5"
            value={settings.limitMagnitude}
            onChange={e => onUpdate({ limitMagnitude: parseFloat(e.target.value) })}
            className="w-full accent-blue-400"
            aria-label="Maximum star magnitude to display"
          />
          <div className="flex justify-between text-[10px] text-white/30 mt-0.5">
            <span>Fewer/brighter</span>
            <span>More/fainter</span>
          </div>
        </div>
      </Section>

      {/* Layers */}
      <Section title="Layers">
        <Toggle
          label="Constellation lines"
          checked={settings.showConstellations}
          onChange={v => onUpdate({ showConstellations: v })}
        />
        <Toggle
          label="Constellation names"
          checked={settings.showConstellationLabels}
          onChange={v => onUpdate({ showConstellationLabels: v })}
        />
        <Toggle
          label="Star names"
          checked={settings.showStarLabels}
          onChange={v => onUpdate({ showStarLabels: v })}
        />
        <Toggle
          label="Coordinate grid"
          checked={settings.showGrid}
          onChange={v => onUpdate({ showGrid: v })}
        />
      </Section>

      {/* Personalization */}
      <Section title="Personalize">
        <div>
          <label className="block text-xs text-white/50 mb-1.5">Title</label>
          <input
            type="text"
            value={settings.title}
            onChange={e => onUpdate({ title: e.target.value })}
            placeholder="e.g. The night we met"
            maxLength={60}
            className="w-full bg-white/5 border border-white/15 rounded-lg px-3 py-2 text-sm
                       text-white placeholder-white/30 focus:outline-none focus:border-blue-400/60 transition-all"
          />
        </div>
        <div>
          <label className="block text-xs text-white/50 mb-1.5">Subtitle (optional)</label>
          <input
            type="text"
            value={settings.subtitle}
            onChange={e => onUpdate({ subtitle: e.target.value })}
            placeholder="Leave blank for auto date+location"
            maxLength={80}
            className="w-full bg-white/5 border border-white/15 rounded-lg px-3 py-2 text-sm
                       text-white placeholder-white/30 focus:outline-none focus:border-blue-400/60 transition-all"
          />
        </div>
      </Section>

      {/* Preset moments */}
      <Section title="Presets">
        <div className="grid grid-cols-1 gap-2">
          {[
            { label: 'Tonight (NYC)', lat: 40.7128, lon: -74.006, name: 'New York, US' },
            { label: 'Tonight (London)', lat: 51.5074, lon: -0.1278, name: 'London, UK' },
            { label: 'Tonight (Tokyo)', lat: 35.6762, lon: 139.6503, name: 'Tokyo, JP' },
            { label: 'Tonight (Sydney)', lat: -33.8688, lon: 151.2093, name: 'Sydney, AU' },
          ].map(p => (
            <motion.button
              key={p.label}
              onClick={() => {
                const now = new Date()
                now.setUTCHours(22, 0, 0, 0)
                onUpdate({
                  latitude: p.lat,
                  longitude: p.lon,
                  locationName: p.name,
                  date: now,
                  title: 'My Night Sky',
                })
              }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="text-left px-3 py-2 rounded-lg glass-hover border border-white/8
                         text-xs text-white/60 hover:text-white/90 transition-all"
            >
              {p.label}
            </motion.button>
          ))}
        </div>
      </Section>
    </div>
  )
}
