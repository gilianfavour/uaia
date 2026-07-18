import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/app/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          green: "#1f5f3d",
          yellow: "#f7c948",
        },
        primaryGreen: "#1f5f3d",
        accentYellow: "#f7c948",
        slate: {
          900: "#0f172a",
          700: "#334155",
          300: "#cbd5e1",
        },
      },
      boxShadow: {
        soft: "0 20px 45px -20px rgba(31, 95, 61, 0.2)",
      },
    },
  },
  plugins: [],
};

export default config;
