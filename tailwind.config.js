/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        emerald: {
          deep: '#064E3B',
          royal: '#075C46',
          dark: '#022C24',
        },
        gold: {
          champagne: '#D4AF65',
          antique: '#B08D45',
        },
        ivory: {
          warm: '#FFFDF5',
        },
      },
      fontFamily: {
        display: ['"Cinzel"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        script: ['"Pinyon Script"', 'Georgia', 'cursive'],
      },
    },
  },
  plugins: [],
};
