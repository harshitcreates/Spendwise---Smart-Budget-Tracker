import React from "react";
import { Pressable, View, Text, StyleSheet } from "react-native";
import { ChevronRight } from "lucide-react-native";
import { shadows } from "@/theme/shadows";

interface SettingsRowProps {
  title: string;
  description?: string;
  leftIcon?: React.ReactNode;
  rightElement?: React.ReactNode;
  onPress?: () => void;
}

export function SettingsRow({
  title,
  description,
  leftIcon,
  rightElement,
  onPress,
}: SettingsRowProps) {
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={title}
        style={({ pressed }) => [styles.base, shadows.soft, pressed && { opacity: 0.75 }]}
      >
        {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          {description && <Text style={styles.description}>{description}</Text>}
        </View>
        <View style={styles.right}>
          {rightElement ?? <ChevronRight size={18} color="#9CA3AF" />}
        </View>
      </Pressable>
    );
  }

  return (
    <View style={[styles.base, shadows.soft]}>
      {leftIcon && <View style={styles.leftIcon}>{leftIcon}</View>}
      <View style={styles.content}>
        <Text style={styles.title}>{title}</Text>
        {description && <Text style={styles.description}>{description}</Text>}
      </View>
      {rightElement && <View style={styles.right}>{rightElement}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 16,
    gap: 12,
    minHeight: 64,
  },
  leftIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#F4F1EA",
    alignItems: "center",
    justifyContent: "center",
  },
  content: {
    flex: 1,
    gap: 2,
  },
  title: {
    fontFamily: "PlusJakartaSans-SemiBold",
    fontSize: 15,
    color: "#111827",
  },
  description: {
    fontFamily: "PlusJakartaSans",
    fontSize: 13,
    color: "#6B7280",
  },
  right: {
    alignItems: "flex-end",
    justifyContent: "center",
  },
});
