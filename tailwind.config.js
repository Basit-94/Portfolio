/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        stonebg: '#e8e4e0',
        stoneink: '#1a1818',
        stonemuted: '#857878',
        stonesurface: '#ded8d4',
        stoneline: '#d5cdca',
        brass: '#d4b475',
        door: {
          navy: '#22304a',
          plum: '#4a3540',
          sage: '#7a8670',
          terra: '#a4552c',
          secret: '#262523',
        },
      },
      fontFamily: {
        sans: ['Onest', 'ui-sans-serif', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
