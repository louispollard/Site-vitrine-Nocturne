import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-manrope)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        background: "#060810",
        backgroundAlt: "#080E1B",
        surface: "#0F1629",
        surfaceSoft: "#111C33",
        border: "#27314B",
        foreground: "#F7F9FF",
        muted: "#B9C3DA",
        brandFrom: "#44D8F5",
        brandMid: "#3E72FF",
        brandTo: "#A047FF"
      },
      boxShadow: {
        glow: "0 0 40px rgba(62, 114, 255, 0.22)",
        "glow-soft": "0 12px 40px rgba(10, 16, 35, 0.45)",
        "glow-strong": "0 18px 70px rgba(68, 216, 245, 0.2)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at 8% 18%, rgba(68, 216, 245, 0.2), transparent 34%), radial-gradient(circle at 90% 10%, rgba(62, 114, 255, 0.2), transparent 34%), radial-gradient(circle at 86% 90%, rgba(160, 71, 255, 0.22), transparent 30%), linear-gradient(160deg, #060810 0%, #080F1E 42%, #070A14 100%)",
        "pill-glow": "linear-gradient(120deg, #44D8F5 0%, #3E72FF 56%, #A047FF 100%)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
