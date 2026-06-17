/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        academicDark: '#1E2E3D', 
        academicLightDark: '#2C3E50',
        techTeal: '#00B4D8',
        techTealHover: '#0077B6',
        softGray: '#F8F9FA',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}