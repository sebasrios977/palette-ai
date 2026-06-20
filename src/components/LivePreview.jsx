import { useEffect, useRef } from 'react'
import { getReadableTextColor } from '../utils/contrast'

const ROLE_FALLBACKS = {
  background: '#fafaf8',
  surface: '#ffffff',
  primary: '#1d4ed8',
  accent: '#93c5fd',
  text: '#1a1917',
}

function pickRole(colors, role, fallbackIndex) {
  const match = colors.find((c) => c.role === role)
  if (match) return match.hex
  if (colors[fallbackIndex]) return colors[fallbackIndex].hex
  return ROLE_FALLBACKS[role]
}

/**
 * @param {{ colors: { hex: string, role: string }[] }} props
 */
export default function LivePreview({ colors }) {
  const containerRef = useRef(null)

  const vars = {
    '--color-background': pickRole(colors, 'background', 0),
    '--color-surface': pickRole(colors, 'surface', 1),
    '--color-primary': pickRole(colors, 'primary', 2),
    '--color-accent': pickRole(colors, 'accent', 3),
    '--color-text': pickRole(colors, 'text', 4),
  }

  useEffect(() => {
    const node = containerRef.current
    if (!node) return
    Object.entries(vars).forEach(([key, value]) => {
      node.style.setProperty(key, value)
    })
  }, [colors])

  const primaryText = getReadableTextColor(vars['--color-primary'])

  return (
    <div ref={containerRef} style={vars} className="rounded-2xl border border-border bg-off p-5">
      <div className="font-mono text-[11px] uppercase tracking-wide text-mid mb-4">
        Live UI preview
      </div>
      <div
        className="rounded-xl p-8 transition-colors"
        style={{ backgroundColor: 'var(--color-background)' }}
      >
        <div
          className="rounded-lg p-6 max-w-sm border border-black/5 shadow-sm transition-colors"
          style={{ backgroundColor: 'var(--color-surface)', color: 'var(--color-text)' }}
        >
          <span
            className="inline-block text-[11px] font-mono uppercase tracking-wide rounded px-2 py-1 mb-4"
            style={{ backgroundColor: 'var(--color-accent)', color: getReadableTextColor(vars['--color-accent']) }}
          >
            New
          </span>
          <h3 className="font-head text-xl font-bold mb-2">Plan Studio</h3>
          <p className="text-sm opacity-70 mb-6">
            A quick look at how your palette would look applied to a real interface.
          </p>
          <button
            type="button"
            className="w-full rounded py-2.5 text-sm font-medium transition-colors"
            style={{ backgroundColor: 'var(--color-primary)', color: primaryText }}
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  )
}
