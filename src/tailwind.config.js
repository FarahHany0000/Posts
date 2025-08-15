/** @type {import('tailwindcss').Config} */
import { heroui } from "@heroui/react";

export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}", // HeroUI theme files
  ],
  theme: {
    extend: {},
  },
  darkMode: "class", // Enable dark mode
  plugins: [heroui()],
};
