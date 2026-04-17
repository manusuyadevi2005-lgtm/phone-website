/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          pink: '#FADADD',
          blue: '#AEC6CF',
          lavender: '#E6E6FA',
          mint: '#B2FBA5',
          softBlue: '#B0E0E6',
          peach: '#FFDAB9'
        }
      }
    },
  },
  plugins: [],
}
