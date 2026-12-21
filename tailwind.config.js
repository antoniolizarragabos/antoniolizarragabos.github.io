/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html"],
  theme: {
    extend: {
      colors: {
        ink: "#0b0b0b",
        coal: "#141414",
        panel: "#1a1a1a",
        line: "#2a2a2a",
        gold: "#e9c349",
        "gold-bright": "#f2ca50",
        "gold-deep": "#c9a22e",
        muted: "#a8a29a",
        sand: "#d0c5af"
      },
      fontFamily: {
        display: ["Montserrat", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"]
      },
      maxWidth: { site: "1200px" }
    }
  }
};
