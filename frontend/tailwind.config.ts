import type { Config } from "tailwindcss";

const config: Config = {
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
        err: "#ff5a5b",
        ink: "#ffffff",
        sub: "#e6e6e6",
        lab: "#949494",
        line: {
          DEFAULT: "rgba(255,255,255,.21)",
          soft: "rgba(255,255,255,.085)",
        },
        ok: "#34d399",
        sev: {
          none: "#34d399",
          low: "#facc15",
          medium: "#fb923c",
          high: "#ff5a5b",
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
