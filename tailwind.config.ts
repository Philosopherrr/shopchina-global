import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#123B70",
        royal: "#1677C8",
        gold: "#F2A93B",
        mist: "#F5F7FA",
        charcoal: "#202B3C",
      },
      fontFamily: { sans: ["var(--font-inter)", "system-ui", "sans-serif"] },
      boxShadow: { card: "0 1px 2px rgba(18,59,112,.06), 0 4px 16px rgba(18,59,112,.06)" },
    },
  },
  plugins: [],
};
export default config;
