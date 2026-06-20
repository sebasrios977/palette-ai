/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#0b0b0b',
        sidebar: '#161616',
        off: '#1e1e1e',
        border: '#2e2e2e',
        muted: '#6f6f6c',
        ink: '#f3f2ef',
        mid: '#9c9b97',
        accent: '#60a5fa',
        'accent-light': '#1e2a3d',
        'accent-mid': '#93c5fd',
      },
      fontFamily: {
        head: ['"Playfair Display"', 'serif'],
        body: ['"DM Sans"', 'sans-serif'],
        mono: ['"DM Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
}
