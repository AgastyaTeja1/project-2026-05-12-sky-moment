import { useState, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import type { GeoResult } from '../types'

interface LocationInputProps {
  value: string
  onSelect: (result: GeoResult) => void
}

export default function LocationInput({ value, onSelect }: LocationInputProps) {
  const [query, setQuery] = useState(value)
  const [results, setResults] = useState<GeoResult[]>([])
  const [loading, setLoading] = useState(false)
  const [open, setOpen] = useState(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const search = useCallback(async (q: string) => {
    if (q.length < 2) {
      setResults([])
      setOpen(false)
      return
    }

    setLoading(true)
    try {
      const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=en&format=json`
      const res = await fetch(url)
      const data = await res.json() as { results?: Array<{
        name: string; latitude: number; longitude: number; country: string; admin1?: string
      }> }

      if (data.results) {
        setResults(data.results.map(r => ({
          name: r.name,
          lat: r.latitude,
          lon: r.longitude,
          country: r.country,
          admin1: r.admin1,
        })))
        setOpen(true)
      } else {
        setResults([])
        setOpen(false)
      }
    } catch {
      setResults([])
    } finally {
      setLoading(false)
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value
    setQuery(val)
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => search(val), 350)
  }

  const handleSelect = (result: GeoResult) => {
    const label = result.admin1
      ? `${result.name}, ${result.admin1}, ${result.country}`
      : `${result.name}, ${result.country}`
    setQuery(label)
    setOpen(false)
    onSelect(result)
  }

  return (
    <div className="relative">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={handleChange}
          onFocus={() => results.length > 0 && setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 200)}
          placeholder="Search city..."
          className="w-full bg-white/5 border border-white/15 rounded-lg px-3 py-2 text-sm
                     text-white placeholder-white/30 focus:outline-none focus:border-blue-400/60
                     focus:bg-white/8 transition-all duration-200"
          aria-label="Search for a city"
          aria-autocomplete="list"
          aria-expanded={open}
        />
        {loading && (
          <div className="absolute right-2 top-1/2 -translate-y-1/2">
            <div className="w-3 h-3 border border-blue-400 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.ul
            initial={{ opacity: 0, y: -4, scaleY: 0.95 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -4, scaleY: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute z-50 top-full mt-1 w-full glass border border-white/15 rounded-lg
                       overflow-hidden shadow-xl shadow-black/40"
            role="listbox"
          >
            {results.map((r, i) => (
              <li key={i} role="option" aria-selected={false}>
                <button
                  onMouseDown={() => handleSelect(r)}
                  className="w-full text-left px-3 py-2.5 text-sm hover:bg-white/10 transition-colors
                             border-b border-white/5 last:border-0 flex flex-col gap-0.5"
                >
                  <span className="text-white font-medium">
                    {r.name}
                    {r.admin1 ? `, ${r.admin1}` : ''}
                  </span>
                  <span className="text-white/40 text-xs">{r.country}</span>
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}
