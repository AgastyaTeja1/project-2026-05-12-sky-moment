import { useEffect, useRef, useCallback } from 'react'
import { motion } from 'framer-motion'
import type { MapSettings } from '../types'
import { renderStarMap } from '../lib/renderer'

interface StarMapProps {
  settings: MapSettings
  onExportSuccess: () => void
}

export default function StarMap({ settings, onExportSuccess }: StarMapProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const render = useCallback(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    const dpr = window.devicePixelRatio || 1
    const size = Math.min(container.clientWidth, container.clientHeight)

    canvas.width = size * dpr
    canvas.height = size * dpr
    canvas.style.width = `${size}px`
    canvas.style.height = `${size}px`

    renderStarMap({ settings, canvas, dpr })
  }, [settings])

  useEffect(() => {
    render()
  }, [render])

  useEffect(() => {
    const observer = new ResizeObserver(render)
    if (containerRef.current) observer.observe(containerRef.current)
    return () => observer.disconnect()
  }, [render])

  const handleDownload = useCallback(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    // Render at high-res for export
    const exportCanvas = document.createElement('canvas')
    const size = Math.max(canvas.width, 1200)
    exportCanvas.width = size
    exportCanvas.height = size

    renderStarMap({ settings, canvas: exportCanvas, dpr: 1 })

    const link = document.createElement('a')
    link.download = `sky-moment-${settings.date.toISOString().slice(0, 10)}.png`
    link.href = exportCanvas.toDataURL('image/png')
    link.click()
    onExportSuccess()
  }, [settings, onExportSuccess])

  const handleShare = useCallback(async () => {
    const params = new URLSearchParams({
      lat: settings.latitude.toFixed(4),
      lon: settings.longitude.toFixed(4),
      loc: settings.locationName,
      date: settings.date.toISOString(),
      theme: settings.theme,
      title: settings.title,
      mag: settings.limitMagnitude.toString(),
      con: settings.showConstellations ? '1' : '0',
      cl: settings.showConstellationLabels ? '1' : '0',
      sl: settings.showStarLabels ? '1' : '0',
    })
    const url = `${window.location.origin}${window.location.pathname}?${params.toString()}`
    await navigator.clipboard.writeText(url)
    onExportSuccess()
  }, [settings, onExportSuccess])

  return (
    <motion.div
      ref={containerRef}
      className="relative w-full h-full flex items-center justify-center"
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {/* Canvas */}
      <canvas
        ref={canvasRef}
        className="max-w-full max-h-full rounded-full"
        style={{ boxShadow: '0 0 60px rgba(74, 127, 212, 0.15), 0 0 120px rgba(74, 127, 212, 0.05)' }}
        aria-label={`Star map for ${settings.locationName} on ${settings.date.toLocaleDateString()}`}
        role="img"
      />

      {/* Floating action buttons */}
      <div className="absolute bottom-4 right-4 flex flex-col gap-2">
        <motion.button
          onClick={handleDownload}
          className="glass border border-white/20 rounded-xl px-4 py-2.5 text-sm font-medium
                     text-white/80 hover:text-white hover:bg-white/10 active:scale-95
                     transition-all duration-200 flex items-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          title="Download as PNG"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download
        </motion.button>

        <motion.button
          onClick={handleShare}
          className="glass border border-white/20 rounded-xl px-4 py-2.5 text-sm font-medium
                     text-white/80 hover:text-white hover:bg-white/10 active:scale-95
                     transition-all duration-200 flex items-center gap-2"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.96 }}
          title="Copy shareable link"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
          </svg>
          Share Link
        </motion.button>
      </div>
    </motion.div>
  )
}
