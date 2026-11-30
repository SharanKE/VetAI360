/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Bharat Pashudhan (Government of India / NDLM) Token Palette
        bp: {
          primary: "#007BFF",     // Text / Action Primary Blue
          secondary: "#6C757D",   // Text Secondary Muted Slate
          bg: "#F5F8FF",          // Soft Ice-Blue / Clean Canvas Background
          text: "#3C3C3C",        // Charcoal Primary Body Text
          navy: "#124C60",        // Signature Bharat Pashudhan Deep Teal-Navy
          border: "#CCCCCC",      // Text Light / Neutral Divider Border
          white: "#FFFFFF",
          accent: "#007BFF",
          light: "#EBF3FF",
        },
        // Backward-compatible mapping to seamless Bharat Pashudhan themes
        pasture: {
          50: "#F5F8FF",          // Bharat Pashudhan background tint
          100: "#E2E8F0",         // Subtle card border
          200: "#CCCCCC",         // Bharat Pashudhan border token
          300: "#94A3B8",
          400: "#38BDF8",
          500: "#007BFF",         // Bharat Pashudhan primary blue
          600: "#0069D9",
          700: "#124C60",         // Bharat Pashudhan deep navy
          800: "#0E3B4B",
          900: "#092732",
        },
        amber: {
          50: "#FFFBEB",
          100: "#FEF3C7",
          200: "#FDE68A",
          300: "#FCD34D",
          400: "#FBBF24",
          500: "#F59E0B",
          600: "#D97706",
          700: "#B45309",
        },
        ink: "#3C3C3C",           // Bharat Pashudhan primary text (#3C3C3C)
        alertred: "#DC2626",
      },
      borderRadius: {
        'bp-sm': '5px',           // Bharat Pashudhan radius-sm (buttons, inputs, badges)
        'bp-md': '20px',          // Bharat Pashudhan radius-md (cards, containers)
        'sm': '5px',
        'md': '20px',
      },
      boxShadow: {
        'bp-sm': 'rgba(0, 0, 0, 0.16) 0px 3px 6px 0px',
        'bp-card': 'rgba(18, 76, 96, 0.08) 0px 4px 14px 0px',
      },
      fontFamily: {
        display: ["'Noto Sans'", "sans-serif"],
        body: ["'Noto Sans'", "sans-serif"],
        sans: ["'Noto Sans'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
    },
  },
  plugins: [],
};
