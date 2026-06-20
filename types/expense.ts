export type PennyMood =
  | "default"
  | "waving"
  | "celebrating"
  | "thinking"
  | "concerned"
  | "sleeping";

export type Category =
  | "food"
  | "transport"
  | "shopping"
  | "bills"
  | "entertainment"
  | "other";

export type ExpenseSource = "manual" | "sms";

export type DetectedStatus = "pending" | "added" | "ignored";

export interface Expense {
  id: string;
  amountMinor: number;
  currency: string;
  category: Category;
  transactionDate: string;
  notes?: string;
  source: ExpenseSource;
  merchant?: string;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}

export interface DetectedTransaction {
  id: string;
  amountMinor: number;
  currency: string;
  merchant: string;
  suggestedCategory: Category;
  status: DetectedStatus;
  detectedAt: string;
}
