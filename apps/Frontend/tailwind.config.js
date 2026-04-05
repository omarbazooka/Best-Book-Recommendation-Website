/** @type {import('tailwindcss').Config} */

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        color: {
          1: "#F7DA44",
          2: "#FFF5DB",
          3: "#FEF2D0",
          4: "#352B0F",
          5: "#45F7F5",
          6: "#F745CD",
          7: "#9f9fa9",
        },
      },
    },
    
  },
  plugins: [],
}
