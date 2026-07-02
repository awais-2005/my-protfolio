import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#0C0B0E",
          soft: "#16141A",
          line: "#2A2731",
        },
        paper: {
          DEFAULT: "#F3EFE7",
          dim: "#A79E93",
        },
        brass: {
          DEFAULT: "#C99A54",
          bright: "#E3BB7C",
          dim: "#8A6A3C",
        },
        maroon: {
          DEFAULT: "#7C3B3B",
          soft: "#3A2226",
        },
      },
      fontFamily: {
        display: ["var(--font-fraunces)", "serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      maxWidth: {
        content: "72rem",
      },
    },
  },
  plugins: [],
};

export default config;
