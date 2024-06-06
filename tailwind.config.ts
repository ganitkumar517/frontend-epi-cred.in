import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontSize: {
        "xs-regular": [
          "10px",
          { lineHeight: "120%", fontWeight: "400", fontFamily: "Montserrat" },
        ],
        "xs-bold": [
          "10px",
          { lineHeight: "120%", fontWeight: "700", fontFamily: "Montserrat" },
        ],
        "sm-regular": [
          "13px",
          { lineHeight: "120%", fontWeight: "400", fontFamily: "Montserrat" },
        ],
        "sm-bold": [
          "13px",
          { lineHeight: "120%", fontWeight: "700", fontFamily: "Montserrat" },
        ],
        "base-regular": [
          "16px",
          { lineHeight: "120%", fontWeight: "400", fontFamily: "Montserrat" },
        ],
        "base-bold": [
          "16px",
          { lineHeight: "120%", fontWeight: "700", fontFamily: "Montserrat" },
        ],
        "lg-regular": [
          "20px",
          { lineHeight: "120%", fontWeight: "400", fontFamily: "Montserrat" },
        ],
        "lg-bold": [
          "20px",
          { lineHeight: "120%", fontWeight: "700", fontFamily: "Montserrat" },
        ],
        "h6-regular": [
          "25px",
          { lineHeight: "120%", fontWeight: "400", fontFamily: "Montserrat" },
        ],
        "h6-bold": [
          "25px",
          { lineHeight: "120%", fontWeight: "700", fontFamily: "Montserrat" },
        ],
        "h5-regular": [
          "31px",
          { lineHeight: "120%", fontWeight: "400", fontFamily: "Montserrat" },
        ],
        "h5-bold": [
          "31px",
          { lineHeight: "120%", fontWeight: "700", fontFamily: "Montserrat" },
        ],
        "h4-regular": [
          "39px",
          { lineHeight: "120%", fontWeight: "400", fontFamily: "Montserrat" },
        ],
        "h4-bold": [
          "39px",
          { lineHeight: "120%", fontWeight: "700", fontFamily: "Montserrat" },
        ],
        "h3-regular": [
          "49px",
          { lineHeight: "120%", fontWeight: "400", fontFamily: "Montserrat" },
        ],
        "h3-bold": [
          "49px",
          { lineHeight: "120%", fontWeight: "700", fontFamily: "Montserrat" },
        ],
        "h2-regular": [
          "61px",
          { lineHeight: "120%", fontWeight: "400", fontFamily: "Montserrat" },
        ],
        "h2-bold": [
          "61px",
          { lineHeight: "120%", fontWeight: "700", fontFamily: "Montserrat" },
        ],
        "h1-regular": [
          "76px",
          { lineHeight: "120%", fontWeight: "400", fontFamily: "Montserrat" },
        ],
        "h1-bold": [
          "76px",
          { lineHeight: "120%", fontWeight: "700", fontFamily: "Inter" },
        ],
      },
      fontFamily: {
        montserrat: ['Montserrat'],
      },
      colors: {
        primary: {
          50: "#fcedea",
          75: "#f4b4ab",
          100: "#ef9488",
          200: "#e86654",
          300: "#e34731",
          400: "#9f3222",
          500: "#8a2b1e",
        },
        secondary: {
          50: "#e6e6e6",
          75: "#969696",
          100: "#6b6b6b",
          200: "#2b2b2b",
          300: "#000000",
          400: "#000000",
          500: "#000000",
        },
        success: {
          50: "#ecfcec",
          75: "#b1f1b0",
          100: "#91eb8f",
          200: "#61e35f",
          300: "#41dd3e",
          400: "#2e9b2b",
          500: "#288726",
        },
        warning: {
          50: "#fef8e9",
          75: "#f9e2a6",
          100: "#f6d682",
          200: "#f3c44c",
          300: "#f0b827",
          400: "#a8811b",
          500: "#927018",
        },
        danger: {
          50: "#fee8e8",
          75: "#fb9f9f",
          100: "#f97878",
          200: "#f73e3e",
          300: "#f51616",
          400: "#ac0f0f",
          500: "#950d0d",
        },
        neutrals: {
          0: "#ffffff",
          10: "#fafbfb",
          20: "#f5f6f7",
          30: "#ebedf0",
          40: "#dfe2e6",
          50: "#c2c7d0",
          60: "#b3b9c4",
          70: "#a6aebb",
          80: "#98a1b0",
          90: "#8993a4",
          100: "#7a8699",
          200: "#6b788e",
          300: "#5d6b82",
          400: "#505f79",
          500: "#42526d",
          600: "#354764",
          700: "#243757",
          800: "#15294b",
          900: "#091e42",
        },
      },
      borderRadius: {
        10: "10px",
      },
      boxShadow: {
        'custom': '0px 8px 48px 0px rgba(227, 71, 49, 0.16)',
        'faq': '0px 20px 50px 0px rgba(227, 71, 49, 0.08)',
      },
      backgroundImage: {
        'custom-gradient': 'linear-gradient(180deg, rgba(227, 71, 49, 0.05) 0%, rgba(18, 20, 29, 0.05) 100%)',
      },
    },
  },
  plugins: [],
};
export default config;