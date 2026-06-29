import { Sun, Cloud, CloudRain, MapPin } from "lucide-react";
import type { DayWeather } from "@/lib/types";

const ICONS: Record<string, typeof Sun> = {
  sun: Sun,
  cloud: Cloud,
  rain: CloudRain,
};

/**
 * 天氣資訊先做版面預留，之後可串接真實天氣 API，
 * 將 weather.icon / high / low 換成 API 回傳的即時資料即可，元件不需要改動。
 */
export function WeatherBadge({ weather }: { weather?: DayWeather }) {
  if (!weather) return null;
  const Icon = (weather.icon && ICONS[weather.icon]) || Sun;

  return (
    <div className="flex items-center gap-2.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm shadow-softer">
      <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
      <span className="text-muted-foreground">{weather.location}</span>
      <span className="h-3 w-px bg-border" />
      <Icon className="h-3.5 w-3.5 text-primary" />
      {weather.condition && <span className="text-foreground">{weather.condition}</span>}
      {(weather.high !== undefined || weather.low !== undefined) && (
        <span className="text-muted-foreground">
          {weather.high}° / {weather.low}°
        </span>
      )}
    </div>
  );
}
