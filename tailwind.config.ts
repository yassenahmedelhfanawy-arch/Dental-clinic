import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        porcelain: "#F6F5F1",
        "porcelain-alt": "#EDEEE9",
        ink: "#16241F",
        "ink-soft": "#4B5A54",
        clinic: {
          DEFAULT: "#1F6F5C",
          dark: "#144A3D",
          light: "#DCEAE4",
        },
        sunrise: {
          DEFAULT: "#E8A33D",
          dark: "#C97F1F",
          light: "#FBEBD1",
        },
        clay: {
          DEFAULT: "#C0533E",
          light: "#F3DAD2",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "Georgia", "serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-plex-mono)", "monospace"],
      },
      borderRadius: {
        arch: "999px 999px 0 0",
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(20, 74, 61, 0.25)",
        card: "0 2px 12px -4px rgba(22, 36, 31, 0.12)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "draw-arc": {
          "0%": { strokeDashoffset: "1000" },
          "100%": { strokeDashoffset: "0" },
        },
        "pop": {
          "0%": { transform: "scale(0.9)", opacity: "0" },
          "60%": { transform: "scale(1.03)", opacity: "1" },
          "100%": { transform: "scale(1)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        "fade-in": "fade-in 0.5s ease-out both",
        "draw-arc": "draw-arc 1.4s ease-out forwards",
        "pop": "pop 0.4s cubic-bezier(0.34,1.56,0.64,1) both",
      },
    },
  },
  plugins: [],
};
export default config;
