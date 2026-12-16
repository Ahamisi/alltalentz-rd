// Semantic colour from app/tokens.css, with Tailwind opacity support.
const v = (name) => `rgb(var(--at-${name}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./fragments/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        primary: "#000000",
        secondary: "#F99621",

        // ── All Talentz 2026 tokens (app/tokens.css) ──
        surface: {
          DEFAULT: v("bg"),
          subtle: v("bg-subtle"),
          muted: v("bg-muted"),
          raised: v("bg-raised"),
          inverse: v("bg-inverse"),
          brand: v("bg-brand-subtle"),
        },
        content: {
          DEFAULT: v("fg"),
          secondary: v("fg-secondary"),
          muted: v("fg-muted"),
          disabled: v("fg-disabled"),
          inverse: v("fg-inverse"),
          brand: v("fg-brand"),
        },
        line: { DEFAULT: v("border"), strong: v("border-strong") },
        brand: {
          DEFAULT: v("brand"),
          hover: v("brand-hover"),
          fg: v("brand-fg"),
          // static brand scale used by illustrations / gradients
          50: "#FFF8EF",
          100: "#FFF6EB",
          200: "#FFE9CC",
          300: "#FFB45A",
          400: "#FBA943",
          500: "#F99621",
          600: "#E07E0B",
          700: "#A65A08",
          800: "#8A4004",
          950: "#3A1D04",
        },
        accent: v("accent"),
        success: { DEFAULT: v("success"), subtle: v("success-subtle"), fg: v("success-fg") },
        danger: { DEFAULT: v("danger"), subtle: v("danger-subtle"), fg: v("danger-fg") },
        warning: { DEFAULT: v("warning"), subtle: v("warning-subtle"), fg: v("warning-fg") },
        info: { DEFAULT: v("info"), subtle: v("info-subtle"), fg: v("info-fg") },
      },
      fontFamily: {
        geist: ["var(--font-geist)", "system-ui", "sans-serif"],
        "geist-mono": ["var(--font-geist-mono)", "ui-monospace", "monospace"],
        poppins: ["var(--font-poppins)", "sans-serif"],
        serif: ["var(--font-instrument-serif)", "Georgia", "serif"],
        montserrat: ["var(--font-montserrat)", "sans-serif"],
      },
      fontSize: {
        // Figma text styles: [size, { lineHeight, letterSpacing, fontWeight }]
        "display-lg": ["64px", { lineHeight: "72px", letterSpacing: "-1.28px", fontWeight: "700" }],
        "display-md": ["56px", { lineHeight: "64px", letterSpacing: "-1.12px", fontWeight: "700" }],
        "display-sm": ["48px", { lineHeight: "56px", letterSpacing: "-0.48px", fontWeight: "700" }],
        "heading-xl": ["40px", { lineHeight: "48px", letterSpacing: "-0.4px", fontWeight: "600" }],
        "heading-lg": ["32px", { lineHeight: "40px", letterSpacing: "-0.32px", fontWeight: "600" }],
        "heading-md": ["28px", { lineHeight: "36px", letterSpacing: "-0.28px", fontWeight: "600" }],
        "heading-sm": ["24px", { lineHeight: "32px", fontWeight: "600" }],
        "heading-xs": ["20px", { lineHeight: "28px", fontWeight: "600" }],
        "body-lg": ["18px", { lineHeight: "28px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "24px", fontWeight: "400" }],
        "body-sm": ["14px", { lineHeight: "20px", fontWeight: "400" }],
        "label-lg": ["16px", { lineHeight: "24px", fontWeight: "500" }],
        "label-md": ["14px", { lineHeight: "20px", fontWeight: "500" }],
        "label-sm": ["12px", { lineHeight: "16px", fontWeight: "500" }],
        caption: ["12px", { lineHeight: "16px", fontWeight: "400" }],
        overline: ["12px", { lineHeight: "16px", letterSpacing: "0.48px", fontWeight: "600" }],
        "code-md": ["14px", { lineHeight: "20px" }],
        "code-sm": ["12px", { lineHeight: "16px" }],
      },
      boxShadow: {
        // Figma effect styles: elevation/shadow/*
        raised: "0 1px 2px rgba(0,0,0,0.16)",
        overflow: "0 0 8px rgba(0,0,0,0.16)",
        overlay: "0 8px 24px rgba(0,0,0,0.16), 0 2px 6px rgba(0,0,0,0.08)",
        "overlay-light": "0 8px 16px -4px rgba(13,13,18,0.16), 0 0 1px rgba(13,13,18,0.2)",
      },
      transitionTimingFunction: {
        // Figma prototype easings
        "out-back": "cubic-bezier(0.34, 1.56, 0.64, 1)",
        "figma-out": "cubic-bezier(0, 0, 0.58, 1)",
        "figma-in-out": "cubic-bezier(0.42, 0, 0.58, 1)",
        "in-out-cubic": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "skew-bg": "url('/skew-bg.svg')",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      animation: {
        marquee: "marquee 25s linear infinite",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
        shrink: {
          "0%": { width: "100%" },
          "100%": { width: "0%" },
        },
      },
    },
  },
  plugins: [],
};
