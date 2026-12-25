/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  corePlugins: {
    // Keep Bootstrap 5 Reboot as the single base reset to avoid conflicts
    preflight: false,
  },
  theme: {
    extend: {
      colors: {
        nm: {
          primary: "#6d28d9",
          "primary-dark": "#5b21b6",
          soft: "#ede9fe",
        },
      },
      fontFamily: {
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};
