"use client";

import { motion } from "framer-motion";
import { EventCard } from "@/components/event-card";
import type { TripEvent } from "@/lib/types";

interface TimelineProps {
  events: TripEvent[];
  completedIds: Set<string>;
  onToggleComplete: (id: string) => void;
}

export function Timeline({ events, completedIds, onToggleComplete }: TimelineProps) {
  return (
    <div className="relative">
      {/* 垂直連接線 */}
      <div className="timeline-line absolute bottom-2 left-[9px] top-2 w-px sm:left-[11px]" />

      <div className="space-y-5">
        {events.map((event, i) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.4, delay: Math.min(i * 0.05, 0.3) }}
            className="relative pl-7 sm:pl-9"
          >
            {/* 時間軸節點 */}
            <span
              className="absolute left-0 top-5 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-primary bg-card sm:h-[22px] sm:w-[22px]"
              aria-hidden
            >
              <span className="h-[7px] w-[7px] rounded-full bg-primary sm:h-2 sm:w-2" />
            </span>

            <EventCard
              event={event}
              completed={completedIds.has(event.id)}
              onToggleComplete={onToggleComplete}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
