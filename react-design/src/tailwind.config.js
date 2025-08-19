/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./styles/index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#3b82f6", // Tailwind blue-500
          dark: "#1e3a8a",    // blue-900
        }
      },
    },
  },
  plugins: [],
};
