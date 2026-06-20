import { GoogleGenAI } from '@google/genai'

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY

const SYSTEM_INSTRUCTION = `You are a color palette generator for designers.
Respond ONLY with valid JSON. Never use markdown, never use backticks, never add explanations.
The JSON must match exactly this shape:
{
  "palette_name": "string",
  "colors": [
    { "hex": "#RRGGBB", "name": "poetic name in English", "role": "background | surface | primary | accent | text" }
  ]
}
Every hex value must be a valid 6-digit hex color starting with #.`

/**
 * @typedef {{ hex: string, name: string, role: string }} PaletteColor
 * @typedef {{ palette_name: string, colors: PaletteColor[] }} Palette
 */

/**
 * Generates a color palette using the Gemini API.
 * @param {{ prompt: string, moods: string[], count: number, style: string, lockedColors?: PaletteColor[] }} params
 * @returns {Promise<Palette>}
 */
export async function generatePalette({ prompt, moods, count, style, lockedColors = [] }) {
  if (!API_KEY) {
    throw new Error('Missing VITE_GEMINI_API_KEY in the .env file')
  }

  const ai = new GoogleGenAI({ apiKey: API_KEY })

  const lockedLine = lockedColors.length
    ? `Keep these colors exactly as-is in the output: ${JSON.stringify(lockedColors)}.`
    : ''

  const userPrompt = `
Generate a color palette with exactly ${count} colors.
Color harmony style: ${style}.
Mood tags: ${moods.length ? moods.join(', ') : 'none'}.
Description: ${prompt || 'no specific description provided'}.
${lockedLine}
Return only the JSON object described in the system instruction.
`.trim()

  const result = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: userPrompt,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: 'application/json',
    },
  })
  const text = result.text
  const cleaned = text.replace(/```json|```/g, '').trim()

  let parsed
  try {
    parsed = JSON.parse(cleaned)
  } catch {
    throw new Error('The AI response is not valid JSON')
  }

  if (!parsed?.colors?.length) {
    throw new Error('The AI response does not have the expected format')
  }

  return parsed
}
