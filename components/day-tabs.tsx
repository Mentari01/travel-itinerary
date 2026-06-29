"use client";

import { motion } from "framer-motion";
import { formatDateShort, cn } from "@/lib/utils";
import type { TripDay } from "@/lib/types";

interface DayTabsProps {
  days: TripDay[];
  activeDay: number;
  onChange: (day: number) => void;
}

export function DayTabs({ days, activeDay, onChange }: DayTabsProps) {
  return (
    <div
      role="tablist"
      aria-label="行程天數"
      className="scrollbar-hide flex items-center gap-2 overflow-x-auto py-1"
    >
      {days.map((d) => {
        const isActive = d.day === activeDay;
        return (
          <button
            key={d.day}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(d.day)}
            className={cn(
              "relative shrink-0 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
              isActive ? "text-primary-foreground" : "text-muted-foreground hover:text-primary"
            )}
          >
            {isActive && (
              <motion.span
                layoutId="day-tab-pill"
                className="absolute inset-0 rounded-full bg-primary shadow-softer"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            )}
            <span className="relative z-10 flex flex-col items-center leading-tight">
              <span>Day {d.day}</span>
              <span className={cn("text-[10px] font-normal", isActive ? "text-primary-foreground/75" : "text-muted-foreground/70")}>
                {formatDateShort(d.date)}
              </span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
