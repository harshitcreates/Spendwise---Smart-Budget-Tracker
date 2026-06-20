import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";

interface PillProps {
  active?: boolean;
  children: React.ReactNode;
  onPress?: () => void;
}

export function Pill({ active = false, children, onPress }: PillProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={({ pressed }) => [
        styles.base,
        active ? styles.active : styles.inactive,
        { opacity: pressed ? 0.75 : 1 },
      ]}
    >
      <Text style={[styles.label, active ? styles.labelActive : styles.labelInactive]}>
        {children}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 999,
    paddingVertical: 10,
    paddingHorizontal: 18,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 44,
  },
  active: {
    backgroundColor: "#111827",
  },
  inactive: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#F1EFE8",
  },
  label: {
    fontFamily: "PlusJakartaSans-Bold",
    fontSize: 14,
  },
  labelActive: {
    color: "#FFFFFF",
  },
  labelInactive: {
    color: "#374151",
  },
});
