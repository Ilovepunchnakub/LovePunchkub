/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#F0F2F5',
        ink: '#1A1A2E',
      },
      boxShadow: {
        soft: '9px 9px 18px #d7dae0, -9px -9px 18px #ffffff',
        insetSoft: 'inset 6px 6px 12px #d7dae0, inset -6px -6px 12px #ffffff',
      },
    },
  },
  plugins: [],
};
