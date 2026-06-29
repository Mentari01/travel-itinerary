import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 將 "2026-04-12" 轉成 "4/12 (日)" 這種好讀格式 */
export function formatDateShort(dateStr: string) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  const weekdays = ["日", "一", "二", "三", "四", "五", "六"];
  return `${d.getMonth() + 1}/${d.getDate()} (${weekdays[d.getDay()]})`;
}

/** 將 "2026-04-12" 轉成 "2026年4月12日" */
export function formatDateLong(dateStr: string) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

/** 數字加千分位，例如 12000 -> 12,000 */
export function formatCurrency(amount: number, currency = "JPY") {
  return `${currency === "JPY" ? "¥" : currency === "TWD" ? "NT$" : currency + " "}${amount.toLocaleString()}`;
}
