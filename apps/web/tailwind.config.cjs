const path = require("node:path");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    path.join(__dirname, "src/**/*.{js,ts,jsx,tsx,mdx}"),
    path.join(__dirname, "../../packages/ui/src/**/*.{js,ts,jsx,tsx}"),
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy: "#0B2348",
          gold: "#F2A900",
          deep: "#071A35",
          cool: "#F2F5F9",
        },
      },
    },
  },
  plugins: [],
};
