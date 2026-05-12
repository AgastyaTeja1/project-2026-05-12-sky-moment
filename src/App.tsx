import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { MapSettings, MapTheme } from './types'
import StarMap from './components/StarMap'
import Controls from './components/Controls'

const DEFAULT_DATE = new Date()
DEFAULT_DATE.setUTCHours(22, 0, 0, 0)

const DEFAULT_SETTINGS: MapSettings = {
  date: DEFAULT_DATE,
  latitude: 40.7128,
  longitude: -74.006,
  locationName: 'New York, US',
  theme: 'navy',
  showConstellations: true,
  showConstellationLabels: true,
  showStarLabels: true,
  showGrid: false,
  showHorizon: true,
  title: 'My Night Sky',
  subtitle: '',
  limitMagnitude: 5.5,
}

export default function App() {
  const [settings, setSettings] = useState<MapSettings>(DEFAULT_SETTINGS)
  const [panelOpen, setPanelOpen] = useState(true)
  const [exportSuccess, setExportSuccess] = useState(false)

  const updateSettings = useCallback((updates: Partial<MapSettings>) => {
    setSettings(prev => ({ ...prev, ...updates }))
  }, [])

  const handleThemeChange = useCallback((theme: MapTheme) => {
    updateSettings({ theme })
  }, [updateSettings])

  const handleExportSuccess = useCallback(() => {
    setExportSuccess(true)
    setTimeout(() => setExportSuccess(false), 2000)
  }, [])

  return (
    <div className="flex h-screen overflow-hidden bg-cosmos-900 relative">
      {/* Background star field decoration */}
      <div className="absolute inset-0 star-field pointer-events-none opacity-30" />

      {/* Left control panel */}
      <AnimatePresence>
        {panelOpen && (
          <motion.aside
            initial={{ x: -320, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -320, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="w-80 h-full z-20 flex-shrink-0 overflow-y-auto scrollbar-thin"
          >
            <div className="h-full glass border-r border-white/10 flex flex-col">
              {/* Header */}
              <div className="p-5 border-b border-white/10">
                <div className="flex items-center gap-3 mb-1">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-sm">
                    ✦
                  </div>
                  <h1 className="font-display text-lg font-bold text-white">Sky Moment</h1>
                </div>
                <p className="text-xs text-white/50 ml-10">Personalized star maps</p>
              </div>

              {/* Controls */}
              <div className="flex-1 overflow-y-auto scrollbar-thin p-4">
                <Controls
                  settings={settings}
                  onUpdate={updateSettings}
                  onThemeChange={handleThemeChange}
                  onExportSuccess={handleExportSuccess}
                />
              </div>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Panel toggle button */}
      <motion.button
        onClick={() => setPanelOpen(v => !v)}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-30 glass border border-white/20
                   rounded-r-lg px-1 py-4 text-white/70 hover:text-white hover:bg-white/10
                   transition-all duration-200 active:scale-95"
        style={{ left: panelOpen ? '320px' : '0' }}
        animate={{ left: panelOpen ? '320px' : '0' }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        aria-label={panelOpen ? 'Close panel' : 'Open panel'}
      >
        <svg
          className={`w-3 h-5 transition-transform duration-300 ${panelOpen ? '' : 'rotate-180'}`}
          fill="none" viewBox="0 0 12 20" stroke="currentColor" strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 3L3 10l6 7" />
        </svg>
      </motion.button>

      {/* Main star map area */}
      <main className="flex-1 flex items-center justify-center p-6 min-w-0">
        <StarMap
          settings={settings}
          onExportSuccess={handleExportSuccess}
        />
      </main>

      {/* Export success toast */}
      <AnimatePresence>
        {exportSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 glass border border-green-400/30 rounded-xl
                       px-4 py-3 text-green-300 text-sm font-medium flex items-center gap-2 z-50"
          >
            <span className="text-lg">✓</span>
            Star map saved!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
