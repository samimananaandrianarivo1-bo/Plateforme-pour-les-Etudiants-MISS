/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: {
    extend: {
      colors: {
        // Palette équilibrée (bleu / blanc / vert) - pas de couleur dominante
        primary: {
          DEFAULT: "#2B6CB0", // bleu
          light: "#4A8DCC",
          dark: "#1F4F82",
        },
        secondary: {
          DEFAULT: "#2F855A", // vert
          light: "#48A474",
          dark: "#236646",
        },
        brand: {
          white: "#FFFFFF",
          offwhite: "#F8FAFC",
          ink: "#1E293B",
          mist: "#F1F5F9",
        },
      },
      fontFamily: {
        sans: ["Poppins", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};
