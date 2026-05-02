/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        mono: ['Space Mono', 'monospace']
      },
      colors: {
        app: {
          bg: '#ffffff',
          surface: '#ffffff',
          muted: '#f8fafc',
          text: '#0f172a',
          primary: '#6366f1',
          secondary: '#8b5cf6',
          accent: '#ec4899'
        }
      }
    },
  },
  plugins: [],
}
