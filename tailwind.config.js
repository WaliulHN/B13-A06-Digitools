import daisyui from "daisyui"

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [daisyui],
  daisyui: {
    themes: [
      {
        light: {
          ...require("daisyui/src/theming/themes")["light"],
          "primary": "#7C3AED",      // This is the exact purple from your screenshot!
          "primary-focus": "#6D28D9", 
          "primary-content": "#FFFFFF",
          "base-100": "#FFFFFF",
          "base-200": "#F9FAFB",     // Very soft background
          "base-300": "#E5E7EB",     // Light borders
        },
      },
    ],
  },
}