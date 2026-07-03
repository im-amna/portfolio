import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "#0A0F1C",
        surface: "#111A2E",
        // "violet" slot now carries a Blue scale
        violet: {
          DEFAULT: "#3B82F6",
          50: "#EFF6FF",
          100: "#DBEAFE",
          200: "#BFDBFE",
          300: "#93C5FD",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
          800: "#1E40AF",
          900: "#1E3A8A",
        },
        // "cyan" slot now carries an Emerald scale
        cyan: {
          DEFAULT: "#34D399",
          50: "#ECFDF5",
          100: "#D1FAE5",
          200: "#A7F3D0",
          300: "#6EE7B7",
          400: "#34D399",
          500: "#10B981",
          600: "#059669",
          700: "#047857",
          800: "#065F46",
          900: "#064E3B",
        },
        ink: "#FFFFFF",
        slateDark: "#050810",
        card: "#0E1524",
        border: "rgba(255,255,255,.08)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      fontFamily: {
        display: ["var(--font-space-grotesk)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        heroGlow:
          "radial-gradient(circle at center, rgba(59,130,246,.28), transparent 70%)",

        spotlight:
          "radial-gradient(circle at top, rgba(255,255,255,.08), transparent 55%)",

        gridFine:
          "linear-gradient(rgba(255,255,255,.05) 1px, transparent 1px),linear-gradient(90deg,rgba(255,255,255,.05) 1px, transparent 1px)",
        "grid-pattern":
          "linear-gradient(to right, rgba(59,130,246,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(59,130,246,0.06) 1px, transparent 1px)",
        "aurora-1":
          "radial-gradient(circle at 20% 20%, rgba(59,130,246,0.35), transparent 55%)",
        "aurora-2":
          "radial-gradient(circle at 80% 30%, rgba(52,211,153,0.25), transparent 55%)",
        "aurora-3":
          "radial-gradient(circle at 50% 90%, rgba(59,130,246,0.20), transparent 60%)",
      },
      boxShadow: {
        glow: "0 0 60px rgba(59,130,246,.35)",
        "glow-cyan": "0 0 60px rgba(52,211,153,.30)",

        premium: "0 20px 80px rgba(0,0,0,.45), 0 0 40px rgba(59,130,246,.12)",

        glass: "0 12px 50px rgba(0,0,0,.35), inset 0 1px rgba(255,255,255,.06)",

        card: "0 30px 100px rgba(0,0,0,.45)",
      },
      animation: {
        pulseGlow: "pulseGlow 4s ease-in-out infinite",

        floatLarge: "floatLarge 10s ease-in-out infinite",

        rotateSlow: "rotateSlow 30s linear infinite",
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 9s ease-in-out infinite",
        "spin-slow": "spin 14s linear infinite",
        blink: "blink 1s step-end infinite",
        "aurora-shift": "aurora-shift 18s ease-in-out infinite",
        marquee: "marquee 28s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        "aurora-shift": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(3%, -4%) scale(1.08)" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        pulseGlow: {
          "0%,100%": {
            opacity: ".5",
          },
          "50%": {
            opacity: "1",
          },
        },

        floatLarge: {
          "0%,100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-25px)",
          },
        },

        rotateSlow: {
          from: {
            transform: "rotate(0deg)",
          },
          to: {
            transform: "rotate(360deg)",
          },
        },
      },
    },
  },
  plugins: [],
};

export default config;