import { useCallback, useRef, useState } from 'react'

/**
 * Copies text to the clipboard and exposes a transient "copied" flag.
 * @param {number} [timeout=1500]
 */
export function useClipboard(timeout = 1500) {
  const [copied, setCopied] = useState(false)
  const timeoutRef = useRef(null)

  const copy = useCallback(
    (text) => {
      navigator.clipboard.writeText(text).then(() => {
        setCopied(true)
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        timeoutRef.current = setTimeout(() => setCopied(false), timeout)
      })
    },
    [timeout]
  )

  return { copied, copy }
}
