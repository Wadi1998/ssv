/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#d62828",
          light: "#e63946",
          dark: "#b71c1c",
        },
        secondary: {
          DEFAULT: "#111827",
          light: "#1f2937",
          dark: "#0b0f19",
        },
        accent: "#f3f4f6",
        dark: "#111827",
        muted: "#6b7280",
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
