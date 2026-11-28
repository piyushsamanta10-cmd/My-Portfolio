/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#070B09',
          secondary: '#101A15',
        },
        emerald: {
          primary: '#10B981',
          bright: '#34D399',
        },
        ink: {
          primary: '#F0FDF4',
          secondary: '#94A39A',
        },
        glass: {
          surface: 'rgba(255, 255, 255, 0.05)',
          hover: 'rgba(255, 255, 255, 0.08)',
          border: 'rgba(255, 255, 255, 0.10)',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        emerald: '0 8px 32px -8px rgba(16, 185, 129, 0.18), 0 0 0 1px rgba(255, 255, 255, 0.08)',
        'emerald-glow': '0 0 40px -10px rgba(16, 185, 129, 0.35)',
        glass: '0 12px 40px -12px rgba(0, 0, 0, 0.65), inset 0 1px 0 0 rgba(255, 255, 255, 0.08)',
      },
    },
  },
  plugins: [],
}
