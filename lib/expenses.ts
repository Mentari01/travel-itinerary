import type { ExpenseCategory, TripDay } from "@/lib/types";

export interface ExpenseBreakdown {
  category: ExpenseCategory;
  amount: number;
}

const CATEGORY_ORDER: ExpenseCategory[] = [
  "accommodation",
  "transport",
  "food",
  "tickets",
  "shopping",
  "other",
];

/**
 * 自動統計單日花費：
 * 加總每個景點 / 餐廳的 cost，再加上 extraExpenses（住宿費、交通票券等）。
 * 之後只要在 trip.json 裡的 events / extraExpenses 填上 cost，這裡就會自動算好。
 */
export function calculateDayExpenses(day: TripDay): {
  breakdown: ExpenseBreakdown[];
  total: number;
  currency: string;
} {
  const totals: Record<ExpenseCategory, number> = {
    accommodation: 0,
    transport: 0,
    food: 0,
    tickets: 0,
    shopping: 0,
    other: 0,
  };
  let currency = "JPY";

  for (const event of day.events) {
    if (event.cost) {
      totals[event.cost.category] += event.cost.amount;
      currency = event.cost.currency;
    }
  }

  for (const extra of day.extraExpenses ?? []) {
    totals[extra.category] += extra.amount;
    currency = extra.currency;
  }

  const breakdown = CATEGORY_ORDER.map((category) => ({
    category,
    amount: totals[category],
  })).filter((b) => b.amount > 0);

  const total = breakdown.reduce((sum, b) => sum + b.amount, 0);

  return { breakdown, total, currency };
}

export const CATEGORY_LABELS: Record<ExpenseCategory, string> = {
  accommodation: "住宿",
  transport: "交通",
  food: "餐費",
  tickets: "門票",
  shopping: "購物",
  other: "其他",
};
