/**
 * 旅遊行程網站的核心資料型別。
 * 這份檔案定義了 trip.json 必須遵守的格式，
 * 之後新增 Day6、Day7 或修改任何內容，都只需要改 trip.json，
 * 不需要動到元件或型別。
 */

export type EventType =
  | "attraction" // 景點 / 行程活動
  | "restaurant" // 餐廳美食
  | "transport" // 純交通移動（例如機場接送、長途車）
  | "shopping" // 購物
  | "hotel"; // 入住 / 退房節點

export type ExpenseCategory =
  | "accommodation" // 住宿
  | "transport" // 交通
  | "food" // 餐費
  | "tickets" // 門票
  | "shopping" // 購物
  | "other"; // 其他

export interface TransportMethod {
  /** 交通方式標籤，例如 "JR"、"地鐵"、"步行"、"轉乘"、"車程" */
  label: string;
  /** 詳細說明，例如 "山手線 上野 → 淺草" */
  detail: string;
  /** 所需時間，例如 "12 分鐘" */
  duration?: string;
}

export interface TransportInfo {
  methods: TransportMethod[];
  /** 轉乘提醒備註 */
  transferNote?: string;
  /** 總車程時間 */
  totalDuration?: string;
}

export interface EventCost {
  amount: number;
  currency: string;
  category: ExpenseCategory;
}

export interface TripEvent {
  /** 唯一 id，建議用 "d1-1" 這種格式 */
  id: string;
  /** 時間，例如 "09:00" */
  time: string;
  type: EventType;
  name: string;
  nameEn?: string;
  /** 圖片路徑，先留預設佔位圖即可 */
  image?: string;
  description?: string;
  googleMapsUrl?: string;
  /** 建議停留時間，例如 "約 60 分鐘" */
  duration?: string;
  transport?: TransportInfo;
  notes?: string;
  officialWebsite?: string;
  reservationRequired?: boolean;
  /** 門票 / 價位，例如 "免費"、"¥600" */
  ticketPrice?: string;
  openingHours?: string;
  cost?: EventCost;

  // ---- 餐廳專用欄位 ----
  googleRating?: number;
  recommendedDishes?: string[];
  estimatedBudget?: string;
}

export interface ExtraExpense {
  label: string;
  category: ExpenseCategory;
  amount: number;
  currency: string;
}

export interface DayWeather {
  location: string;
  condition?: string;
  high?: number;
  low?: number;
  /** 對應 lucide icon 名稱，先留空，未來串接天氣 API 再補上 */
  icon?: string;
}

export interface TripDay {
  day: number;
  date: string;
  /** 這天的主題，例如 "淺草 ‧ 晴空塔" */
  title: string;
  weather?: DayWeather;
  events: TripEvent[];
  /** 不屬於單一景點的額外花費，例如住宿費、交通票券 */
  extraExpenses?: ExtraExpense[];
  memo?: string;
  tips?: string[];
}

export interface Hotel {
  name: string;
  nameEn?: string;
  address: string;
  checkIn: string;
  checkOut: string;
  googleMapsUrl: string;
  officialWebsite?: string;
  description: string;
  /** 住宿優勢條列，例如 "下樓就是 JR" */
  advantages: string[];
  image?: string;
  pricePerNight?: number;
  currency?: string;
}

export interface EmergencyContact {
  label: string;
  number: string;
  note?: string;
}

export interface TripInfo {
  title: string;
  subtitle?: string;
  startDate: string;
  endDate: string;
  currency: string;
}

export interface TripData {
  tripInfo: TripInfo;
  hotel: Hotel;
  days: TripDay[];
  emergencyContacts: EmergencyContact[];
}
