import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#167D8D",
          dark: "#006370",
          light: "#7DD3E5",
          fixed: "#A1EFFF",
        },
        secondary: {
          DEFAULT: "#071B2B",
          container: "#D1E4FB",
          muted: "#4E6073",
        },
        tertiary: {
          DEFAULT: "#376064",
          light: "#B9E4E8",
        },
        surface: {
          DEFAULT: "#F8FAFC",
          card: "#FFFFFF",
          subdued: "#F1F5F9",
          container: "#EEEEEE",
          dark: "#071B2B",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        display: ["'Plus Jakarta Sans'", "system-ui", "-apple-system", "sans-serif"],
        data: ["'Inter'", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
      },
    },
  },
  plugins: [],
};
export default config;
