/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: '#FFFFFF',
          surface: '#F7F9FC',
          card: '#FFFFFF',
          text: '#0B1020',
          muted: '#667085',
          subtle: '#98A2B3',
          border: '#E4E7EC',
          blue: '#246BFD',
          'blue-hover': '#1A56DB',
          'blue-light': '#EEF4FF',
          'blue-soft': '#F5F8FF',
          footer: '#050B16',
          'footer-card': '#0B1528',
          'footer-border': '#172239',
          'footer-muted': '#8E9BAE',
        }
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Plus Jakarta Sans', 'Inter', 'sans-serif'],
        handwritten: ['Caveat', 'cursive'],
      },
      borderRadius: {
        'card': '18px',
        'card-lg': '24px',
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(11, 16, 32, 0.05)',
        'soft-lg': '0 12px 32px -4px rgba(11, 16, 32, 0.08)',
        'card': '0 2px 12px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 20px 40px -8px rgba(11, 16, 32, 0.12)',
        'blue-glow': '0 0 24px -4px rgba(36, 107, 253, 0.3)',
      },
      letterSpacing: {
        'tag': '0.12em',
      }
    },
  },
  plugins: [],
}
