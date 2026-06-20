export const colors = {
  // Primary Money Green
  money50: "#E9FDF0",
  money100: "#CFF8DD",
  money200: "#A7F0C2",
  money300: "#6FE59A",
  money400: "#2ED66F",
  money500: "#22C55E",
  money600: "#16A34A",
  money700: "#15803D",
  money800: "#166534",
  money900: "#14532D",

  // Penny Mascot Tones
  pennyFace: "#E0FCE8",
  pennyBody: "#86EFAC",
  pennyAccent: "#4ADE80",
  pennyDeep: "#166534",
  pennyDetail: "#14532D",

  // Warm Neutrals
  page: "#F4F1EA",
  background: "#F9FAFB",
  card: "#FFFFFF",
  line: "#F1EFE8",

  // Text
  textPrimary: "#111827",
  textMedium: "#374151",
  textSecondary: "#6B7280",
  textTertiary: "#9CA3AF",

  // Semantic
  error: "#EF4444",
  errorSoft: "#FEE2E2",
  warning: "#EF9F27",
  warningSoft: "#FEF3C7",
  info: "#378ADD",
  infoSoft: "#DBEAFE",
  accent: "#7F77DD",
  accentSoft: "#EDE9FE",

  // Category colors
  food: "#22C55E",
  transport: "#378ADD",
  shopping: "#7F77DD",
  bills: "#EF9F27",
  entertainment: "#EC4899",
  other: "#6B7280",
} as const;

export type ColorToken = keyof typeof colors;
