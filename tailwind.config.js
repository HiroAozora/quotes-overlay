/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        "m7-cyan": "#00e0ff",
        "m7-red": "#ff0044",
        emerald: {
          light: "#34d399",
          DEFAULT: "#10b981",
          dark: "#047857",
        },
      },
    },
  },
  plugins: [],
}
