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
      themes: {
        light: {
          colors: {
            background: {
              DEFAULT: "#f8f8f8",
              foreground: "#1E293B"
            },
            default: {
              "100": "#F1F5FF",
              "200": "#DCE6F5"
            }
            ,
            primary: {
              DEFAULT: "#4FACFE",
              foreground: "#000000"
            },
            secondary: {
              DEFAULT: "#76c893",
              foreground: "#ffffff"
            },
            success: {
              foreground: "#ffffff"
            }
          }
        },
        dark: {
          colors: {
            background: {
              DEFAULT: "#0F172A",
              foreground: "#FFFFFF",
            },
            primary: {
              DEFAULT: "#47c3d7",
              foreground: "#FFFFFF",
            },
            secondary: {
              DEFAULT: "#4ecb6f",
              foreground: "#CBD5E1",
            },
            default: {
              "100": "#3d5173",
              "200": "#0F172A"
            },
            content1: {
              DEFAULT: "#1E293B",
              foreground: "#FFFFFF",
            },
            content2: {
              DEFAULT: "#282828",
              foreground: "#f0f0f0",
            },
            content3: {
              DEFAULT: "#333333",
              foreground: "#f0f0f0",
            },
            content4: {
              DEFAULT: "#3e3e3e",
              foreground: "#f0f0f0",
            },
          },
        }

      }
    }),
  ],
};
