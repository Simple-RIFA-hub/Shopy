/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  darkMode:"class",
  theme: {
    extend: {
      colors:{
        primary:"#F56827",
        secondary:"#EB581A",
      },
      container:{
        center:true,
        padding:{
          DEFAULT:"1rem",
          sm:"3rem",
        }
      }
    },
    fontFamily: {
      noto: ["Noto Serif", "serif"],
      logoster:["Original Surfer", "sans-serif"],
    },
  },
  plugins: [],
};
