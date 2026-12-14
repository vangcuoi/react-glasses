/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
    "./node_modules/flowbite-react/lib/esm/**/*.js",
  ],
  theme: {
    extend: {
      colors: {
        plum: {
          50: "#fbf5f8",
          100: "#f5e8ef",
          500: "#a34a70",
          600: "#8d3b60",
          700: "#71314f",
        },
      },
      fontFamily: {
        display: ["Georgia", "Times New Roman", "serif"],
      },
    },
  },
  plugins: [require("flowbite/plugin")],
};
