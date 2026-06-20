import React, { useState } from "react";
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  KeyboardTypeOptions,
  Pressable,
} from "react-native";

interface AppTextInputProps {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  value?: string;
  onChangeText?: (value: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: KeyboardTypeOptions;
  editable?: boolean;
  onPress?: () => void;
}

export function AppTextInput({
  label,
  error,
  hint,
  leftIcon,
  rightIcon,
  value,
  onChangeText,
  placeholder,
  secureTextEntry = false,
  keyboardType = "default",
  editable = true,
  onPress,
}: AppTextInputProps) {
  const [focused, setFocused] = useState(false);

  const borderColor = error
    ? "#EF4444"
    : focused
    ? "#22C55E"
    : "#F1EFE8";

  return (
    <View style={styles.wrapper}>
      {label && <Text style={styles.label}>{label}</Text>}

      <Pressable onPress={onPress} style={{ flex: 1 }}>
        <View
          style={[
            styles.inputRow,
            { borderColor, borderWidth: focused || !!error ? 1.5 : 1 },
          ]}
        >
          {leftIcon && <View style={styles.iconLeft}>{leftIcon}</View>}

          <TextInput
            style={styles.input}
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="#9CA3AF"
            secureTextEntry={secureTextEntry}
            keyboardType={keyboardType}
            editable={editable && !onPress}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            accessibilityLabel={label}
          />

          {rightIcon && <View style={styles.iconRight}>{rightIcon}</View>}
        </View>
      </Pressable>

      {error ? (
        <Text style={styles.error}>{error}</Text>
      ) : hint ? (
        <Text style={styles.hint}>{hint}</Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    gap: 6,
  },
  label: {
    fontFamily: "PlusJakartaSans-SemiBold",
    fontSize: 13,
    color: "#374151",
    marginBottom: 2,
  },
  inputRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 14,
    minHeight: 52,
  },
  input: {
    fontFamily: "PlusJakartaSans",
    flex: 1,
    fontSize: 15,
    color: "#111827",
    paddingVertical: 14,
  },
  iconLeft: {
    marginRight: 10,
  },
  iconRight: {
    marginLeft: 10,
  },
  error: {
    fontFamily: "PlusJakartaSans",
    fontSize: 12,
    color: "#EF4444",
    marginTop: 2,
  },
  hint: {
    fontFamily: "PlusJakartaSans",
    fontSize: 12,
    color: "#6B7280",
    marginTop: 2,
  },
});
