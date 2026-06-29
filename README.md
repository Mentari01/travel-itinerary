# 旅遊行程網站 — 專案說明

這是依需求規劃好的完整網站架構：**Next.js 14（App Router）+ React + Tailwind CSS + shadcn/ui 風格元件 + Lucide Icons + Framer Motion**。

> ⚠️ 目前 `data/trip.json` 裡放的都是**範例資料**（標題都寫「範例」），方便你確認版面、欄位、互動是否符合需求。確認沒問題後，把範例內容換成真實行程即可，**完全不需要改任何程式碼**。

---

## 1. 如何啟動

```bash
npm install
npm run dev
```

打開 http://localhost:3000 即可看到網站。

---

## 2. 資料夾結構

```
travel-itinerary/
├── app/
│   ├── layout.tsx        # 全站 layout，設定中文字體 (Noto Serif/Sans TC + Inter)
│   ├── page.tsx           # 首頁，讀取 trip.json 並渲染整個頁面
│   └── globals.css        # 全站樣式變數（米白底 #F8F6F2 + 深藍主色）
├── components/
│   ├── ui/                 # shadcn/ui 風格的基礎元件
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── tabs.tsx
│   │   ├── accordion.tsx
│   │   ├── badge.tsx
│   │   ├── progress.tsx
│   │   └── separator.tsx
│   ├── trip-page.tsx       # 主頁面邏輯（管理目前選擇的 Day、完成進度）
│   ├── hotel-card.tsx      # 住宿基地卡片
│   ├── day-tabs.tsx        # Day1 / Day2 ... 可橫向滑動的切換 Tabs
│   ├── timeline.tsx        # 每日時間軸
│   ├── event-card.tsx      # 每個景點／餐廳的卡片（可點擊展開）
│   ├── transport-accordion.tsx  # 交通資訊 Accordion（預設收合）
│   ├── expense-summary.tsx # 每日花費自動統計
│   ├── daily-progress.tsx  # 每日完成進度條
│   ├── memo-tips.tsx       # 備忘錄 & 旅遊 Tips
│   ├── emergency-contacts.tsx   # 緊急聯絡資訊
│   └── weather-badge.tsx   # 天氣資訊（版面預留，尚未串接 API）
├── data/
│   └── trip.json           # ★ 所有行程內容都在這裡，這是唯一需要編輯的檔案
├── lib/
│   ├── types.ts             # TypeScript 型別定義，對應 trip.json 的格式
│   ├── utils.ts              # 共用工具函式（日期格式化、金額格式化、cn()）
│   └── expenses.ts           # 自動計算每日花費的邏輯
└── public/images/            # 之後放真實照片的地方
```

---

## 3. `trip.json` 格式說明

### 3.1 整體結構

```json
{
  "tripInfo": { "title", "subtitle", "startDate", "endDate", "currency" },
  "hotel": { ... },
  "days": [ { "day": 1, "date", "title", "weather", "events": [...], "extraExpenses": [...], "memo", "tips": [...] } ],
  "emergencyContacts": [ { "label", "number", "note" } ]
}
```

### 3.2 新增一天行程（例如 Day6、Day7）

直接在 `days` 陣列最後面複製貼上一個新的物件，把 `day` 改成 6、`date`、`title`、`events` 換成新的內容即可。**Day Tabs 會自動跑出新的 Day6 按鈕，不需要改任何元件。**

### 3.3 新增一個景點 / 行程節點 (`events`)

```json
{
  "id": "d1-5",
  "time": "20:00",
  "type": "attraction",
  "name": "景點名稱",
  "description": "景點介紹文字",
  "googleMapsUrl": "https://maps.google.com/?q=...",
  "duration": "約 60 分鐘",
  "transport": {
    "methods": [
      { "label": "地鐵", "detail": "A站 → B站", "duration": "5 分鐘" }
    ],
    "transferNote": "轉乘提醒文字",
    "totalDuration": "約 10 分鐘"
  },
  "notes": "備註文字",
  "officialWebsite": "https://...",
  "reservationRequired": false,
  "ticketPrice": "¥600",
  "openingHours": "09:00 - 18:00",
  "cost": { "amount": 600, "currency": "JPY", "category": "tickets" }
}
```

`type` 可填：`attraction`（景點）／`restaurant`（餐廳，會多顯示評分、推薦菜色、預算）／`shopping`（購物）／`transport`（純交通）／`hotel`（入住節點）。

### 3.4 餐廳專用欄位

```json
{
  "type": "restaurant",
  "googleRating": 4.5,
  "recommendedDishes": ["招牌菜1", "招牌菜2"],
  "estimatedBudget": "約 ¥1500 / 人"
}
```

### 3.5 每日花費怎麼算出來的

`expense-summary.tsx` 會自動把：

- 每個 `event.cost`
- 加上 `day.extraExpenses`（住宿費、交通票券等不屬於單一景點的花費）

依照 `category`（住宿／交通／餐費／門票／購物／其他）分類加總，並算出總金額 — **完全自動統計，不用手動填總計**。

### 3.6 飯店 (`hotel`)、緊急聯絡 (`emergencyContacts`)

格式請參考 `data/trip.json` 範例，欄位皆為一般文字 / 連結，照樣式填入即可。

---

## 4. 設計系統

| 用途 | 顏色 |
|---|---|
| 背景 | `#F8F6F2`（米白，見 `globals.css` 的 `--background`） |
| 重點色 | 深藍 `hsl(221 46% 20%)`（見 `--primary`） |
| 點綴色 | 金色 `hsl(39 44% 51%)`，用於評分星星、門票徽章（見 `--gold`） |

字體：標題使用 **Noto Serif TC**（襯線，質感標題），正文使用 **Noto Sans TC**（無襯線，閱讀舒適），數字／英文使用 **Inter**。全部在 `app/layout.tsx` 用 `next/font/google` 載入，不需要額外掛 CDN。

卡片圓角統一為 `rounded-2xl`（16px+），陰影使用自訂的 `shadow-soft` / `shadow-softer` / `shadow-lift`（見 `tailwind.config.ts`），刻意做得很柔和，避免廉價感。

---

## 5. 互動與動畫

- **Day Tabs**：用 Framer Motion 的 `layoutId` 做出深藍底色滑動的效果。
- **景點卡片**：點擊展開／收合，用 `AnimatePresence` + `height: auto` 動畫。
- **交通資訊**：用 Accordion 元件，預設收合，點擊「查看交通方式」才展開。
- **Timeline 進場**：用 `whileInView` 做滾動進場淡入動畫。
- **完成進度**：點卡片左上角的勾選圈，會即時更新進度條與篩除樣式（刪除線 + 淡化）。

---

## 6. 之後可以做的事（目前先預留版面）

- **天氣資訊**：`weather-badge.tsx` 目前是純顯示用的版面，之後可以接天氣 API，把 `trip.json` 裡 `weather.icon/high/low` 換成 API 回傳值即可，元件不用改。
- **真實照片**：把 `public/images/` 換成真實照片，再把 `trip.json` 裡每個 `image` 路徑換掉，並在 `event-card.tsx` / `hotel-card.tsx` 裡把目前的「照片預留位置」換成 `next/image`。

---

## 7. 下一步

請先確認：
1. 整體風格、配色、字體是否符合期待
2. 首頁「住宿基地」版面
3. Day Tabs 切換效果
4. 每個景點卡片的欄位是否足夠
5. 交通 Accordion、花費自動統計是否符合需求

確認沒問題後，請提供真實行程內容，我會直接把 `data/trip.json` 換成正式資料。
