/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        space: '#02050C',
        midnight: '#07152B',
        electric: '#4B8DFF',
        ice: '#EAF5FF',
        nebula: '#6854B8',
        cyanlight: '#65DDF5',
      },
      fontFamily: {
        display: ['Sora', 'system-ui', 'sans-serif'],
        interface: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
