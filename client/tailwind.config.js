/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#12100e',
        panel: '#1b1815',
        elevated: '#24201c',
        line: '#37312b',
        ginger: {
          50: '#fff7ed',
          100: '#ffedd5',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
        },
      },
      boxShadow: {
        glow: '0 16px 50px rgba(249, 115, 22, 0.13)',
      },
    },
  },
  plugins: [],
};
