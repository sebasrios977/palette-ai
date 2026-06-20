/**
 * Converts a #RRGGBB hex color into relative luminance (WCAG formula).
 * @param {string} hex
 * @returns {number}
 */
function relativeLuminance(hex) {
  const clean = hex.replace('#', '')
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(clean.slice(i, i + 2), 16) / 255)
  const [rl, gl, bl] = [r, g, b].map((c) =>
    c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
  )
  return 0.2126 * rl + 0.7152 * gl + 0.0722 * bl
}

/**
 * WCAG contrast ratio between two hex colors (1 to 21).
 * @param {string} hexA
 * @param {string} hexB
 * @returns {number}
 */
export function getContrastRatio(hexA, hexB) {
  const lumA = relativeLuminance(hexA)
  const lumB = relativeLuminance(hexB)
  const lighter = Math.max(lumA, lumB)
  const darker = Math.min(lumA, lumB)
  return (lighter + 0.05) / (darker + 0.05)
}

/**
 * Picks black or white, whichever yields better contrast against the given background.
 * @param {string} backgroundHex
 * @returns {'#1a1917' | '#fafaf8'}
 */
export function getReadableTextColor(backgroundHex) {
  const contrastWithDark = getContrastRatio(backgroundHex, '#1a1917')
  const contrastWithLight = getContrastRatio(backgroundHex, '#fafaf8')
  return contrastWithDark >= contrastWithLight ? '#1a1917' : '#fafaf8'
}
