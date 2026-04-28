import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'navy': {
          '950': '#060D17',
          '900': '#0D1B2A',
          '800': '#162236',
          '700': '#1D3557',
        },
        'copper': {
          '500': '#C17D3C',
          '400': '#D4944F',
          '300': '#E8B07A',
        },
        'cream': {
          '100': '#FAF7F2',
          '200': '#F2EDE4',
        },
        'text': {
          'primary': '#1A1A1A',
          'muted': '#6B7280',
          'inverse': '#F5F0E8',
        },
      },
      fontFamily: {
        'display': ['var(--font-playfair)', 'serif'],
        'sans': ['var(--font-dm-sans)', 'sans-serif'],
        'mono': ['var(--font-dm-mono)', 'monospace'],
      },
      spacing: {
        'section-sm': '80px',
        'section-md': '120px',
        'section-lg': '160px',
      },
      animation: {
        'pulse-dots': 'pulse-dots 1.4s infinite',
      },
      keyframes: {
        'pulse-dots': {
          '0%, 60%, 100%': { opacity: '0.3' },
          '30%': { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
