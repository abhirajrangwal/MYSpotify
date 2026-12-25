/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        surface: {
          base: '#090b10',
          elevated: '#11151f',
          card: '#171c29',
          hover: '#1f2637',
        },
        accent: {
          DEFAULT: '#14b8a6',
          hover: '#2dd4bf',
          muted: 'rgba(20, 184, 166, 0.16)',
        },
      },
    },
  },
  plugins: [],
};
