/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#0f0f10',
        surface: '#1a1b1e',
        muted: '#a3a3a3',
      },
    },
  },
  plugins: [],
}
