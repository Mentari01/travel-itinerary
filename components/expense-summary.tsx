import {
  BedDouble,
  TrainFront,
  UtensilsCrossed,
  Ticket,
  ShoppingBag,
  Wallet,
  Receipt,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { calculateDayExpenses, CATEGORY_LABELS } from "@/lib/expenses";
import { formatCurrency } from "@/lib/utils";
import type { TripDay, ExpenseCategory } from "@/lib/types";

const CATEGORY_ICONS: Record<ExpenseCategory, typeof BedDouble> = {
  accommodation: BedDouble,
  transport: TrainFront,
  food: UtensilsCrossed,
  tickets: Ticket,
  shopping: ShoppingBag,
  other: Wallet,
};

export function ExpenseSummary({ day }: { day: TripDay }) {
  const { breakdown, total, currency } = calculateDayExpenses(day);

  if (breakdown.length === 0) return null;

  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2 text-base">
          <Receipt className="h-4 w-4 text-primary" />
          今日花費統計
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {breakdown.map(({ category, amount }) => {
            const Icon = CATEGORY_ICONS[category];
            return (
              <div key={category} className="rounded-xl bg-muted/60 px-3 py-2.5">
                <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                  <Icon className="h-3 w-3" />
                  {CATEGORY_LABELS[category]}
                </div>
                <div className="mt-0.5 font-display text-sm font-medium text-foreground">
                  {formatCurrency(amount, currency)}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl bg-primary px-4 py-3 text-primary-foreground">
          <span className="text-sm font-medium">今日總金額</span>
          <span className="font-display text-lg font-semibold">
            {formatCurrency(total, currency)}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
