/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./mainapp/templates/**/*.html",
    "./mainapp/static/**/*.js",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Open Sans"', 'sans-serif'],
        roboto: ['"Roboto"', 'sans-serif'],
        inter: ['"Inter"', 'sans-serif'],
        mulish: ['"Mulish"', 'sans-serif'],
        noto: ['"Noto Sans"', 'sans-serif'],
      },
    }
  },
  plugins: [],
}


