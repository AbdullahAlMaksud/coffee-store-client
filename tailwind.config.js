/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'raleway': ['Raleway', 'sans-serif'],
        'rancho': ['Rancho', 'serif'],
      },
    },
  },
  // eslint-disable-next-line
  plugins: [require("daisyui")],
}

