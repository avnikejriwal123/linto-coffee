/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  safelist: ['btn-solid', 'btn-line', 'btn-light', 'btn-cream'],
  theme: {
    extend: {
      colors: {
        terracotta: '#A94732',
        clay: '#7C3328',
        chestnut: '#642C10', // sampled from the logo
        coffee: '#42271F',
        cream: '#F6F0E5',
        sand: '#DCCDB8',
        charcoal: '#282421',
        soft: '#FFFCF7',
        glow: '#EBBB74', // the amber of the counter's backlight
      },
      fontFamily: {
        display: ['"Fraunces Variable"', 'Georgia', 'serif'],
        sans: ['"DM Sans Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: { page: '78rem' },
    },
  },
  plugins: [],
}
