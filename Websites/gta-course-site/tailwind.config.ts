import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        jungle: {
          black: "#0a0a0a",
          dark: "#0d120d",
          murky: "#162016",
          gold: "#d4a017",
          neonGreen: "#39ff14",
          neonOrange: "#ff6b00",
          neonRed: "#ff2d2d",
          accent: "#39ff14",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        "neon-green": "0 0 25px rgba(57, 255, 20, 0.5)",
        "neon-gold": "0 0 25px rgba(212, 160, 23, 0.5)",
        "neon-orange": "0 0 25px rgba(255, 107, 0, 0.5)",
        jungle: "0 0 40px rgba(57, 255, 20, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
