import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0F1E",
        foreground: "#F8FAFC",
        navy: {
          950: "#070B16",
          900: "#0A0F1E",
          850: "#0F172A",
          800: "#131D36",
          750: "#182544",
          700: "#1E293B",
          600: "#334155",
        },
        electric: {
          50: "#EFF6FF",
          400: "#60A5FA",
          500: "#3B82F6",
          600: "#2563EB",
          700: "#1D4ED8",
        },
        emerald: {
          400: "#34D399",
          500: "#10B981",
          600: "#059669",
        },
        coral: {
          400: "#F87171",
          500: "#EF4444",
          600: "#DC2626",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "Inter", "-apple-system", "BlinkMacSystemFont", "'Segoe UI'", "Roboto", "sans-serif"],
      },
      boxShadow: {
        'glow-blue': '0 0 25px -5px rgba(59, 130, 246, 0.35)',
        'glow-emerald': '0 0 25px -5px rgba(16, 185, 129, 0.35)',
        'glow-coral': '0 0 25px -5px rgba(239, 68, 68, 0.35)',
        'card-dark': '0 8px 30px rgba(0, 0, 0, 0.45)',
      },
      animation: {
        'orb-float-1': 'floatOrb1 32s ease-in-out infinite alternate',
        'orb-float-2': 'floatOrb2 40s ease-in-out infinite alternate',
        'pulse-subtle': 'pulseSubtle 4s ease-in-out infinite',
      },
      keyframes: {
        floatOrb1: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '50%': { transform: 'translate(120px, 60px) scale(1.15)' },
          '100%': { transform: 'translate(-80px, 110px) scale(0.95)' },
        },
        floatOrb2: {
          '0%': { transform: 'translate(0px, 0px) scale(1)' },
          '50%': { transform: 'translate(-100px, -70px) scale(1.2)' },
          '100%': { transform: 'translate(90px, 50px) scale(0.9)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '0.9', transform: 'scale(1)' },
          '50%': { opacity: '1', transform: 'scale(1.02)' },
        },
      },
    },
  },
  plugins: [],
};
export default config;
