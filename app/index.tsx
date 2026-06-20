import { ScrollView, View, Text, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { AppTextInput } from "@/components/ui/AppTextInput";
import { Pill } from "@/components/ui/Pill";
import { CategoryChip } from "@/components/ui/CategoryChip";
import { Toggle } from "@/components/ui/Toggle";
import { SettingsRow } from "@/components/ui/SettingsRow";
import { Penny } from "@/components/penny/Penny";
import { PennyTip } from "@/components/penny/PennyTip";
import { colors } from "@/theme/colors";
import { shadows } from "@/theme/shadows";

import { Bell, Wallet } from "lucide-react-native";
import React, { useState } from "react";
import type { Category } from "@/types/expense";

export default function DesignSystemPreview() {
  const [toggleOn, setToggleOn] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<Category>("food");
  const [activePill, setActivePill] = useState("20K");
  const [inputValue, setInputValue] = useState("");

  const pills = ["10K", "20K", "25K", "50K"];
  const categories: Category[] = ["food", "transport", "shopping", "bills", "entertainment", "other"];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.appTitle}>Spendwise</Text>
          <Text style={styles.appSubtitle}>Smart Budget Tracker</Text>
          <Text style={styles.previewLabel}>Design System Preview</Text>
        </View>

        {/* Penny */}
        <Card variant="tip" padded style={styles.section}>
          <Text style={styles.sectionTitle}>Penny Mascot</Text>
          <View style={styles.pennyRow}>
            <View style={styles.pennyItem}>
              <Penny mood="default" size="md" />
              <Text style={styles.pennyLabel}>default</Text>
            </View>
            <View style={styles.pennyItem}>
              <Penny mood="waving" size="md" />
              <Text style={styles.pennyLabel}>waving</Text>
            </View>
            <View style={styles.pennyItem}>
              <Penny mood="celebrating" size="md" />
              <Text style={styles.pennyLabel}>celebrating</Text>
            </View>
            <View style={styles.pennyItem}>
              <Penny mood="concerned" size="md" />
              <Text style={styles.pennyLabel}>concerned</Text>
            </View>
          </View>
        </Card>

        {/* Penny Tip */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Penny Tips</Text>
          <View style={styles.gap}>
            <PennyTip
              mood="celebrating"
              title="You're on track!"
              body="You've spent only 40% of your budget so far. Keep it up!"
            />
            <PennyTip
              mood="concerned"
              title="Heads up"
              body="You're at 80% of your budget with 10 days to go. Let's slow down a bit."
            />
          </View>
        </View>

        {/* Budget Card */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Budget Card</Text>
          <Card variant="dark" padded>
            <Text style={styles.budgetLabel}>THIS MONTH · SO FAR</Text>
            <View style={styles.budgetAmountRow}>
              <Text style={styles.budgetAmount}>₹ 16,200</Text>
              <Text style={styles.budgetLeftTag}>left</Text>
            </View>
            <Text style={styles.budgetSpentText}>Spent ₹8,800 of ₹25,000</Text>
            <View style={styles.budgetBar}>
              <View style={[styles.budgetFill, { width: "35%" }]} />
            </View>
          </Card>
        </View>

        {/* Buttons */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Buttons</Text>
          <View style={styles.gap}>
            <Button variant="primary" fullWidth onPress={() => {}}>Get Started</Button>
            <Button variant="secondary" fullWidth onPress={() => {}}>Continue</Button>
            <Button variant="outline" fullWidth onPress={() => {}}>Log In</Button>
            <Button variant="ghost" fullWidth onPress={() => {}}>Skip for now</Button>
            <Button variant="primary" size="sm" loading onPress={() => {}}>Loading</Button>
          </View>
        </View>

        {/* Pills */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Amount Pills</Text>
          <View style={styles.pillRow}>
            {pills.map((p) => (
              <Pill
                key={p}
                active={activePill === p}
                onPress={() => setActivePill(p)}
              >
                {p}
              </Pill>
            ))}
          </View>
        </View>

        {/* Category Chips */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Category Chips</Text>
          <View style={styles.chipRow}>
            {categories.map((cat) => (
              <CategoryChip
                key={cat}
                category={cat}
                selected={selectedCategory === cat}
                onPress={() => setSelectedCategory(cat)}
              />
            ))}
          </View>
        </View>

        {/* Form Input */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Form Fields</Text>
          <View style={styles.gap}>
            <AppTextInput
              label="Monthly Budget"
              placeholder="Enter your budget"
              leftIcon={<Wallet size={18} color={colors.textSecondary} />}
              keyboardType="numeric"
              hint="This helps Penny keep you on track"
              value={inputValue}
              onChangeText={setInputValue}
            />
            <AppTextInput
              label="Amount"
              placeholder="₹0.00"
              error="Please enter an amount greater than 0."
              keyboardType="numeric"
            />
          </View>
        </View>

        {/* Toggle */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Toggle</Text>
          <View style={styles.gap}>
            <Toggle
              value={true}
              onChange={() => {}}
              label="Auto-track from SMS"
            />
            <Toggle
              value={false}
              onChange={() => {}}
              label="Daily reminders"
            />
          </View>
        </View>

        {/* Settings Rows */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Settings Rows</Text>
          <View style={styles.gap}>
            <SettingsRow
              title="Notifications"
              description="Daily spending reminders"
              leftIcon={<Bell size={18} color={colors.money600} />}
              onPress={() => {}}
            />
            <SettingsRow
              title="Budget Alert"
              description="Alert me at 75% of budget"
              leftIcon={<Wallet size={18} color={colors.warning} />}
              rightElement={<Toggle value={toggleOn} onChange={setToggleOn} card={false} />}
            />
          </View>
        </View>

        {/* Color Palette */}
        <View style={[styles.section, { marginBottom: 40 }]}>
          <Text style={styles.sectionTitle}>Color Palette</Text>
          <View style={styles.paletteRow}>
            {(["money500", "money700", "page", "card", "error", "warning", "info", "accent"] as const).map((key) => (
              <View key={key} style={styles.paletteItem}>
                <View style={[styles.swatch, { backgroundColor: colors[key] }]} />
                <Text style={styles.swatchLabel}>{key}</Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#F4F1EA",
  },
  scroll: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 16,
    paddingBottom: 32,
  },
  header: {
    alignItems: "center",
    paddingVertical: 32,
    gap: 4,
  },
  appTitle: {
    fontFamily: "Fraunces",
    fontSize: 32,
    color: "#111827",
    letterSpacing: -0.5,
  },
  appSubtitle: {
    fontFamily: "PlusJakartaSans",
    fontSize: 16,
    color: "#6B7280",
  },
  previewLabel: {
    fontFamily: "PlusJakartaSans-Bold",
    fontSize: 11,
    letterSpacing: 1.2,
    color: "#22C55E",
    textTransform: "uppercase",
    marginTop: 4,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontFamily: "PlusJakartaSans-Bold",
    fontSize: 11,
    color: "#9CA3AF",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: 12,
  },
  gap: {
    gap: 12,
  },
  pennyRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    paddingTop: 8,
  },
  pennyItem: {
    alignItems: "center",
    gap: 6,
  },
  pennyLabel: {
    fontFamily: "PlusJakartaSans-SemiBold",
    fontSize: 11,
    color: "#6B7280",
  },
  pillRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  chipRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  budgetLabel: {
    fontFamily: "PlusJakartaSans-Bold",
    fontSize: 10,
    color: "rgba(134,239,172,0.8)",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    marginBottom: 10,
  },
  budgetAmountRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    marginBottom: 6,
  },
  budgetAmount: {
    fontFamily: "Fraunces",
    fontSize: 40,
    color: "#FFFFFF",
    letterSpacing: -1,
  },
  budgetLeftTag: {
    fontFamily: "PlusJakartaSans",
    fontSize: 16,
    color: "rgba(255,255,255,0.6)",
    marginBottom: 6,
  },
  budgetSpentText: {
    fontFamily: "PlusJakartaSans",
    fontSize: 13,
    color: "rgba(255,255,255,0.55)",
    marginBottom: 20,
  },
  budgetBar: {
    height: 5,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 999,
  },
  budgetFill: {
    height: 5,
    backgroundColor: "#4ADE80",
    borderRadius: 999,
  },
  paletteRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },
  paletteItem: {
    alignItems: "center",
    gap: 4,
    width: 68,
  },
  swatch: {
    width: 44,
    height: 44,
    borderRadius: 10,
    ...shadows.soft,
  },
  swatchLabel: {
    fontFamily: "PlusJakartaSans-Bold",
    fontSize: 9,
    color: "#6B7280",
    textAlign: "center",
  },
});
