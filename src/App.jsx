import Sidebar from './components/Sidebar'
import PaletteStrip from './components/PaletteStrip'
import SwatchCard from './components/SwatchCard'
import LivePreview from './components/LivePreview'
import ExportBar from './components/ExportBar'
import { usePalette } from './hooks/usePalette'

function App() {
  const {
    paletteName,
    colors,
    loading,
    error,
    generate,
    toggleLock,
    history,
    loadFromHistory,
  } = usePalette()

  return (
    <div className="min-h-screen bg-paper text-ink font-body flex flex-col lg:flex-row">
      <Sidebar onGenerate={generate} loading={loading} />

      <main className="flex-1 px-6 lg:px-12 py-10 flex flex-col gap-10">
        {paletteName && (
          <header className="flex items-center justify-between flex-wrap gap-4">
            <h2 className="font-head text-2xl font-bold text-ink">{paletteName}</h2>
          </header>
        )}

        {error && (
          <div className="border border-red-900/40 bg-red-950/40 text-red-300 text-sm rounded px-4 py-3">
            {error}
          </div>
        )}

        <PaletteStrip colors={colors} loading={loading} />

        {colors.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {colors.map((color) => (
              <SwatchCard key={color.id} color={color} onToggleLock={toggleLock} />
            ))}
          </div>
        )}

        <LivePreview colors={colors} />

        <ExportBar paletteName={paletteName} colors={colors} />

        {history.length > 0 && (
          <section>
            <div className="font-mono text-[11px] uppercase tracking-wide text-muted mb-3">
              // history
            </div>
            <div className="flex flex-wrap gap-3">
              {history.map((entry) => (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() => loadFromHistory(entry.id)}
                  className="flex border border-border rounded overflow-hidden hover:border-mid transition-colors"
                  title={entry.palette_name}
                >
                  {entry.colors.slice(0, 5).map((c) => (
                    <span
                      key={c.id}
                      className="w-6 h-8"
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </button>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}

export default App
