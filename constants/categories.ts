import type { Category } from "@/types/expense";

export interface CategoryMeta {
  id: Category;
  label: string;
  shortLabel: string;
  emoji: string;
  color: string;
  softColor: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "food",
    label: "Food",
    shortLabel: "Food",
    emoji: "🍔",
    color: "#22C55E",
    softColor: "#E9FDF0",
  },
  {
    id: "transport",
    label: "Transport",
    shortLabel: "Travel",
    emoji: "🚗",
    color: "#378ADD",
    softColor: "#DBEAFE",
  },
  {
    id: "shopping",
    label: "Shopping",
    shortLabel: "Shop",
    emoji: "🛍️",
    color: "#7F77DD",
    softColor: "#EDE9FE",
  },
  {
    id: "bills",
    label: "Bills",
    shortLabel: "Bills",
    emoji: "💡",
    color: "#EF9F27",
    softColor: "#FEF3C7",
  },
  {
    id: "entertainment",
    label: "Fun",
    shortLabel: "Fun",
    emoji: "🎮",
    color: "#EC4899",
    softColor: "#FCE7F3",
  },
  {
    id: "other",
    label: "Other",
    shortLabel: "Other",
    emoji: "📦",
    color: "#6B7280",
    softColor: "#F3F4F6",
  },
];

export const CATEGORY_MAP: Record<Category, CategoryMeta> = {
  food: CATEGORIES[0],
  transport: CATEGORIES[1],
  shopping: CATEGORIES[2],
  bills: CATEGORIES[3],
  entertainment: CATEGORIES[4],
  other: CATEGORIES[5],
};
