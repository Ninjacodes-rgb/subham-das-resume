export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        'krypton-blue': '#002D72',
        'krypton-blue-light': '#0047b3',
        'cape-red': '#C8102E',
        'cape-red-light': '#ff1a40',
        'sun-gold': '#F2A900',
        'sun-gold-light': '#ffbc1f',
        'steel-base': '#1c222b',
        'steel-light': '#3b4554',
        'steel-bright': '#8da0b6',
        'super-dark': '#0d1117',
      },
      backgroundImage: {
        'metallic-gradient': 'linear-gradient(145deg, #1c222b, #0d1117)',
        'steel-gradient': 'linear-gradient(to right, #2a3441, #1c222b)',
        'red-gradient': 'linear-gradient(to right, #C8102E, #8a0b20)',
        'blue-gradient': 'linear-gradient(to right, #002D72, #001f4d)',
      }
    },
  },
  plugins: [],
}