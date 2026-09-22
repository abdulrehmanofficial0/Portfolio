/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        base: {
          950: '#0A0C16',
          900: '#0B0E1A',
          800: '#111528',
          700: '#161B33',
        },
        light: {
          50: '#F7F8FC',
          100: '#EEF0FA',
          200: '#E2E5F5',
        },
        neon: {
          blue: '#4F8CFF',
          purple: '#9D5CFF',
          teal: '#38E8C6',
        },
        ink: {
          900: 'rgb(var(--ink-900) / <alpha-value>)',
          400: 'rgb(var(--ink-400) / <alpha-value>)',
          200: 'rgb(var(--ink-200) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'grid-dots': 'radial-gradient(circle, rgba(140,160,255,0.18) 1px, transparent 1px)',
        'glow-radial': 'radial-gradient(circle at 50% 0%, rgba(79,140,255,0.25), transparent 60%)',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.35)',
        neon: '0 0 24px rgba(79,140,255,0.35)',
        'neon-purple': '0 0 24px rgba(157,92,255,0.35)',
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        gradient: 'gradient 8s ease infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
      },
    },
  },
  plugins: [],
}
