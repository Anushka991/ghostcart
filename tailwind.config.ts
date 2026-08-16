import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        void: {
          DEFAULT: "#0B0B0F",
          soft: "#141419",
          line: "#232329",
        },
        bone: "#F2F0EA",
        dim: "#8A8A93",
        mode: {
          swift: "#B4FF39",
          bites: "#FF8A3D",
          threads: "#FF3D8A",
          glow: "#C9A6FF",
        },
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      borderRadius: {
        card: "14px",
      },
      keyframes: {
        dissolve: {
          "0%": { opacity: "1", filter: "blur(0px)" },
          "100%": { opacity: "0", filter: "blur(6px)" },
        },
        drift: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
      },
      animation: {
        dissolve: "dissolve 1.4s ease-in forwards",
        drift: "drift 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
export default config;
