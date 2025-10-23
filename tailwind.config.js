/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          blue: '#2563eb',
          green: '#10b981',
          red: '#ef4444',
          yellow: '#f59e0b',
        },
        secondary: {
          blue: '#60a5fa',
          green: '#34d399',
          red: '#f87171',
          purple: '#a78bfa',
          orange: '#fb923c',
        }
      }
    },
  },
  plugins: [],
}
