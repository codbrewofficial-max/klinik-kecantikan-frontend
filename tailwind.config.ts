import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Base: clean off-white / clinical
        canvas: "#F7F6F1",
        ink: "#1F2A2A",
        // Accent: dusty teal (calm, medical-but-warm)
        teal: {
          DEFAULT: "#3E6B6B",
          light: "#5C8A8A",
          soft: "#E4EDEC",
          deep: "#2C4F4F",
        },
        // Warm neutral CTA: warm clay / terracotta muda
        clay: {
          DEFAULT: "#C97B5A",
          hover: "#B56947",
          soft: "#F3E3DA",
        },
        muted: "#5C6666",
        line: "#DCE3E1",
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "serif"],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        soft: "1rem",
      },
    },
  },
  plugins: [],
};

export default config;
