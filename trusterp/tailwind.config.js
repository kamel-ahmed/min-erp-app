const { heroui } = require("@heroui/theme");
import tailwindscrollbar from "tailwind-scrollbar";

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  important: true,
  darkMode: "class",
  plugins: [
    tailwindscrollbar(),
    heroui({
      layout: {
        dividerWeight: "1px",
        disabledOpacity: 0.45,
        fontSize: {
          tiny: "0.75rem",
          small: "0.875rem",
          medium: "0.9375rem",
          large: "1.125rem",
        },
        lineHeight: {
          tiny: "1rem",
          small: "1.25rem",
          medium: "1.5rem",
          large: "1.75rem",
        },
        radius: {
          small: "6px",
          medium: "8px",
          large: "12px",
        },
        borderWidth: {
          small: "1px",
          medium: "1px",
          large: "2px",
        },
      },
      themes: {
        light: {
          colors: {
            primary: {
              50: "#edfaf0",
              100: "#d5f2dc",
              200: "#aee5ba",
              300: "#7ed894",
              400: "#4ecb6f",
              500: "#3db85a", // Logo green
              600: "#2c9745",
              700: "#257639",
              800: "#1f5f2e",
              900: "#1a4d26",
              DEFAULT: "#3db85a",
              foreground: "#ffffff"
            },
            secondary: {
              50: "#ebf9fb",
              100: "#d1f0f5",
              200: "#a3e1eb",
              300: "#75d2e1",
              400: "#47c3d7",
              500: "#2aafc5", // Logo blue
              600: "#208c9e",
              700: "#196a77",
              800: "#13535f",
              900: "#0e444e",
              DEFAULT: "#2aafc5",
              foreground: "#ffffff"
            }
          }
        },
        dark: {
          colors: {
            background: {
              DEFAULT: "#121212"
            },
            content1: {
              DEFAULT: "#1e1e1e",
              foreground: "#f0f0f0"
            },
            content2: {
              DEFAULT: "#282828",
              foreground: "#f0f0f0"
            },
            content3: {
              DEFAULT: "#333333",
              foreground: "#f0f0f0"
            },
            content4: {
              DEFAULT: "#3e3e3e",
              foreground: "#f0f0f0"
            },
            primary: {
              50: "#1a4d26",
              100: "#1f5f2e",
              200: "#257639",
              300: "#2c9745",
              400: "#3db85a",
              500: "#4ecb6f", // Logo green (dark mode)
              600: "#7ed894",
              700: "#aee5ba",
              800: "#d5f2dc",
              900: "#edfaf0",
              DEFAULT: "#4ecb6f",
              foreground: "#000000"
            },
            secondary: {
              50: "#0e444e",
              100: "#13535f",
              200: "#196a77",
              300: "#208c9e",
              400: "#2aafc5",
              500: "#47c3d7", // Logo blue (dark mode)
              600: "#75d2e1",
              700: "#a3e1eb",
              800: "#d1f0f5",
              900: "#ebf9fb",
              DEFAULT: "#47c3d7",
              foreground: "#000000"
            }
          }
        }
      }
    }),
  ],
};
