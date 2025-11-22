/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue"
  ],
  theme: {
    extend: {
      colors: {
        // Sistema de cores para barbearia
        primary: {
          50: '#faf9f7',
          100: '#f5f2ed',
          200: '#e8e0d1',
          300: '#d9ccb5',
          400: '#c4b299',
          500: '#a8967d', // Marrom principal
          600: '#8b7a61',
          700: '#6e5f47',
          800: '#52452f',
          900: '#362c1a',
          950: '#1a140d'
        },
        secondary: {
          50: '#fffdf7',
          100: '#fffaeb',
          200: '#fef3c7',
          300: '#fde68a',
          400: '#fcd34d',
          500: '#f59e0b', // Dourado principal
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03'
        },
        dark: {
          50: '#f8f8f8',
          100: '#f0f0f0',
          200: '#d9d9d9',
          300: '#bfbfbf',
          400: '#8c8c8c',
          500: '#595959',
          600: '#404040',
          700: '#262626',
          800: '#1a1a1a',
          900: '#0f0f0f', // Preto principal
          950: '#050505'
        },
        // Cores semânticas
        success: {
          light: '#d1fae5',
          DEFAULT: '#10b981',
          dark: '#047857'
        },
        warning: {
          light: '#fef3c7',
          DEFAULT: '#f59e0b',
          dark: '#d97706'
        },
        error: {
          light: '#fee2e2',
          DEFAULT: '#ef4444',
          dark: '#dc2626'
        },
        info: {
          light: '#dbeafe',
          DEFAULT: '#3b82f6',
          dark: '#1d4ed8'
        },
        // Cores específicas da barbearia
        barber: {
          leather: '#8b4513',
          wood: '#a0522d',
          brass: '#b8860b',
          cream: '#f5f5dc',
          charcoal: '#36454f'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui'],
        serif: ['Playfair Display', 'ui-serif', 'Georgia'],
        mono: ['JetBrains Mono', 'ui-monospace', 'SFMono-Regular']
      },
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem'
      },
      borderRadius: {
        '4xl': '2rem'
      },
      boxShadow: {
        'barber': '0 10px 25px -5px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.1)',
        'gold': '0 4px 14px 0 rgba(245, 158, 11, 0.39)'
      }
    },
  },
  plugins: [],
}