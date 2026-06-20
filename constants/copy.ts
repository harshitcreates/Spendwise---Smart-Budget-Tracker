export const copy = {
  appName: "Spendwise",
  tagline: "Smart Budget Tracker",
  penny: {
    greeting: "Hey there! I'm Penny.",
    defaultTip: "Let's track your spending together.",
    budgetWarning: "You're getting close to your budget. Let's slow down a bit!",
    budgetExceeded: "Don't sweat it. Let's plan the next step together.",
    noExpenses: "No expenses yet. Add your first one!",
    saving: "You're doing great! Keep it up.",
  },
  errors: {
    generic: "Something went wrong. Please try again.",
    invalidAmount: "Please enter an amount greater than 0.",
    noReminderDays: "Choose at least one reminder day.",
  },
} as const;
