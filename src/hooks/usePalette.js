import { useCallback, useState } from 'react'
import { generatePalette } from '../services/gemini'

const HISTORY_KEY = 'palette-history'
const HISTORY_LIMIT = 5

function loadHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveHistory(history) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history))
}

let idCounter = 0
function withIds(colors) {
  return colors.map((c) => ({ ...c, id: `${Date.now()}-${idCounter++}`, locked: false }))
}

/**
 * @typedef {{ id: string, hex: string, name: string, role: string, locked: boolean }} PaletteColor
 */

/**
 * Owns palette generation state: current palette, loading/error state,
 * per-color locking and a localStorage-backed history of the last generations.
 */
export function usePalette() {
  const [paletteName, setPaletteName] = useState('')
  const [colors, setColors] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [history, setHistory] = useState(loadHistory)

  const generate = useCallback(
    async ({ prompt, moods, count, style }) => {
      setLoading(true)
      setError(null)
      try {
        const lockedColors = colors.filter((c) => c.locked)
        const result = await generatePalette({ prompt, moods, count, style, lockedColors })
        const newColors = withIds(result.colors).map((c) => {
          const lockedMatch = lockedColors.find((l) => l.hex === c.hex)
          return lockedMatch ? { ...c, locked: true } : c
        })

        setPaletteName(result.palette_name)
        setColors(newColors)

        const entry = {
          id: `${Date.now()}`,
          palette_name: result.palette_name,
          colors: newColors,
        }
        setHistory((prev) => {
          const next = [entry, ...prev].slice(0, HISTORY_LIMIT)
          saveHistory(next)
          return next
        })
      } catch (err) {
        setError(err.message || 'Could not generate the palette')
      } finally {
        setLoading(false)
      }
    },
    [colors]
  )

  const toggleLock = useCallback((id) => {
    setColors((prev) => prev.map((c) => (c.id === id ? { ...c, locked: !c.locked } : c)))
  }, [])

  const loadFromHistory = useCallback(
    (entryId) => {
      const entry = history.find((h) => h.id === entryId)
      if (entry) {
        setPaletteName(entry.palette_name)
        setColors(entry.colors)
      }
    },
    [history]
  )

  return {
    paletteName,
    colors,
    loading,
    error,
    generate,
    toggleLock,
    history,
    loadFromHistory,
  }
}
