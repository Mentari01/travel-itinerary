import { TripPage } from "@/components/trip-page";
import tripData from "@/data/trip.json";
import type { TripData } from "@/lib/types";

export default function Home() {
  // 所有內容都來自 trip.json，未來新增 Day6、Day7 只需要編輯這份 JSON。
  return <TripPage trip={tripData as TripData} />;
}
