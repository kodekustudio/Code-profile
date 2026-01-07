/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        "primary": "#19e64d",
        "background-light": "#f6f8f6",
        "background-dark": "#112115",
        "surface-light": "#ffffff",
        "surface-dark": "#1a2c20",
        "border-light": "#dce5de",
        "border-dark": "#2a3c30",
        "text-main": "#111813",
      },
      fontFamily: {
        "display": ["Manrope", "sans-serif"]
      },
      borderRadius: {
        "DEFAULT": "0.25rem",
        "lg": "0.5rem",
        "xl": "0.75rem",
        "full": "9999px"
      },
    },
  },
  plugins: [],
}
