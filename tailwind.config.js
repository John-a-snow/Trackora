/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#FDFBF7',
          100: '#FAF6EE',
          200: '#F4ECE0',
          300: '#E9DEC9',
          DEFAULT: '#F7F4EB',
        },
        rail: {
          dark: '#18181B',
          charcoal: '#242426',
          crimson: '#DC2626',
          amber: '#F59E0B',
          gold: '#EAB308',
          green: '#16A34A',
          teal: '#0D9488',
          blue: '#1D4ED8',
          navy: '#1E293B',
          yellow: '#FACC15',
        }
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', '"Space Mono"', 'monospace'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        ticket: ['"Courier Prime"', 'Courier', 'monospace'],
      },
      boxShadow: {
        'brutal-sm': '2px 2px 0px #18181B',
        'brutal': '4px 4px 0px #18181B',
        'brutal-lg': '6px 6px 0px #18181B',
        'brutal-xl': '8px 8px 0px #18181B',
        'brutal-red': '4px 4px 0px #DC2626',
        'brutal-amber': '4px 4px 0px #F59E0B',
      }
    },
  },
  plugins: [],
}