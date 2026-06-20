import React from "react";
import { View, Text, StyleSheet } from "react-native";
import type { PennyMood } from "@/types/expense";
import { Penny } from "./Penny";
import { shadows } from "@/theme/shadows";

interface PennyTipProps {
  mood?: PennyMood;
  title?: string;
  body: string;
}

// Mood-to-background-color mapping for the tip card
const MOOD_BG: Record<PennyMood, string> = {
  default: "#E9FDF0",
  waving: "#E9FDF0",
  celebrating: "#CFF8DD",
  thinking: "#EDE9FE",
  concerned: "#FEF3C7",
  sleeping: "#F4F1EA",
};

const MOOD_ACCENT: Record<PennyMood, string> = {
  default: "#16A34A",
  waving: "#16A34A",
  celebrating: "#15803D",
  thinking: "#7F77DD",
  concerned: "#EF9F27",
  sleeping: "#6B7280",
};

export function PennyTip({ mood = "default", title, body }: PennyTipProps) {
  const bg = MOOD_BG[mood];
  const accent = MOOD_ACCENT[mood];

  return (
    <View style={[styles.card, { backgroundColor: bg }, shadows.soft]}>
      <View style={styles.pennyCol}>
        <Penny mood={mood} size="sm" />
      </View>
      <View style={styles.content}>
        {title && (
          <Text style={[styles.title, { color: accent }]}>{title}</Text>
        )}
        <Text style={styles.body}>{body}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "flex-start",
    borderRadius: 20,
    padding: 16,
    gap: 12,
  },
  pennyCol: {
    paddingTop: 2,
  },
  content: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontFamily: "PlusJakartaSans-Bold",
    fontSize: 13,
    letterSpacing: 0.2,
  },
  body: {
    fontFamily: "PlusJakartaSans",
    fontSize: 14,
    color: "#374151",
    lineHeight: 20,
  },
});
