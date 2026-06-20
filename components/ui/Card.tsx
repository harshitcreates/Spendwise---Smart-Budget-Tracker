import React from "react";
import { View, StyleSheet, ViewProps } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { shadows } from "@/theme/shadows";

export type CardVariant = "default" | "dark" | "tip" | "soft";

interface CardProps extends ViewProps {
  variant?: CardVariant;
  padded?: boolean;
  children: React.ReactNode;
  className?: string;
}

const variantBg: Record<Exclude<CardVariant, "dark">, string> = {
  default: "#FFFFFF",
  tip: "#E9FDF0",
  soft: "#F4F1EA",
};

export function Card({ variant = "default", padded = true, children, style, ...rest }: CardProps) {
  if (variant === "dark") {
    return (
      <LinearGradient
        colors={["#091812", "#1A5133"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.base, padded && styles.padded, style]}
        {...rest}
      >
        {children}
      </LinearGradient>
    );
  }

  return (
    <View
      style={[
        styles.base,
        { backgroundColor: variantBg[variant] },
        variant === "default" && shadows.card,
        padded && styles.padded,
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    borderRadius: 14,
    overflow: "hidden",
  },
  padded: {
    padding: 20,
  },
});
