import type { Config } from 'tailwindcss'

const config: Config = {
  // Only apply hover styles on devices that can really hover (mouse/trackpad).
  // Stops "sticky" hover states after a tap on phones and tablets.
  future: { hoverOnlyWhenSupported: true },
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#14213D', soft: '#2A3756', muted: '#4A5470' },
        sun: { DEFAULT: '#F5A623', deep: '#C98200', soft: '#FDEBC8' },
        sage: { DEFAULT: '#4E9A5B', deep: '#3B7B46', soft: '#DDEEDF' },
        blush: { DEFAULT: '#EF5B7B', soft: '#FDE4EA' },
        paper: { DEFAULT: '#FAF6EE', deep: '#F1EBDF' },
        line: '#E6DFCF',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'Georgia', 'serif'],
        sans: ['var(--font-manrope)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        leaf: '0 100% 0 0',
      },
      maxWidth: {
        site: '1320px',
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
      },
    },
  },
  plugins: [],
}

export default config
