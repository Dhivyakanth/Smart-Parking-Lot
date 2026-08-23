/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ocean: {
          DEFAULT: '#6E8E99',
          50: '#F4F7F8',
          100: '#E4EBF0',
          200: '#C8D8E0',
          300: '#9CB5C4',
          400: '#6E8E99',
          500: '#53717B',
          600: '#405861',
          700: '#32454D',
          800: '#26343A',
          900: '#1B2428',
        },
        mist: {
          DEFAULT: '#B7C8D1',
          light: '#D9E3E8',
          dark: '#93AAB6',
        },
        sand: {
          DEFAULT: '#D4CCC1',
          light: '#EBE7E1',
          dark: '#BAAEA0',
        },
        clay: {
          DEFAULT: '#C2A392',
          light: '#DFCDC2',
          dark: '#A3816F',
        },
        terracotta: {
          DEFAULT: '#B48767',
          light: '#D4AA8F',
          dark: '#8C6246',
        },
        app: {
          bg: '#FAF8F5',
          card: '#FFFFFF',
          darkBg: '#181E24',
          darkCard: '#222A32',
          border: '#E8E4DF',
          darkBorder: '#2E3842',
          text: '#2F2F2F',
          subtext: '#6B7280',
        },
        status: {
          available: '#6E8E99',
          occupied: '#B48767',
          reserved: '#C2A392',
          maintenance: '#D4CCC1',
          ev: '#6E8E99'
        }
      },
      borderRadius: {
        '2xl': '20px',
        '3xl': '24px',
      },
      boxShadow: {
        'saas': '0 10px 30px -10px rgba(110, 142, 153, 0.12)',
        'saas-lg': '0 20px 40px -15px rgba(110, 142, 153, 0.18)',
        'glass': '0 8px 32px 0 rgba(110, 142, 153, 0.15)',
        'glow': '0 0 20px rgba(110, 142, 153, 0.35)',
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
