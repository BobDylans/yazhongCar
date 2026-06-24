/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{astro,html,js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        yazhong: {
          accent: "#c8a45c",
          "accent-hover": "#dbb96e",
          "accent-dim": "#8a7240",
          bg: "#0a0a0a",
          "bg-alt": "#111111",
          "bg-card": "#1a1a1a",
          border: "#2a2a2a",
          green: "#25D366",
        },
      },
      fontFamily: {
        display: ['"Playfair Display"', "Georgia", "serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "sans-serif"],
      },
    },
  },
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        dark: {
          primary: "#c8a45c",
          "primary-content": "#0a0a0a",
          secondary: "#25D366",
          "secondary-content": "#0a0a0a",
          accent: "#c8a45c",
          "accent-content": "#0a0a0a",
          neutral: "#2a2a2a",
          "neutral-content": "#f0f0f0",
          "base-100": "#0a0a0a",
          "base-200": "#111111",
          "base-300": "#1a1a1a",
          "base-content": "#f0f0f0",
          info: "#3b82f6",
          success: "#22c55e",
          warning: "#f59e0b",
          error: "#ef4444",
          "--rounded-box": "0.75rem",
          "--rounded-btn": "0.375rem",
          "--rounded-badge": "0.25rem",
          "--animation-btn": "0.25s",
          "--animation-input": "0.2s",
          "--btn-focus-scale": "0.95",
          "--border-btn": "1px",
          "--tab-border": "1px",
          "--tab-radius": "0.5rem",
        },
      },
    ],
  },
};
