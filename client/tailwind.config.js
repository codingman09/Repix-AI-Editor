/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        sidebar: {
          DEFAULT: "#131114",
          surface: "#1E1B20",
          muted: "#A19CA6",
          border: "#2D2930",
          text: "#F5F5F7",
        },
        primary: {
          DEFAULT: "#96092C",
          hover: "#7D0724",
          container: "#FFEDEC",
          onContainer: "#67001A",
          accent: "#B82942",
        },
        secondary: {
          DEFAULT: "#146875",
          container: "#D5F7FF",
          onContainer: "#00363F",
        },
        tertiary: {
          DEFAULT: "#005442",
          container: "#BAFFE6",
          onContainer: "#00382B",
        },
        canvas: {
          DEFAULT: "#F9F9FA",
          surface: "#FFFFFF",
          low: "#F4F4F6",
          container: "#ECECEF",
          high: "#E4E4E8",
          highest: "#DCDCE2",
        },
        ink: {
          DEFAULT: "#1D1B1E",
          muted: "#716E75",
          variant: "#594142",
          border: "#E2E1E6",
        },
        success: {
          DEFAULT: "#15803D",
          container: "#DCFCE7",
          onContainer: "#14532D",
        },
        warning: {
          DEFAULT: "#B45309",
          container: "#FEF3C7",
          onContainer: "#78350F",
        },
        danger: {
          DEFAULT: "#BA1A1A",
          container: "#FFDAD6",
          onContainer: "#93000A",
        },
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', "sans-serif"],
        sans: ['"Instrument Sans"', "sans-serif"],
        mono: ['"Source Code Pro"', "monospace"],
      },
    },
  },
  plugins: [],
};
