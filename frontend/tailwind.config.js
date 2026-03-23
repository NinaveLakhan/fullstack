/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(30px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },

        scaleCheck: {
          "0%": { transform: "scale(0)", opacity: "0" },
          "60%": { transform: "scale(1.2)", opacity: "1" },
          "100%": { transform: "scale(1)", opacity: "1" },
        },

        progress: {
          "0%": { width: "0%" },
          "100%": { width: "100%" },
        },
      },

      animation: {
        fadeInUp: "fadeInUp 0.8s ease-out forwards",
        scaleCheck: "scaleCheck 0.6s ease-out forwards",
        progress: "progress 3s linear forwards",
      },
    },
  },
  plugins: [],
};
