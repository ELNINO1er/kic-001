/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./lib/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cocoa: {
          50: "#faf6f2",
          100: "#f2e8de",
          200: "#e5cfba",
          300: "#d4ad8c",
          400: "#c08a5f",
          500: "#a86a3d",
          600: "#8a5230",
          700: "#6d3f28",
          800: "#4e2d1e",
          900: "#3a2118",
          950: "#231009",
        },
        gold: {
          400: "#e0a955",
          500: "#d18f36",
          600: "#b5762a",
        },
        cream: "#f7f1e8",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(58, 33, 24, 0.25)",
        card: "0 20px 50px -20px rgba(58, 33, 24, 0.35)",
        glow: "0 0 60px -10px rgba(209, 143, 54, 0.45)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        spinSlow: {
          "0%": { transform: "rotate(0deg)" },
          "100%": { transform: "rotate(360deg)" },
        },
      },
      animation: {
        marquee: "marquee 28s linear infinite",
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        spinSlow: "spinSlow 22s linear infinite",
      },
    },
  },
  plugins: [],
};
