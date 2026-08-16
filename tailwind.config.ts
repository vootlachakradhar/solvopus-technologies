import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand — deep teal (primary) + electric cyan (accent)
        brand: {
          50: "#ecfbfc",
          100: "#cff5f8",
          200: "#9eebee",
          300: "#5bd6dd",
          400: "#22bcc7",
          500: "#0e9fb8",
          600: "#0b7a91",
          700: "#0c6174",
          800: "#0f4e5e",
          900: "#114150",
          950: "#042530",
        },
        accent: {
          50: "#ecfeff",
          100: "#cff7fe",
          200: "#a5efff",
          300: "#6ee3ff",
          400: "#22d3ee",
          500: "#06b6d4",
          600: "#0891b2",
          700: "#0e7490",
          800: "#155e75",
          900: "#164e63",
        },
        // Ink — sophisticated near-black navy neutrals
        ink: {
          50: "#f3f6fb",
          100: "#e3e9f3",
          200: "#c6d2e4",
          300: "#9fb0cb",
          400: "#6f85a8",
          500: "#4d6488",
          600: "#3a4d6e",
          700: "#2c3a55",
          800: "#1b2740",
          900: "#101a2e",
          950: "#080d1a",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      fontSize: {
        "display-2xl": ["clamp(2.75rem, 6vw, 4.75rem)", { lineHeight: "1.05", letterSpacing: "-0.025em", fontWeight: "600" }],
        "display-xl": ["clamp(2.25rem, 5vw, 3.75rem)", { lineHeight: "1.08", letterSpacing: "-0.02em", fontWeight: "600" }],
        "display-lg": ["clamp(1.875rem, 4vw, 3rem)", { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600" }],
        "display-md": ["clamp(1.625rem, 3vw, 2.25rem)", { lineHeight: "1.15", letterSpacing: "-0.015em", fontWeight: "600" }],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(16,26,46,0.04), 0 4px 16px rgba(16,26,46,0.05)",
        card: "0 1px 0 rgba(16,26,46,0.04), 0 8px 28px rgba(16,26,46,0.06)",
        lift: "0 12px 40px rgba(16,26,46,0.10)",
        glow: "0 0 0 1px rgba(34,211,238,0.18), 0 8px 40px rgba(14,159,184,0.18)",
      },
      maxWidth: {
        content: "80rem",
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
        "flow-dash": {
          to: { strokeDashoffset: "-1000" },
        },
        "pulse-soft": {
          "0%,100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s cubic-bezier(0.16,1,0.3,1) both",
        "fade-in": "fade-in 0.6s ease both",
        "flow-dash": "flow-dash 18s linear infinite",
        "pulse-soft": "pulse-soft 3s ease-in-out infinite",
        marquee: "marquee 30s linear infinite",
      },
      backgroundImage: {
        "grid-faint":
          "linear-gradient(to right, rgba(16,26,46,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,26,46,0.04) 1px, transparent 1px)",
        "grid-dark":
          "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
export default config;
