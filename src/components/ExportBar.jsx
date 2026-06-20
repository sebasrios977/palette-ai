function slugify(text) {
  return (text || 'palette')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  link.click()
  URL.revokeObjectURL(url)
}

function buildCss(colors) {
  const lines = colors.map(
    (c, i) => `  --color-${c.role || `swatch-${i + 1}`}: ${c.hex}; /* ${c.name} */`
  )
  return `:root {\n${lines.join('\n')}\n}\n`
}

/**
 * @param {{ paletteName: string, colors: { hex: string, name: string, role: string }[] }} props
 */
export default function ExportBar({ paletteName, colors }) {
  const disabled = !colors.length
  const slug = slugify(paletteName)

  function exportCss() {
    downloadFile(`${slug}.css`, buildCss(colors), 'text/css')
  }

  function exportJson() {
    const payload = { palette_name: paletteName, colors }
    downloadFile(`${slug}.json`, JSON.stringify(payload, null, 2), 'application/json')
  }

  return (
    <div className="flex gap-3">
      <button
        type="button"
        onClick={exportCss}
        disabled={disabled}
        className="flex items-center gap-2 text-sm border border-border rounded-xl px-4 py-3 text-mid hover:border-mid hover:text-ink transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <path d="M14 2v6h6" />
        </svg>
        CSS vars
      </button>
      <button
        type="button"
        onClick={exportJson}
        disabled={disabled}
        className="flex items-center gap-2 text-sm border border-border rounded-xl px-4 py-3 text-mid hover:border-mid hover:text-ink transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
        JSON
      </button>
    </div>
  )
}
