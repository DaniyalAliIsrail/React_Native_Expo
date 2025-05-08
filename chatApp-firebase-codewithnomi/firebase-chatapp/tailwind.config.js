/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,tsx}","./components/**/*.{js,jsx,tsx}"],
  presets:[require("nativewind/preset")],
  theme: {
    extend: {},
  },
  plugins: [],
}

