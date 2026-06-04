import type { Config } from 'tailwindcss'

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sand: '#E8DCC8',
        clay: '#C4956A',
        bark: '#7A5C3E',
        soil: '#4A3728',
        moss: '#6B7B4F',
        stone: '#9E9488',
        cream: '#F5EFE6',
        terracotta: '#B85C38',
        parchment: '#DDD0BC',
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        mono: ['IBM Plex Mono', 'monospace'],
        body: ['Lora', 'serif'],
      },
      screens: {
        mobile: { max: '767px' },
      },
    },
  },
  plugins: [],
} satisfies Config

