import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-base": "#111110",
        "bg-surface": "#1A1A18",
        "bg-elevated": "#242422",
        accent: "#F5C000",
        "accent-hover": "#C99800",
        "text-primary": "#F2F0EB",
        "text-muted": "#888880",
        "text-dim": "#555552",
        background: "var(--background)",
        foreground: "var(--foreground)",
      },
      fontFamily: {
        "barlow-condensed": ["var(--font-barlow-condensed)", "sans-serif"],
        barlow: ["var(--font-barlow)", "sans-serif"],
        sans: ["var(--font-barlow)", "sans-serif"],
      },
      borderColor: {
        subtle: "rgba(242, 240, 235, 0.08)",
        accent: "rgba(245, 192, 0, 0.3)",
      },
    },
  },
  plugins: [],
};

export default config;
