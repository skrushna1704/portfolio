import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        "muted-foreground": "var(--muted-foreground)",
        card: "var(--card)",
        border: "var(--border)",
        cyan: "var(--accent-cyan)",
        blue: "var(--accent-blue)",
        purple: "var(--accent-purple)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      backgroundImage: {
        "brand-gradient":
          "linear-gradient(135deg, var(--accent-cyan), var(--accent-blue), var(--accent-purple))",
        aurora:
          "radial-gradient(ellipse 80% 50% at 20% -10%, rgba(0,229,255,0.18), transparent), radial-gradient(ellipse 60% 40% at 80% 0%, rgba(170,0,255,0.16), transparent), radial-gradient(ellipse 50% 30% at 50% 100%, rgba(41,121,255,0.12), transparent)",
      },
      boxShadow: {
        glow: "0 0 40px rgba(0, 229, 255, 0.15)",
      },
    },
  },
  plugins: [],
};

export default config;
