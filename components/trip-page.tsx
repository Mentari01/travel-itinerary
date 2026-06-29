"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CalendarDays } from "lucide-react";
import { HotelCard } from "@/components/hotel-card";
import { DayTabs } from "@/components/day-tabs";
import { Timeline } from "@/components/timeline";
import { DailyProgress } from "@/components/daily-progress";
import { ExpenseSummary } from "@/components/expense-summary";
import { MemoTips } from "@/components/memo-tips";
import { WeatherBadge } from "@/components/weather-badge";
import { EmergencyContacts } from "@/components/emergency-contacts";
import { formatDateLong } from "@/lib/utils";
import type { TripData } from "@/lib/types";

export function TripPage({ trip }: { trip: TripData }) {
  const [activeDay, setActiveDay] = useState(trip.days[0]?.day ?? 1);
  const [completedIds, setCompletedIds] = useState<Set<string>>(new Set());

  const currentDay = useMemo(
    () => trip.days.find((d) => d.day === activeDay) ?? trip.days[0],
    [trip.days, activeDay]
  );

  function toggleComplete(id: string) {
    setCompletedIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  const completedInDay = currentDay.events.filter((e) => completedIds.has(e.id)).length;

  return (
    <main className="min-h-screen bg-background pb-20">
      {/* Hero */}
      <header className="border-b border-border/60 bg-background/80">
        <div className="container py-10 sm:py-14">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-primary/60">
            Travel Itinerary
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-foreground sm:text-4xl">
            {trip.tripInfo.title}
          </h1>
          {trip.tripInfo.subtitle && (
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {trip.tripInfo.subtitle}
            </p>
          )}
          <div className="mt-4 flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarDays className="h-4 w-4" />
            {formatDateLong(trip.tripInfo.startDate)} – {formatDateLong(trip.tripInfo.endDate)}
          </div>
        </div>
      </header>

      <div className="container mt-8 space-y-8 sm:mt-10">
        {/* 住宿基地 */}
        <section aria-label="住宿基地">
          <HotelCard hotel={trip.hotel} />
        </section>

        {/* Day Tabs */}
        <section
          aria-label="行程天數切換"
          className="sticky top-0 z-20 -mx-1 bg-background/85 px-1 py-2 backdrop-blur-md"
        >
          <DayTabs days={trip.days} activeDay={activeDay} onChange={setActiveDay} />
        </section>

        {/* 當日內容 */}
        <AnimatePresence mode="wait">
          <motion.section
            key={currentDay.day}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="space-y-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-medium text-foreground sm:text-2xl">
                {currentDay.title}
              </h2>
              <WeatherBadge weather={currentDay.weather} />
            </div>

            <DailyProgress completed={completedInDay} total={currentDay.events.length} />

            <Timeline
              events={currentDay.events}
              completedIds={completedIds}
              onToggleComplete={toggleComplete}
            />

            <div className="grid gap-5 sm:grid-cols-2">
              <MemoTips memo={currentDay.memo} tips={currentDay.tips} />
              <ExpenseSummary day={currentDay} />
            </div>
          </motion.section>
        </AnimatePresence>

        {/* 緊急聯絡資訊 */}
        <section aria-label="緊急聯絡資訊" className="pt-4">
          <EmergencyContacts contacts={trip.emergencyContacts} />
        </section>
      </div>
    </main>
  );
}
