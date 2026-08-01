import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#14151A",
        paper: "#FAFAF7",
        slate: {
          DEFAULT: "#6B7280",
          light: "#9CA3AF",
        },
        border: "#E6E4DD",
        accent: {
          DEFAULT: "#4F46E5",
          soft: "#EEF2FF",
          hover: "#4338CA",
        },
        success: "#15803D",
        danger: "#DC2626",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-source-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(20,21,26,0.04), 0 8px 24px rgba(20,21,26,0.06)",
        document: "0 2px 8px rgba(20,21,26,0.06), 0 16px 40px rgba(20,21,26,0.10)",
      },
      borderRadius: {
        xl: "0.875rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.4s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
