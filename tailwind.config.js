/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#000000',
          light: '#2d2d2d',
        },
        secondary: {
          DEFAULT: '#f5f5f5',
          light: '#ffffff',
        },
        accent: {
          DEFAULT: '#8b7355',
          light: '#a68a6e',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
