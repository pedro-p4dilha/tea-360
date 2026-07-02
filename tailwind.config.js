/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        orange: {
          brand: "#F97316",
          dark: "#C2410C",
          soft: "#FFEDD5",
          warm: "#FFF7ED",
        },
        ink: "#0F172A",
        body: "#334155",
        care: "#22C55E",
        support: "#8B5CF6",
      },
      boxShadow: {
        soft: "0 18px 45px rgba(15, 23, 42, 0.10)",
      },
    },
  },
  plugins: [],
};
