import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    screens: {
      sm: "360px",

      tablet: "1024px",

      xl: "1366px",
    },
    extend: {
      colors: {
        "background-main": "#000000",
        "main-text-color": "#FFFFFF",
      },
      spacing: {
        60: "60px",
        44: "44px",
        32: "32px",
        20: "20px",
        16: "16px",
      },
      fontSize: {
        70: "70px",
        40: "40px",
        24: "24px",
        15: "15px",
      },
      fontFamily: {
        roboto: ["var(--font-roboto)", "sans-serif"],
        mono: ["var(--font-roboto-mono)", "monospace"],
        serif: ["var(--font-noto-serif)", "serif"],
      },
    },
  },
  plugins: [],
};
export default config;
