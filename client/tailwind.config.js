/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    // Page
    "./src/pages/***/**/*.{js,jsx,ts,tsx}",

    // Items
    "./src/components/*.{js,jsx,ts,tsx}",
    // Layouts
    "./src/components/layouts/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      screens: {
        phone: "480px",

        tablet: "834px",

        desktop: "1280px",
      },

      colors: {
        primary: "#FEAE3F",
        background: "#1C1C1C",
        blackIcon: "#1C1C1C",
        whiteIcon: "#3B82F6",
      },
    },
  },
  plugins: [],
};
