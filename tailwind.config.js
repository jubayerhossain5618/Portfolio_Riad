/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        editorial: ['"Preahvihear"', '"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Poppins', 'system-ui', 'sans-serif'],
        sans: ['Poppins', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace']
      },
      colors: {
        cosmic: '#11071F',
        cosmicNav: '#1A0B2E',
        cosmicCard: '#2C1250',
        violetAccent: '#7127BA',
        violetGlow: '#763CAC',
        violetSoft: '#9857D3',
        violetText: '#CCD6F6'
      },
      boxShadow: {
        neon: '0 0 36px -6px rgba(118, 60, 172, 0.55)',
        'neon-lg': '0 0 80px -10px rgba(118, 60, 172, 0.65)'
      }
    }
  },
  plugins: []
};
