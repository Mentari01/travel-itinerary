"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  MapPin,
  Clock,
  ChevronDown,
  ExternalLink,
  CalendarCheck2,
  Ticket,
  Timer,
  StickyNote,
  UtensilsCrossed,
  Landmark,
  ShoppingBag,
  BedDouble,
  TrainFront,
  Star,
  Image as ImageIcon,
  Check,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TransportAccordion } from "@/components/transport-accordion";
import { cn } from "@/lib/utils";
import type { TripEvent } from "@/lib/types";

const TYPE_META: Record<
  TripEvent["type"],
  { icon: typeof Landmark; label: string; tone: string }
> = {
  attraction: { icon: Landmark, label: "景點", tone: "bg-primary/10 text-primary" },
  restaurant: { icon: UtensilsCrossed, label: "美食", tone: "bg-gold/15 text-gold" },
  shopping: { icon: ShoppingBag, label: "購物", tone: "bg-emerald-100 text-emerald-700" },
  transport: { icon: TrainFront, label: "交通", tone: "bg-sky-100 text-sky-700" },
  hotel: { icon: BedDouble, label: "住宿", tone: "bg-primary/10 text-primary" },
};

interface EventCardProps {
  event: TripEvent;
  completed?: boolean;
  onToggleComplete?: (id: string) => void;
}

export function EventCard({ event, completed, onToggleComplete }: EventCardProps) {
  const [open, setOpen] = useState(false);
  const meta = TYPE_META[event.type] ?? TYPE_META.attraction;
  const TypeIcon = meta.icon;
  const isRestaurant = event.type === "restaurant";

  return (
    <motion.div
      layout
      className={cn(
        "group rounded-2xl border border-border bg-card shadow-softer transition-shadow duration-300",
        "hover:shadow-soft",
        completed && "opacity-60"
      )}
    >
      {/* 標題列：永遠顯示，點擊展開／收合 */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-start gap-4 rounded-2xl p-4 text-left sm:p-5"
      >
        {/* 完成勾選 */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleComplete?.(event.id);
          }}
          aria-label="標記完成"
          className={cn(
            "mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors",
            completed
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border text-transparent hover:border-primary"
          )}
        >
          <Check className="h-3 w-3" />
        </button>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-display text-base font-semibold text-primary sm:text-lg">
              {event.time}
            </span>
            <span className={cn("inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium", meta.tone)}>
              <TypeIcon className="h-3 w-3" />
              {meta.label}
            </span>
            {event.reservationRequired && (
              <Badge variant="gold" className="text-[11px]">
                <CalendarCheck2 className="h-3 w-3" /> 需預約
              </Badge>
            )}
          </div>

          <h3 className={cn("mt-1 truncate font-display text-lg font-medium text-foreground", completed && "line-through")}>
            {event.name}
          </h3>

          {!open && event.description && (
            <p className="mt-1 line-clamp-1 text-sm text-muted-foreground">{event.description}</p>
          )}

          {!open && (
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
              {event.duration && (
                <span className="flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {event.duration}
                </span>
              )}
              {isRestaurant && event.googleRating && (
                <span className="flex items-center gap-1 text-gold">
                  <Star className="h-3 w-3 fill-current" /> {event.googleRating}
                </span>
              )}
              {event.ticketPrice && (
                <span className="flex items-center gap-1">
                  <Ticket className="h-3 w-3" /> {event.ticketPrice}
                </span>
              )}
            </div>
          )}
        </div>

        <ChevronDown
          className={cn(
            "mt-2 h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-300",
            open && "rotate-180"
          )}
        />
      </button>

      {/* 展開內容 */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="space-y-4 px-4 pb-5 sm:px-5">
              {/* 圖片預留位置 */}
              <div className="flex h-40 w-full items-center justify-center rounded-xl bg-muted text-muted-foreground sm:h-48">
                <div className="flex flex-col items-center gap-1.5">
                  <ImageIcon className="h-6 w-6" />
                  <span className="text-xs">景點照片預留位置</span>
                </div>
              </div>

              {event.description && (
                <p className="text-sm leading-relaxed text-muted-foreground">{event.description}</p>
              )}

              {/* 資訊網格 */}
              <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                {event.duration && (
                  <InfoBlock icon={Clock} label="停留時間" value={event.duration} />
                )}
                {event.openingHours && (
                  <InfoBlock icon={Timer} label="營業時間" value={event.openingHours} />
                )}
                {event.ticketPrice && (
                  <InfoBlock icon={Ticket} label="門票 / 價位" value={event.ticketPrice} />
                )}
                {isRestaurant && event.estimatedBudget && (
                  <InfoBlock icon={UtensilsCrossed} label="預估預算" value={event.estimatedBudget} />
                )}
                {isRestaurant && event.googleRating && (
                  <InfoBlock icon={Star} label="Google 評分" value={`${event.googleRating} / 5`} />
                )}
                <InfoBlock
                  icon={CalendarCheck2}
                  label="是否需預約"
                  value={event.reservationRequired ? "需要預約" : "不需預約"}
                />
              </div>

              {isRestaurant && event.recommendedDishes && event.recommendedDishes.length > 0 && (
                <div>
                  <p className="mb-1.5 text-xs font-medium text-muted-foreground">推薦菜色</p>
                  <div className="flex flex-wrap gap-1.5">
                    {event.recommendedDishes.map((dish) => (
                      <Badge key={dish} variant="muted">
                        {dish}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {event.transport && <TransportAccordion transport={event.transport} />}

              {event.notes && (
                <div className="flex items-start gap-2 rounded-xl bg-accent px-3.5 py-3 text-sm text-accent-foreground">
                  <StickyNote className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{event.notes}</span>
                </div>
              )}

              <div className="flex flex-wrap gap-2 pt-1">
                {event.googleMapsUrl && (
                  <Button asChild size="sm" variant="default">
                    <a href={event.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                      <MapPin /> Google Maps
                    </a>
                  </Button>
                )}
                {event.officialWebsite && (
                  <Button asChild size="sm" variant="outline">
                    <a href={event.officialWebsite} target="_blank" rel="noopener noreferrer">
                      <ExternalLink /> 官方網站
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function InfoBlock({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Clock;
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl bg-muted/60 px-3 py-2.5">
      <div className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
        <Icon className="h-3 w-3" />
        {label}
      </div>
      <div className="mt-0.5 truncate text-[13px] font-medium text-foreground">{value}</div>
    </div>
  );
}
