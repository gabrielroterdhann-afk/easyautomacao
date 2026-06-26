import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        easy: {
          navy: "#07152f",
          blue: "#0629d9",
          deep: "#041027",
          steel: "#a9b2c1",
          silver: "#e5e7eb",
          ink: "#0f172a"
        }
      },
      boxShadow: {
        soft: "0 18px 50px rgba(7, 21, 47, 0.12)",
        glow: "0 20px 60px rgba(6, 41, 217, 0.26)"
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "Arial", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
