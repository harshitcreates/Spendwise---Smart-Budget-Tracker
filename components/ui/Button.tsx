import React, { useState } from "react";
import {
  Pressable,
  Text,
  ActivityIndicator,
  View,
  StyleSheet,
} from "react-native";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  children: React.ReactNode;
  onPress?: () => void;
  accessibilityLabel?: string;
}

export function Button({
  variant = "primary",
  size = "md",
  disabled = false,
  loading = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  children,
  onPress,
  accessibilityLabel,
}: ButtonProps) {
  const [pressed, setPressed] = useState(false);
  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityLabel={
        accessibilityLabel ??
        (typeof children === "string" ? children : undefined)
      }
      accessibilityState={{ disabled: isDisabled }}
      style={[
        styles.base,
        sizeStyles[size],
        variantStyles[variant],
        fullWidth && styles.fullWidth,
        (pressed || isDisabled) && styles.dimmed,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={
            variant === "primary" || variant === "secondary"
              ? "#FFFFFF"
              : "#22C55E"
          }
          size="small"
        />
      ) : (
        <View style={styles.inner}>
          {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}
          <Text
            allowFontScaling={false}
            style={[styles.label, labelSizeStyles[size], labelColorStyles[variant]]}
          >
            {children}
          </Text>
          {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
        </View>
      )}
    </Pressable>
  );
}

// All styles pre-defined in StyleSheet — no style functions, no inline objects.
// This avoids NativeWind's Pressable wrapper dropping backgroundColor.

const styles = StyleSheet.create({
  base: {
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },
  fullWidth: {
    width: "100%",
  },
  dimmed: {
    opacity: 0.7,
  },
  inner: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  label: {
    fontFamily: "PlusJakartaSans-Bold",
  },
  iconLeft: {
    marginRight: 8,
  },
  iconRight: {
    marginLeft: 8,
  },
});

const sizeStyles = StyleSheet.create({
  sm: { height: 44, paddingHorizontal: 16 },
  md: { height: 52, paddingHorizontal: 20 },
  lg: { height: 58, paddingHorizontal: 24 },
});

const variantStyles = StyleSheet.create({
  primary:   { backgroundColor: "#22C55E" },
  secondary: { backgroundColor: "#111827" },
  outline:   { backgroundColor: "transparent", borderWidth: 1.5, borderColor: "#E5E7EB" },
  ghost:     { backgroundColor: "transparent" },
});

const labelSizeStyles = StyleSheet.create({
  sm: { fontSize: 13, lineHeight: 13 },
  md: { fontSize: 15, lineHeight: 15 },
  lg: { fontSize: 16, lineHeight: 16 },
});

const labelColorStyles = StyleSheet.create({
  primary:   { color: "#FFFFFF" },
  secondary: { color: "#FFFFFF" },
  outline:   { color: "#111827" },
  ghost:     { color: "#22C55E" },
});
