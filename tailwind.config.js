/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          DEFAULT: '#E8480A',
          light: '#FF5A1A',
          dark: '#C93A08',
        },
        gold: {
          DEFAULT: '#C9A84C',
          light: '#DEC070',
          dark: '#A88830',
        },
        dark: {
          DEFAULT: '#0A0A0A',
          2: '#141414',
          3: '#1E1E1E',
          4: '#2A2A2A',
        },
      },
      fontFamily: {
        display: ['"Bebas Neue"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        DEFAULT: '2px',
        sm: '2px',
        md: '2px',
        lg: '2px',
      },
    },
  },
  plugins: [],
}
