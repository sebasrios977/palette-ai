import { useState } from 'react'

const MOODS = ['Warm', 'Cool', 'Bold', 'Minimal', 'Playful', 'Nature', 'Dark', 'Elegant']
const STYLES = ['Analogous', 'Complementary', 'Triadic']
const MAX_COLORS = 8
const MIN_COLORS = 3

/**
 * @param {{ onGenerate: (params: { prompt: string, moods: string[], count: number, style: string }) => void, loading: boolean }} props
 */
export default function Sidebar({ onGenerate, loading }) {
  const [prompt, setPrompt] = useState('')
  const [moods, setMoods] = useState([])
  const [count, setCount] = useState(5)
  const [style, setStyle] = useState('Analogous')

  function toggleMood(mood) {
    setMoods((prev) =>
      prev.includes(mood) ? prev.filter((m) => m !== mood) : [...prev, mood]
    )
  }

  function handleSubmit(e) {
    e.preventDefault()
    onGenerate({ prompt, moods, count, style })
  }

  return (
    <aside className="w-full lg:w-[360px] shrink-0 border-r border-border bg-sidebar px-8 py-10 flex flex-col gap-10">
      <form onSubmit={handleSubmit} className="flex flex-col gap-8">
        <div>
          <label className="block font-mono text-[11px] uppercase tracking-wide text-mid mb-2" htmlFor="prompt">
            Description (optional)
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="A luxury skincare brand — clean, soft, warm beige tones with a touch of gold"
            rows={4}
            className="w-full bg-off border border-border rounded-lg text-sm text-ink px-3 py-2.5 outline-none focus:border-mid transition-colors resize-none placeholder:text-muted"
          />
        </div>

        <div>
          <span className="block font-mono text-[11px] uppercase tracking-wide text-mid mb-3">
            Mood tags
          </span>
          <div className="flex flex-wrap gap-2">
            {MOODS.map((mood) => {
              const active = moods.includes(mood)
              return (
                <button
                  key={mood}
                  type="button"
                  onClick={() => toggleMood(mood)}
                  className={`text-sm px-4 py-1.5 rounded-full border transition-colors ${
                    active
                      ? 'bg-ink text-paper border-ink'
                      : 'bg-transparent text-mid border-border hover:border-mid hover:text-ink'
                  }`}
                >
                  {mood}
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <span className="block font-mono text-[11px] uppercase tracking-wide text-mid mb-3">
            NUMBER OF COLORS
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setCount((c) => Math.max(MIN_COLORS, c - 1))}
              className="w-9 h-9 rounded-lg border border-border text-ink flex items-center justify-center hover:border-mid transition-colors"
            >
              −
            </button>
            <span className="w-6 text-center text-ink font-medium">{count}</span>
            <button
              type="button"
              onClick={() => setCount((c) => Math.min(MAX_COLORS, c + 1))}
              className="w-9 h-9 rounded-lg border border-border text-ink flex items-center justify-center hover:border-mid transition-colors"
            >
              +
            </button>
            <span className="text-xs text-muted ml-1">max {MAX_COLORS}</span>
          </div>
        </div>

        <div>
          <span className="block font-mono text-[11px] uppercase tracking-wide text-mid mb-3">
            Style
          </span>
          <div className="flex flex-wrap gap-2">
            {STYLES.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setStyle(s)}
                className={`text-sm px-4 py-1.5 rounded-full border transition-colors ${
                  style === s
                    ? 'bg-ink text-paper border-ink'
                    : 'bg-transparent text-mid border-border hover:border-mid hover:text-ink'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="flex items-center justify-center gap-2 border border-border text-ink text-sm font-medium py-3 rounded-lg transition-colors hover:border-mid disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <span aria-hidden="true">✦</span>
          {loading ? 'Generating…' : 'Generate palette'}
        </button>
      </form>
    </aside>
  )
}
