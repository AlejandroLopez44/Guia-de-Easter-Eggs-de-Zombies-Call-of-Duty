/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{vue,js,ts,jsx,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Chakra Petch"', '"Cinzel"', 'system-ui', 'sans-serif'],
        kronorium: ['"Cinzel"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      colors: {
        obsidian: '#08090c',
        bunker: '#101217',
        bunkerHover: '#171b22',
        bo3: {
          DEFAULT: 'rgb(var(--bo3-rgb) / <alpha-value>)',
          hover: 'rgb(var(--bo3-hover-rgb) / <alpha-value>)',
          light: 'rgb(var(--bo3-light-rgb) / <alpha-value>)'
        },
        accent: 'rgb(var(--accent-rgb) / <alpha-value>)',
        accentSec: 'rgb(var(--accent-sec-rgb) / <alpha-value>)',
        mapSub: 'rgb(var(--map-subaccent-rgb) / <alpha-value>)'
      }
    }
  },
  plugins: []
}
