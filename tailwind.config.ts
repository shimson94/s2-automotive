import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fff7ed", 100: "#ffedd5", 200: "#fed7aa", 300: "#fdba74",
          400: "#fb923c", 500: "#f97316", 600: "#ea580c", 700: "#c2410c",
          800: "#9a3412", 900: "#7c2d12"
        },
        ink: {
          50: "#f6f7f9", 100: "#eceef2", 200: "#d5dae2", 300: "#b1bac9",
          400: "#8694ab", 500: "#677791", 600: "#525f78", 700: "#434d62",
          800: "#3a4253", 900: "#0d1220", 950: "#080b14"
        }
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-sora)", "system-ui", "sans-serif"]
      },
      animation: {
        "fade-up": "fadeUp .6s ease both",
        "fade-in": "fadeIn .5s ease both",
        shimmer: "shimmer 1.8s linear infinite"
      },
      keyframes: {
        fadeUp: { from: { opacity: "0", transform: "translateY(16px)" }, to: { opacity: "1", transform: "translateY(0)" } },
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        shimmer: { from: { backgroundPosition: "200% 0" }, to: { backgroundPosition: "-200% 0" } }
      },
      boxShadow: {
        glow: "0 0 40px -10px rgba(249,115,22,.45)",
        card: "0 4px 24px -8px rgba(8,11,20,.25)"
      }
    }
  },
  plugins: []
};
export default config;
