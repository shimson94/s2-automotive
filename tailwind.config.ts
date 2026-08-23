import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#faf5ff", 100: "#f3e8ff", 200: "#e9d5ff", 300: "#d8b4fe",
          400: "#c084fc", 500: "#a855f7", 600: "#9333ea", 700: "#7e22ce",
          800: "#6b21a8", 900: "#581c87"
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
        glow: "0 0 40px -10px rgba(168,85,247,.45)",
        card: "0 4px 24px -8px rgba(8,11,20,.25)"
      }
    }
  },
  plugins: []
};
export default config;
