import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: "#F54738",
        ink: "#0B0B0E",
        mist: "#F6F7FB",
        glass: "rgba(255,255,255,0.10)",
        glass2: "rgba(255,255,255,0.06)",
      },
      boxShadow: {
        soft: "0 20px 60px rgba(0,0,0,0.10)",
        glass: "0 10px 35px rgba(0,0,0,0.10)",
      },
      backdropBlur: {
        xs: "2px",
      },
      borderRadius: {
        xl2: "1.25rem",
      }
    },
  },
  plugins: [],
} satisfies Config;
