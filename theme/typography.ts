export const typography = {
  display: {
    fontFamily: "Fraunces",
    fontSize: 44,
    lineHeight: 46,
  },
  h1: {
    fontFamily: "Fraunces",
    fontSize: 28,
    lineHeight: 34,
  },
  h2: {
    fontFamily: "Fraunces",
    fontSize: 22,
    lineHeight: 28,
  },
  numberLarge: {
    fontFamily: "Fraunces",
    fontSize: 36,
    lineHeight: 40,
  },
  bodyLarge: {
    fontFamily: "PlusJakartaSans",
    fontSize: 16,
    lineHeight: 24,
  },
  bodyMedium: {
    fontFamily: "PlusJakartaSans",
    fontSize: 14,
    lineHeight: 21,
  },
  bodySmall: {
    fontFamily: "PlusJakartaSans",
    fontSize: 13,
    lineHeight: 20,
  },
  // Bold/semibold styles use explicit font names — do NOT add fontWeight alongside these
  caption: {
    fontFamily: "PlusJakartaSans-Bold",
    fontSize: 11,
    lineHeight: 14,
    letterSpacing: 1.1,
  },
  button: {
    fontFamily: "PlusJakartaSans-Bold",
    fontSize: 15,
    lineHeight: 20,
  },
  label: {
    fontFamily: "PlusJakartaSans-SemiBold",
    fontSize: 13,
    lineHeight: 18,
  },
} as const;

export type TypographyToken = keyof typeof typography;
