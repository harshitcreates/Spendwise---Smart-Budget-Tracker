/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        // Money Green scale
        money: {
          50: "#E9FDF0",
          100: "#CFF8DD",
          200: "#A7F0C2",
          300: "#6FE59A",
          400: "#2ED66F",
          500: "#22C55E",
          600: "#16A34A",
          700: "#15803D",
          800: "#166534",
          900: "#14532D",
        },

        // Penny mascot tones
        penny: {
          face: "#E0FCE8",
          body: "#86EFAC",
          accent: "#4ADE80",
          deep: "#166534",
          detail: "#14532D",
        },

        // Warm neutrals
        page: "#F4F1EA",
        background: "#F9FAFB",
        card: "#FFFFFF",
        line: "#F1EFE8",

        // Text colors (usable as text-primary, text-secondary etc)
        primary: "#111827",
        medium: "#374151",
        secondary: "#6B7280",
        tertiary: "#9CA3AF",

        // Semantic
        error: {
          DEFAULT: "#EF4444",
          soft: "#FEE2E2",
        },
        warning: {
          DEFAULT: "#EF9F27",
          soft: "#FEF3C7",
        },
        info: {
          DEFAULT: "#378ADD",
          soft: "#DBEAFE",
        },
        accent: {
          DEFAULT: "#7F77DD",
          soft: "#EDE9FE",
        },

        // Category
        category: {
          food: "#22C55E",
          transport: "#378ADD",
          shopping: "#7F77DD",
          bills: "#EF9F27",
          entertainment: "#EC4899",
          other: "#6B7280",
        },

        // Backward compat aliases
        bg: "#F9FAFB",
        textPrimary: "#111827",
        textSecondary: "#6B7280",
        textTertiary: "#9CA3AF",
        green50: "#F0FDF4",
        green100: "#DCFCE7",
        green300: "#86EFAC",
        green500: "#22C55E",
        green600: "#16A34A",
        green700: "#15803D",
        green900: "#14532D",
        spendRed: "#EF4444",
        amber: "#EF9F27",
        transportBlue: "#378ADD",
        shoppingPurple: "#7F77DD",
      },

      fontFamily: {
        fraunces: ["Fraunces", "serif"],
        jakarta: ["PlusJakartaSans", "sans-serif"],
      },

      borderRadius: {
        xs: "4px",
        sm: "8px",
        md: "14px",
        lg: "20px",
        xl: "28px",
        full: "999px",
      },

      spacing: {
        xs: "4px",
        sm: "8px",
        md: "12px",
        base: "16px",
        lg: "24px",
        xl: "32px",
        "2xl": "48px",
      },
    },
  },
  plugins: [],
};
