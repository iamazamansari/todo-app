/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",   
  ],
  presets: [require("nativewind/preset")], // This is mandatory
  theme: {
    extend: {},
  },
  plugins: [],
};
