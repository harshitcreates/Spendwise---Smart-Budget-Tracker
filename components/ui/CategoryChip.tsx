import React from "react";
import { Pressable, Text, View, StyleSheet } from "react-native";
import type { Category } from "@/types/expense";

interface CategoryMeta {
  emoji: string;
  label: string;
  color: string;
  softColor: string;
}

const CATEGORY_META: Record<Category, CategoryMeta> = {
  food: { emoji: "🍔", label: "Food", color: "#22C55E", softColor: "#E9FDF0" },
  transport: { emoji: "🚗", label: "Transport", color: "#378ADD", softColor: "#DBEAFE" },
  shopping: { emoji: "🛍️", label: "Shopping", color: "#7F77DD", softColor: "#EDE9FE" },
  bills: { emoji: "💡", label: "Bills", color: "#EF9F27", softColor: "#FEF3C7" },
  entertainment: { emoji: "🎮", label: "Fun", color: "#EC4899", softColor: "#FCE7F3" },
  other: { emoji: "📦", label: "Other", color: "#6B7280", softColor: "#F3F4F6" },
};

interface CategoryChipProps {
  category: Category;
  selected?: boolean;
  onPress?: () => void;
}

export function CategoryChip({ category, selected = false, onPress }: CategoryChipProps) {
  const meta = CATEGORY_META[category];

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={meta.label}
      accessibilityState={{ selected }}
      style={({ pressed }) => [
        styles.base,
        {
          backgroundColor: selected ? meta.softColor : "#FFFFFF",
          borderColor: selected ? meta.color : "#F1EFE8",
          opacity: pressed ? 0.8 : 1,
        },
      ]}
    >
      <Text style={styles.emoji}>{meta.emoji}</Text>
      <Text style={[styles.label, { color: selected ? meta.color : "#374151" }]}>
        {meta.label}
      </Text>
      {selected && <View style={[styles.dot, { backgroundColor: meta.color }]} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    gap: 6,
    minHeight: 44,
  },
  emoji: {
    fontSize: 14,
  },
  label: {
    fontFamily: "PlusJakartaSans-SemiBold",
    fontSize: 13,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginLeft: 2,
  },
});
