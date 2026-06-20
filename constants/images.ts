// Centralized image imports for Spendwise.

export const images = {
  // Penny mascot moods
  pennyDefault: require("@/assets/images/penny-default.png"),
  pennyWaving: require("@/assets/images/penny-waving.png"),
  pennyCelebrating: require("@/assets/images/penny-celebrating.png"),
  pennyThinking: require("@/assets/images/penny-thinking.png"),
  pennyConcerned: require("@/assets/images/penny-concerned.png"),
  pennySleeping: require("@/assets/images/penny-sleeping.png"),

  // App icon / splash
  icon: require("@/assets/images/icon.png"),
  splash: require("@/assets/images/splash-icon.png"),
} as const;

export type ImageKey = keyof typeof images;
