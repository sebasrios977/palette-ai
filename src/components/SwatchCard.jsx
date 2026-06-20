import { useClipboard } from '../hooks/useClipboard'

/**
 * @param {{ color: { id: string, hex: string, name: string, role: string, locked: boolean }, onToggleLock: (id: string) => void }} props
 */
export default function SwatchCard({ color, onToggleLock }) {
  const { copied, copy } = useClipboard()

  return (
    <div className="rounded-2xl overflow-hidden bg-off">
      <div className="relative h-28" style={{ backgroundColor: color.hex }}>
        <button
          type="button"
          onClick={() => onToggleLock(color.id)}
          title={color.locked ? 'Unlock color' : 'Lock color when regenerating'}
          className={`absolute top-2 right-2 w-7 h-7 rounded flex items-center justify-center text-white transition-opacity ${
            color.locked ? 'bg-black/30 opacity-100' : 'bg-black/30 opacity-0 hover:opacity-100'
          }`}
        >
          {color.locked ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 1a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-1V6a5 5 0 0 0-5-5zm-3 8V6a3 3 0 0 1 6 0v3z" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18 8h-1V6a5 5 0 0 0-9.9-1l1.97.39A3 3 0 0 1 15 6v2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2z" />
            </svg>
          )}
        </button>
      </div>

      <div className="px-3 py-3">
        <p className="font-head text-sm font-semibold text-ink truncate">{color.name}</p>
        <button
          type="button"
          onClick={() => copy(color.hex)}
          className="flex items-center gap-1.5 text-xs font-mono text-muted hover:text-ink transition-colors"
        >
          <span>{color.hex}</span>
          {copied ? (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M20 6 9 17l-5-5" />
            </svg>
          ) : (
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="9" y="9" width="11" height="11" rx="2" />
              <path d="M5 15V5a2 2 0 0 1 2-2h10" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}
