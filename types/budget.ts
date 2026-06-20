export type GoalType =
  | "save_more"
  | "control_overspending"
  | "track_daily"
  | "plan_monthly"
  | "custom";

export type BudgetState = "normal" | "warning" | "exceeded";

export interface BudgetStats {
  monthlyBudgetMinor: number;
  totalSpentMinor: number;
  remainingMinor: number;
  spentPercentage: number;
  state: BudgetState;
}
