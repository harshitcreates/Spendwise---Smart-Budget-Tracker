import React from "react";
import { Image, View, StyleSheet } from "react-native";
import type { PennyMood } from "@/types/expense";
import { images } from "@/constants/images";

export type PennySize = "sm" | "md" | "lg" | "xl";

interface PennyProps {
  mood?: PennyMood;
  size?: PennySize;
  animate?: boolean;
}

const SIZE_MAP: Record<PennySize, number> = {
  sm: 56,
  md: 88,
  lg: 120,
  xl: 160,
};

const MOOD_IMAGE: Record<PennyMood, keyof typeof images> = {
  default: "pennyDefault",
  waving: "pennyWaving",
  celebrating: "pennyCelebrating",
  thinking: "pennyThinking",
  concerned: "pennyConcerned",
  sleeping: "pennySleeping",
};

export function Penny({ mood = "default", size = "md" }: PennyProps) {
  const dimension = SIZE_MAP[size];
  const imageKey = MOOD_IMAGE[mood];
  const source = images[imageKey];

  return (
    <View
      style={[styles.container, { width: dimension, height: dimension }]}
      accessibilityLabel={`Penny mascot — ${mood}`}
      accessibilityRole="image"
    >
      <Image
        source={source}
        style={{ width: dimension, height: dimension }}
        resizeMode="contain"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
});
