/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dark-bg': '#0A0A0F',
        'dark-secondary': '#13131A',
        'primary': '#E94560',
        'secondary': '#6C63FF',
        'accent': '#FF4BCD',
      },
      fontFamily: {
        'poppins': ['Poppins', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-primary': 'linear-gradient(135deg, #E94560, #FF4BCD)',
        'gradient-secondary': 'linear-gradient(135deg, #6C63FF, #FF4BCD)',
        'gradient-hero': 'linear-gradient(to right, rgba(10, 10, 15, 0.95), rgba(10, 10, 15, 0.3))',
      },
      boxShadow: {
        'glow': '0 0 20px rgba(233, 69, 96, 0.5)',
        'glow-secondary': '0 0 20px rgba(108, 99, 255, 0.5)',
        'glow-accent': '0 0 20px rgba(255, 75, 205, 0.5)',
      },
    },
  },
  plugins: [],
}
