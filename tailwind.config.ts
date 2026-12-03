import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand. Primary carries all text, links and solid buttons.
        // Lime is decorative only: rules, dots, the logo mark, small highlights.
        // Lime is 2.19:1 on white, so it must never carry text on a light surface.
        brand: {
          primary: "#176331",
          "primary-dark": "#0f4a24",
          lime: "#8abe53",
        },

        // Surfaces
        bg: "#ffffff",
        surface: "#f5f7f4",

        // Text. ink 16.89:1 and ink-secondary 7.20:1 on white, both AA.
        // muted is 3.70:1, so it is reserved for large decorative numerals
        // and non-text use, never for body copy.
        ink: {
          DEFAULT: "#10201a",
          secondary: "#4b5b52",
        },
        muted: "#7b887f",

        // Hairlines and dividers. "field" is the form control boundary: it is
        // 3.70:1 on white, clearing WCAG 1.4.11's 3:1 for UI components, which
        // the lighter DEFAULT hairline does not. Keep it separate from the
        // muted text token so a text tweak cannot push fields below 3:1.
        line: {
          DEFAULT: "#e3e8e4",
          strong: "#cfd6d0",
          field: "#7b887f",
        },
      },
      fontFamily: {
        display: ["var(--font-outfit)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
