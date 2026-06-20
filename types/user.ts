import type { GoalType } from "./budget";

export type PennyMood =
  | "default"
  | "waving"
  | "celebrating"
  | "thinking"
  | "concerned"
  | "sleeping";

export interface UserProfile {
  id: string;
  name: string;
  email?: string;
  monthlyBudgetMinor: number;
  defaultCurrency: string;
  goalType: GoalType;
  customGoal?: string;
  smsAutodetectEnabled: boolean;
  notificationsEnabled: boolean;
  reminderTime: string;
  reminderDays: number[];
  budgetAlertThreshold: number;
  isPremium: boolean;
  createdAt: string;
}
