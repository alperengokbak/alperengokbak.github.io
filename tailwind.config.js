export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily: {
      display: ["'Space Grotesk'", "ui-sans-serif", "system-ui", "sans-serif"],
      sans: ["'IBM Plex Sans'", "system-ui", "sans-serif"],
      mono: ["'JetBrains Mono'", "monospace"],
    },
    extend: {
      colors: {
        // Read from theme.css rather than repeating the hex, so accent utilities follow
        // the active theme. <alpha-value> is what keeps `border-accent/60` working.
        accent: {
          DEFAULT: "rgb(var(--accent-rgb) / <alpha-value>)",
          soft: "rgb(var(--accent-soft-rgb) / <alpha-value>)",
        },
      },
      boxShadow: {
        // Same accent token, so the glow tracks the theme instead of staying orange.
        glow: "0 0 35px rgb(var(--accent-rgb) / 0.35)",
        overlay: "0 25px 80px rgba(2, 6, 23, 0.6)",
      },
    },
    screens: {
      xs: "340px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
    },
  },

  plugins: [],
};
