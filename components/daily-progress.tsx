"use client";

import { CheckCircle2 } from "lucide-react";
import { Progress } from "@/components/ui/progress";

export function DailyProgress({ completed, total }: { completed: number; total: number }) {
  const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card px-4 py-3 shadow-softer sm:px-5">
      <CheckCircle2 className="h-4 w-4 shrink-0 text-primary" />
      <div className="flex-1">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="font-medium text-foreground">今日行程進度</span>
          <span className="text-muted-foreground">
            {completed} / {total} 完成
          </span>
        </div>
        <Progress value={pct} />
      </div>
    </div>
  );
}
