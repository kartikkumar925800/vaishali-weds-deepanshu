/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          obsidian: '#061511',
          velvet: '#0A221C',
          deep: '#0E2E26',
          pine: '#143D33',
          glass: '#0F3028',
        },
        gold: {
          champagne: '#DFC07A',
          soft: '#ECD59B',
          antique: '#B8924A',
          deep: '#8E6D2F',
          pale: '#F5E5BD',
        },
        ivory: {
          pearl: '#F7F2E8',
          cream: '#F2EBD9',
          muted: '#C8C1B2',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        hindi: ['"Noto Serif Devanagari"', '"Cormorant Garamond"', 'serif'],
      },
      boxShadow: {
        gold: '0 8px 32px rgba(223, 192, 122, 0.16)',
        'gold-strong': '0 0 24px rgba(223, 192, 122, 0.35)',
        velvet: '0 24px 80px rgba(0, 0, 0, 0.65)',
      },
    },
  },
  plugins: [],
};
