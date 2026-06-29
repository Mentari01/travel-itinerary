import { MapPin, ExternalLink, CalendarRange, BedDouble, Check, Image as ImageIcon } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { formatDateLong } from "@/lib/utils";
import type { Hotel } from "@/lib/types";

export function HotelCard({ hotel }: { hotel: Hotel }) {
  return (
    <Card className="overflow-hidden">
      <div className="grid gap-0 sm:grid-cols-[minmax(0,280px)_1fr]">
        {/* 圖片預留位置 */}
        <div className="flex h-48 items-center justify-center bg-muted text-muted-foreground sm:h-full">
          <div className="flex flex-col items-center gap-1.5">
            <ImageIcon className="h-7 w-7" />
            <span className="text-xs">飯店照片預留位置</span>
          </div>
        </div>

        <div className="p-6 sm:p-7">
          <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wide text-primary/70">
            <BedDouble className="h-3.5 w-3.5" />
            住宿基地
          </div>

          <h2 className="mt-1.5 font-display text-2xl font-semibold text-foreground sm:text-[28px]">
            {hotel.name}
          </h2>
          {hotel.nameEn && (
            <p className="text-sm text-muted-foreground">{hotel.nameEn}</p>
          )}

          <div className="mt-3 flex items-start gap-1.5 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{hotel.address}</span>
          </div>

          <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
            <CalendarRange className="h-4 w-4 shrink-0" />
            <span>
              {formatDateLong(hotel.checkIn)} 入住　·　{formatDateLong(hotel.checkOut)} 退房
            </span>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{hotel.description}</p>

          {hotel.advantages?.length > 0 && (
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {hotel.advantages.map((adv) => (
                <li key={adv} className="flex items-start gap-2 text-sm text-foreground">
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                  {adv}
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex flex-wrap gap-2.5">
            <Button asChild>
              <a href={hotel.googleMapsUrl} target="_blank" rel="noopener noreferrer">
                <MapPin /> Google Maps
              </a>
            </Button>
            {hotel.officialWebsite && (
              <Button asChild variant="outline">
                <a href={hotel.officialWebsite} target="_blank" rel="noopener noreferrer">
                  <ExternalLink /> 官方網站
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
