/**
 * @param {{ colors: { id: string, hex: string, name: string }[], loading: boolean }} props
 */
export default function PaletteStrip({ colors, loading }) {
  if (loading) {
    return (
      <div className="w-full h-44 rounded-2xl overflow-hidden flex">
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} className="flex-1 bg-off animate-pulse" />
        ))}
      </div>
    )
  }

  if (!colors.length) {
    return (
      <div className="w-full h-44 rounded-2xl border border-dashed border-border flex items-center justify-center">
        <span className="font-mono text-xs text-muted">
          // generate a palette to get started
        </span>
      </div>
    )
  }

  return (
    <div className="w-full h-44 rounded-2xl overflow-hidden flex">
      {colors.map((color) => (
        <div
          key={color.id}
          className="flex-1"
          style={{ backgroundColor: color.hex }}
          title={`${color.name} — ${color.hex}`}
        />
      ))}
    </div>
  )
}
