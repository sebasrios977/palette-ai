# AI Color Palette Generator

Frontend portfolio project: a color palette generator powered by the Gemini API. Describe a mood or brand in plain text, pick a mood tag, harmony style and color count, and get a generated palette with poetic color names, hex values, and a live UI preview.

## Stack

- **React 19 + Vite** — app shell and dev tooling
- **Tailwind CSS v3** — styling, dark theme
- **Google Gemini API** (`@google/genai`, model `gemini-2.5-flash`) — palette generation
- Plain JS (no TypeScript), `useState`/`useReducer` only (no Redux/Zustand), no color-math libraries (contrast is computed manually)

## Features

- Free-text prompt + mood tags (Warm, Cool, Bold, Minimal, Playful, Nature, Dark, Elegant)
- Color count (3–8) and harmony style (Analogous / Complementary / Triadic)
- Gemini call constrained to strict JSON output via a system instruction (no markdown/backticks)
- Hero palette strip with a skeleton loader while generating
- Per-color swatch cards: poetic name, hex value, copy-to-clipboard (with check feedback), lock toggle to keep a color fixed across regenerations
- Live UI preview that updates CSS custom properties on the DOM in real time as the palette changes
- Export to CSS variables and JSON (file download)
- History of the last 5 generated palettes, persisted in `localStorage`
- Inline error messages (no `alert()`); parameters never auto-regenerate — only the Generate button triggers a new call

## Project structure

```
src/
  components/
    Sidebar.jsx         # Prompt input, mood tags, count/style controls, Generate button
    PaletteStrip.jsx     # Hero strip of generated colors + skeleton loader
    SwatchCard.jsx        # Individual color card: name, hex, copy, lock
    LivePreview.jsx       # Mock UI card driven by CSS custom properties
    ExportBar.jsx         # CSS / JSON export buttons
  hooks/
    usePalette.js         # Generation state, locking, localStorage history
    useClipboard.js        # Copy-to-clipboard with timed feedback
  services/
    gemini.js              # Gemini API call + JSON contract
  utils/
    contrast.js             # WCAG contrast ratio helper (no external libs)
  App.jsx
```

## Setup

```bash
npm install
cp .env.example .env   # add your Gemini API key
npm run dev
```

Set your key in `.env`:

```
VITE_GEMINI_API_KEY=your_key_here
```

Get a key at [Google AI Studio](https://aistudio.google.com/apikey). Make sure the **Generative Language API** is enabled for the project tied to the key.

## Scripts

- `npm run dev` — start the dev server
- `npm run build` — production build
- `npm run preview` — preview the production build locally
- `npm run lint` — run ESLint
