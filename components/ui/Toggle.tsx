import React, { useEffect, useRef } from "react";
import { Animated, Pressable, View, Text, StyleSheet, Platform } from "react-native";

// Track and thumb dimensions matching the design
const TRACK_W = 54;
const TRACK_H = 30;
const THUMB = 24;
const MARGIN = 3;
const TRAVEL = TRACK_W - THUMB - MARGIN * 2;

interface ToggleProps {
  value: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  label?: string;
  /** When false, renders bare row without card wrapper — use inside SettingsRow or other cards */
  card?: boolean;
}

export function Toggle({ value, onChange, disabled = false, label, card = true }: ToggleProps) {
  const anim = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(anim, {
      toValue: value ? 1 : 0,
      duration: 200,
      useNativeDriver: false,
    }).start();
  }, [value]);

  const thumbX = anim.interpolate({
    inputRange: [0, 1],
    outputRange: [MARGIN, TRAVEL + MARGIN],
  });

  const trackBg = anim.interpolate({
    inputRange: [0, 1],
    outputRange: ["#D1D5DB", "#22C55E"],
  });

  const switchEl = (
    <Pressable
      onPress={() => !disabled && onChange(!value)}
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value, disabled }}
      style={{ opacity: disabled ? 0.45 : 1 }}
      hitSlop={8}
    >
      <Animated.View style={[styles.track, { backgroundColor: trackBg }]}>
        <Animated.View style={[styles.thumb, { transform: [{ translateX: thumbX }] }]} />
      </Animated.View>
    </Pressable>
  );

  if (!card) {
    return (
      <View style={styles.bare}>
        {label && <Text style={styles.labelBare}>{label}</Text>}
        {switchEl}
      </View>
    );
  }

  return (
    <View style={styles.card}>
      {label && <Text style={styles.label}>{label}</Text>}
      {switchEl}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    width: TRACK_W,
    height: TRACK_H,
    borderRadius: TRACK_H / 2,
    justifyContent: "center",
  },
  thumb: {
    width: THUMB,
    height: THUMB,
    borderRadius: THUMB / 2,
    backgroundColor: "#FFFFFF",
    position: "absolute",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.18,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 20,
    minHeight: 56,
    ...Platform.select({
      ios: {
        shadowColor: "#111827",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  bare: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  label: {
    fontFamily: "PlusJakartaSans",
    fontSize: 15,
    color: "#6B7280",
    flex: 1,
    marginRight: 12,
  },
  labelBare: {
    fontFamily: "PlusJakartaSans-Medium",
    fontSize: 15,
    color: "#111827",
    flex: 1,
    marginRight: 12,
  },
});
