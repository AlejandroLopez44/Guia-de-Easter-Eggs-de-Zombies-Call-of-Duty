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
          DEFAULT: '#ff6a00',
          hover: '#ff8c1a',
          light: '#ffb347'
        },
        accent: 'rgb(var(--accent-rgb) / <alpha-value>)',
        accentSec: 'rgb(var(--accent-sec-rgb) / <alpha-value>)'
      }
    }
  },
  plugins: []
}
