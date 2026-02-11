/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        base: '#E8E6E1',
        lime: '#22A84F',
        olive: '#AECA00',
        chip: 'rgba(214, 207, 188, 0.3)',
      },
      fontFamily: {
        sans: ['"PT Sans"', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        telegram: '0 0 15px rgba(42, 171, 238, 0.25)',
      },
    },
  },
  plugins: [],
};
