/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Montserrat', 'sans-serif'],
      },
      colors: {
        brand: {
          dark: '#F1F5F9',
          card: '#FFFFFF',
          accent: '#3B82F6',
          accentHover: '#2563EB',
          muted: '#64748B',
          ink: '#1E293B',
          soft: '#E2E8F0',
        },
      },
    },
  },
  plugins: [],
}
