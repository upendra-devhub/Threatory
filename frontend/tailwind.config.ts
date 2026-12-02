import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sg: ["var(--font-sg)", "system-ui", "sans-serif"],
        jb: ["var(--font-jb)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      colors: {
        brand: {
          DEFAULT: "#c81b1c",
          hover: "#b01617",
        },
        ink: "rgb(var(--ink) / <alpha-value>)",
        sub: "rgb(var(--sub) / <alpha-value>)",
        lab: "rgb(var(--lab) / <alpha-value>)",
        err: "rgb(var(--err) / <alpha-value>)",
        ok: "rgb(var(--ok) / <alpha-value>)",
        line: {
          DEFAULT: "rgb(var(--line-rgb) / .21)",
          soft: "rgb(var(--line-rgb) / .085)",
          strong: "rgb(var(--line-rgb) / var(--line-strong-a))",
        },
        wash: {
          1: "rgb(var(--line-rgb) / .04)",
          2: "rgb(var(--line-rgb) / .06)",
        },
        sev: {
          none: "rgb(var(--sev-none) / <alpha-value>)",
          "none-text": "rgb(var(--sev-none-text) / <alpha-value>)",
          low: "rgb(var(--sev-low) / <alpha-value>)",
          "low-text": "rgb(var(--sev-low-text) / <alpha-value>)",
          medium: "rgb(var(--sev-medium) / <alpha-value>)",
          "medium-text": "rgb(var(--sev-medium-text) / <alpha-value>)",
          high: "rgb(var(--sev-high) / <alpha-value>)",
          "high-text": "rgb(var(--sev-high-text) / <alpha-value>)",
        },
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
      },
      borderRadius: {
        lg: "0px",
        md: "0px",
        sm: "0px",
      },
    },
  },
  plugins: [],
};

export default config;
