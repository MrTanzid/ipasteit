import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // 3-Color Palette: Black, Ice White, Aurora Green
        aurora: "var(--aurora)",
        "aurora-glow": "var(--aurora-glow)",
        primary: "var(--primary)",
        "primary-container": "var(--primary-container)",
        "on-primary": "var(--on-primary)",

        surface: "var(--surface)",
        "surface-container": "var(--surface-container)",
        "surface-container-lowest": "var(--surface-container-lowest)",
        "surface-container-low": "var(--surface-container-low)",
        "surface-container-high": "var(--surface-container-high)",
        "surface-container-highest": "var(--surface-container-highest)",

        "on-surface": "var(--on-surface)",
        "on-surface-variant": "var(--on-surface-variant)",
        outline: "var(--outline)",
        "outline-variant": "var(--outline-variant)",

        secondary: "var(--on-surface-variant)",
        "secondary-container": "var(--surface-container-high)",
        "on-secondary-container": "var(--on-surface)",
        "secondary-fixed": "var(--surface-container-low)",
        "on-secondary-fixed": "var(--on-surface)",

        tertiary: "var(--primary)",
        "tertiary-container": "var(--primary-container)",
        "on-tertiary": "var(--on-primary)",
        "on-tertiary-container": "var(--on-primary)",

        error: "#EF4444",
        "error-container": "rgba(239, 68, 68, 0.12)",
        "on-error-container": "#F87171",
        "on-error": "#FFFFFF",

        // Palette aliases for direct semantic usage
        "brand-black": "#06080C",
        "brand-ice": "#F4F7FB",
        "brand-aurora": "#00E599",
      },
      borderRadius: {
        DEFAULT: "0.125rem",
        sm: "0.125rem",
        md: "0.25rem",
        lg: "0.375rem",
        xl: "0.5rem",
        full: "0.75rem",
      },
      spacing: {
        "space-xs": "0.25rem",
        "space-sm": "0.5rem",
        "space-md": "0.75rem",
        "space-lg": "1rem",
        "space-xl": "1.5rem",
        margin: "1rem",
        "margin-md": "1.5rem",
        "margin-lg": "2rem",
        "gutter-sm": "0.75rem",
        gutter: "1rem",
        "gutter-lg": "1.5rem",
      },
      fontSize: {
        "headline-lg": ["1.75rem", { lineHeight: "2.125rem", letterSpacing: "-0.02em" }],
        "headline-md": ["1.375rem", { lineHeight: "1.75rem", letterSpacing: "-0.015em" }],
        "headline-sm": ["1.125rem", { lineHeight: "1.5rem", letterSpacing: "-0.01em" }],
        "body-lg": ["1rem", { lineHeight: "1.5rem" }],
        "body-md": ["0.875rem", { lineHeight: "1.375rem" }],
        "body-sm": ["0.8125rem", { lineHeight: "1.25rem" }],
        "label-md": ["0.8125rem", { lineHeight: "1.125rem" }],
        "label-mono": ["0.75rem", { lineHeight: "1rem" }],
        "code-lg": ["1rem", { lineHeight: "1.5rem" }],
        "code-md": ["0.875rem", { lineHeight: "1.375rem" }],
        "code-sm": ["0.75rem", { lineHeight: "1.125rem" }],
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
        "body-lg": ["var(--font-inter)", "Inter", "sans-serif"],
        "body-md": ["var(--font-inter)", "Inter", "sans-serif"],
        "body-sm": ["var(--font-inter)", "Inter", "sans-serif"],
        "headline-lg": ["var(--font-inter)", "Inter", "sans-serif"],
        "headline-md": ["var(--font-inter)", "Inter", "sans-serif"],
        "headline-sm": ["var(--font-inter)", "Inter", "sans-serif"],
        "code-lg": ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
        "code-md": ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
        "code-sm": ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
        "label-md": ["var(--font-inter)", "Inter", "sans-serif"],
        "label-mono": ["var(--font-jetbrains)", "JetBrains Mono", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
