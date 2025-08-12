/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#10b981',
          accent: '#7c3aed',
          sky: '#0ea5e9',
          fuchsia: '#d946ef',
          rose: '#fb7185',
        },
      },
    },
  },
  plugins: [require('@tailwindcss/forms')],
};


