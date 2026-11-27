import colors from 'tailwindcss/colors'
import type { Config } from 'tailwindcss'

const color = (name: string) => `rgb(var(--${name}) / <alpha-value>)`

const config: Config = {
  darkMode: 'class',
  content: ['./src/**/*.{ts,tsx}', './node_modules/@blossomui/react/dist/**/*.js'],
  theme: {
    extend: {
      // Verde de la marca, lima del brote. "neutral" va teñida de verde porque es la que usan los
      // componentes de Blossom UI (tablas, modales, campos, menús...).
      colors: { neutral: { 50: '#f5faf6', 100: '#eaf3ec', 200: '#dae8dc', 300: '#c3d6c7', 400: '#93ab9b', 500: '#668070', 600: '#4f6559', 700: '#28402f', 800: '#1a2e22', 900: '#122019', 950: '#0a140f' }, paper: color('paper'), card: color('card'), ink: color('ink'), muted: color('muted'), line: color('line'), brand: color('brand'), pop: color('pop'), lime: { ...colors.lime, DEFAULT: color('lime') } },
      fontFamily: { display: ['var(--font-display)', 'system-ui', 'sans-serif'], sans: ['var(--font-sans)', 'system-ui', 'sans-serif'] },
    },
  },
}
export default config
