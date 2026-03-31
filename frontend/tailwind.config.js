
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      animation: {
        'fade-in-up': 'fadeInUp 0.8s ease-out forwards',
        'gradient': 'gradient 3s ease infinite',
      },
      animationDelay: {
        '200': '0.2s',
        '400': '0.4s',
        '700': '0.7s',
        '1000': '1s',
      },
    },
  },
  plugins: [],
}