/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      screens: {
        xxs: "390px",
        xs: "540px",
        mdPlus: "880px",
        xlPlus: "1480px",
        "3xl": "1600px",
      },
      boxShadow: {
        "adoption-partnership": "10px 10px 4px 0px #00000040",
        "adoption-card": "0px 3px 25px -12px #000004",
        "faq-shadow": "3px 4px 0px 0px #000000",
      },
      animation: {
        "column-up": "scrollUp 10s linear infinite alternate",
        "column-down": "scrollDown 10s linear infinite alternate",
        moveLeft: "moveLeft 20s linear infinite",
      },
      keyframes: {
        scrollUp: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-100%)" },
        },
        scrollDown: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(0%)" },
        },
        moveLeft: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-100%)" },
        },
      },
      backgroundImage: {
        "tokenomics-bg": "url('/images/tokenomics/tokenomics-bg.webp')",
        "header-bg-lg": "url('/images-v2/header/header-bg.webp')",
        "adoption-bg": "url('/images-v2/adoption/adoption-bg.webp')",
        "roadmap-card-shape": "url('/images-v2/roadmap/roadmap-card-shape.svg')",
        "roadmap-card-shape-right": "url('/images-v2/roadmap/roadmap-card-shape-left.svg')",
        "roadmap-line-sm": "url('/images-v2/roadmap/roadmap-line-sm.svg')",
      },

      maxHeight: {
        "full-available": "-webkit-fill-available",
        "full-available-moz": "-moz-available",
      },
      colors: {
        orange: "#FB944E",
        "dark-brown": "#381900",
        yellowish: "#FFB339",
        zeus: "#291F1A",
        primary: "#ED3F0A",
        secondary: "#FFD796",
      },
    },
  },
  plugins: [],
};
