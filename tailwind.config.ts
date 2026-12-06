import type { Config } from "tailwindcss";

// Colours are CSS variables (see app/globals.css) so light/dark is a
// single attribute flip on <html data-theme="...">.
const rgb = (v: string) => `rgb(var(${v}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: rgb("--paper"),
        soft: rgb("--soft"),
        ink: rgb("--ink"),
        muted: rgb("--muted"),
        accent: rgb("--accent"),
        "on-accent": rgb("--on-accent"),
        invert: {
          DEFAULT: rgb("--invert-bg"),
          fg: rgb("--invert-fg"),
          muted: rgb("--invert-muted"),
          accent: rgb("--invert-accent"),
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      keyframes: {
        rise: {
          "0%": { transform: "translateY(110%)" },
          "100%": { transform: "translateY(0)" },
        },
        ping2: {
          "0%": { transform: "scale(1)", opacity: "0.6" },
          "80%, 100%": { transform: "scale(2.4)", opacity: "0" },
        },
      },
      animation: {
        rise: "rise 1.1s cubic-bezier(0.2, 0.8, 0.2, 1) both",
        ping2: "ping2 2s cubic-bezier(0, 0, 0.2, 1) infinite",
      },
    },
  },
  plugins: [],
};
export default config;
