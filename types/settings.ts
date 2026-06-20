export interface AppSettings {
  name: string;
  email: string;
  defaultCurrency: string;
  reminderTime: string;
  reminderDays: number[];
  budgetAlertThreshold: number;
  notificationsEnabled: boolean;
  smsAutodetectEnabled: boolean;
  quietHoursEnabled: boolean;
  quietHoursStart: string;
  quietHoursEnd: string;
}

export type PremiumPlan = "free" | "monthly" | "yearly" | "lifetime";

export interface PremiumState {
  isPremium: boolean;
  plan: PremiumPlan;
  trialActive: boolean;
}
