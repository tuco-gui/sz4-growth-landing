import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        sz4: {
          black: "#030303",
          graphite: "#0B0B0D",
          charcoal: "#121216",
          card: "#17171B",
          line: "#2A2A31",
          red: "#E50914",
          redDark: "#8B0008",
          green: "#18C964",
          greenDark: "#0F9F4B",
          text: "#F7F7F8",
          muted: "#B8B8C2",
        },
      },
      boxShadow: {
        redGlow: "0 0 40px rgba(229, 9, 20, 0.22)",
        greenGlow: "0 0 34px rgba(24, 201, 100, 0.28)",
      },
      backgroundImage: {
        "radial-red": "radial-gradient(circle at 30% 20%, rgba(229,9,20,.22), transparent 35%)",
        "grid-noise": "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
