import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0d1b24",
        tide: "#1a5671",
        pine: "#0f4b40",
        haze: "#eef6f5",
        ember: "#b35c2e",
        gold: "#c28a35"
      },
      boxShadow: {
        panel: "0 24px 60px rgba(9, 26, 33, 0.12)"
      },
      backgroundImage: {
        "pulse-grid":
          "radial-gradient(circle at 1px 1px, rgba(255,255,255,0.55) 1px, transparent 0)"
      }
    }
  },
  plugins: []
};

export default config;

