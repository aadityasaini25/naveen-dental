import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        darkGreen: "rgb(55, 81, 82)",
        lightCream: "rgb(255, 247, 229)",
        yellow: "rgb(205, 159, 82)",
        brandBlue: "#1a897f",
        brandTeal: "#1a897f",
        brandTealDark: "#15726a",
        brandGold: "#d4af37",
        brandPurple: "#5B216E",
        primary: {
          DEFAULT: "#d4af37", // Gold from brandGold
          hover: "#b5932b",   // Darker gold
          light: "#f9f3dd",   // Light cream/gold tint for backgrounds
          foreground: "#1a1a1a", // Dark text for contrast on gold
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
} satisfies Config;
