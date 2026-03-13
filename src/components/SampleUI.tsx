"use client";

import { useState, useMemo } from "react";

// -- Types --
type Hotel = {
  id: number;
  name: string;
  area: string;
  rating: number;
  reviewCount: number;
  pricePerNight: number;
  image: string;
  tags: string[];
  description: string;
};

type BookingForm = {
  guestName: string;
  email: string;
  phone: string;
  plan: "素泊まり" | "朝食付き" | "朝夕食付き";
  requests: string;
};

// -- Data --
const hotels: Hotel[] = [
  {
    id: 1,
    name: "ホテルサンライズ東京",
    area: "東京・新宿",
    rating: 4.5,
    reviewCount: 328,
    pricePerNight: 8500,
    image: "https://images.unsplash.com/photo-1590073242678-70ee3fc28e8e?w=800&q=80",
    tags: ["駅近", "朝食付き", "大浴場"],
    description: "新宿駅西口から徒歩3分。ビジネスにも観光にも最適な立地です。",
  },
  {
    id: 2,
    name: "グランドパレスホテル",
    area: "東京・銀座",
    rating: 4.8,
    reviewCount: 512,
    pricePerNight: 22000,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80",
    tags: ["高級", "スパ", "レストラン", "コンシェルジュ"],
    description: "銀座の中心に佇むラグジュアリーホテル。最上階レストランからの夜景は格別。",
  },
  {
    id: 3,
    name: "コンフォートイン渋谷",
    area: "東京・渋谷",
    rating: 4.0,
    reviewCount: 189,
    pricePerNight: 6800,
    image: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=800&q=80",
    tags: ["駅近", "Wi-Fi", "コスパ"],
    description: "渋谷駅から徒歩5分。清潔でコスパに優れたビジネスホテルです。",
  },
  {
    id: 4,
    name: "京都花小路旅館",
    area: "京都・祇園",
    rating: 4.7,
    reviewCount: 274,
    pricePerNight: 18000,
    image: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?w=800&q=80",
    tags: ["和室", "温泉", "朝夕食付き", "庭園"],
    description: "祇園の風情ある街並みに溶け込む京町家旅館。源泉かけ流しの温泉が自慢。",
  },
  {
    id: 5,
    name: "シーサイドリゾート沖縄",
    area: "沖縄・恩納村",
    rating: 4.6,
    reviewCount: 445,
    pricePerNight: 15000,
    image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800&q=80",
    tags: ["オーシャンビュー", "プール", "朝食付き", "リゾート"],
    description: "目の前に広がるエメラルドグリーンの海。プライベートビーチ付きのリゾート。",
  },
  {
    id: 6,
    name: "ビジネスホテル大阪ステーション",
    area: "大阪・梅田",
    rating: 3.8,
    reviewCount: 156,
    pricePerNight: 5500,
    image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800&q=80",
    tags: ["駅直結", "Wi-Fi", "コスパ"],
    description: "大阪駅直結でアクセス抜群。出張利用に最適な格安ビジネスホテルです。",
  },
  {
    id: 7,
    name: "箱根湯本温泉 山水亭",
    area: "神奈川・箱根",
    rating: 4.4,
    reviewCount: 203,
    pricePerNight: 25000,
    image: "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?w=800&q=80",
    tags: ["温泉", "和室", "朝夕食付き", "露天風呂"],
    description: "箱根の自然に囲まれた老舗温泉旅館。客室露天風呂で贅沢なひとときを。",
  },
  {
    id: 8,
    name: "スマイルホテル博多",
    area: "福岡・博多",
    rating: 4.1,
    reviewCount: 178,
    pricePerNight: 7200,
    image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800&q=80",
    tags: ["駅近", "朝食付き", "Wi-Fi"],
    description: "博多駅筑紫口から徒歩2分。朝食バイキングで博多グルメを楽しめます。",
  },
];

const areas = [
  "すべて",
  "東京・新宿",
  "東京・銀座",
  "東京・渋谷",
  "京都・祇園",
  "沖縄・恩納村",
  "大阪・梅田",
  "神奈川・箱根",
  "福岡・博多",
];

// -- Stars Component --
function Stars({ rating, size = "sm" }: { rating: number; size?: "sm" | "md" }) {
  const cls = size === "md" ? "h-4 w-4" : "h-3.5 w-3.5";
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${rating}点`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`${cls} ${i <= Math.round(rating) ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="ml-1 text-xs text-slate-500">{rating}</span>
    </span>
  );
}

// -- Main Component --
export default function SampleUI() {
  // Search state
  const [checkIn, setCheckIn] = useState("2026-03-20");
  const [checkOut, setCheckOut] = useState("2026-03-22");
  const [guests, setGuests] = useState(2);
  const [areaFilter, setAreaFilter] = useState("すべて");
  const [maxPrice, setMaxPrice] = useState(30000);
  const [minRating, setMinRating] = useState(0);
  const [searchKeyword, setSearchKeyword] = useState("");

  // Booking state
  const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
  const [bookingStep, setBookingStep] = useState<"list" | "detail" | "form" | "confirmed">("list");
  const [bookingForm, setBookingForm] = useState<BookingForm>({
    guestName: "",
    email: "",
    phone: "",
    plan: "素泊まり",
    requests: "",
  });
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Calculate nights
  const nights = useMemo(() => {
    const d1 = new Date(checkIn);
    const d2 = new Date(checkOut);
    const diff = Math.max(1, Math.round((d2.getTime() - d1.getTime()) / 86400000));
    return diff;
  }, [checkIn, checkOut]);

  // Filtered hotels
  const filteredHotels = useMemo(() => {
    return hotels.filter((h) => {
      if (areaFilter !== "すべて" && h.area !== areaFilter) return false;
      if (h.pricePerNight > maxPrice) return false;
      if (h.rating < minRating) return false;
      if (
        searchKeyword &&
        !h.name.includes(searchKeyword) &&
        !h.area.includes(searchKeyword) &&
        !h.tags.some((t) => t.includes(searchKeyword))
      )
        return false;
      return true;
    });
  }, [areaFilter, maxPrice, minRating, searchKeyword]);

  const formatPrice = (n: number) => new Intl.NumberFormat("ja-JP").format(n);

  const handleBook = () => {
    setBookingStep("confirmed");
    showNotification(`${selectedHotel?.name}の予約が完了しました！`);
  };

  const resetBooking = () => {
    setSelectedHotel(null);
    setBookingStep("list");
    setBookingForm({ guestName: "", email: "", phone: "", plan: "素泊まり", requests: "" });
  };

  const planExtra = (plan: BookingForm["plan"]) =>
    plan === "素泊まり" ? 0 : plan === "朝食付き" ? 1500 : 4000;

  const inputClasses =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 focus:outline-none transition";

  return (
    <section className="space-y-5">
      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-medium text-white shadow-xl shadow-emerald-600/20 animate-[slideIn_0.3s_ease-out]">
          <svg className="h-5 w-5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
          </svg>
          {notification}
        </div>
      )}

      {/* -- Search Bar -- */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5 tracking-wide uppercase">
              チェックイン
            </label>
            <input
              type="date"
              value={checkIn}
              onChange={(e) => setCheckIn(e.target.value)}
              aria-label="チェックイン日"
              className={inputClasses}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5 tracking-wide uppercase">
              チェックアウト
            </label>
            <input
              type="date"
              value={checkOut}
              onChange={(e) => setCheckOut(e.target.value)}
              aria-label="チェックアウト日"
              className={inputClasses}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5 tracking-wide uppercase">
              宿泊人数
            </label>
            <select
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              aria-label="宿泊人数"
              className={inputClasses}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n} value={n}>
                  {n}名
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 mb-1.5 tracking-wide uppercase">
              キーワード
            </label>
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                placeholder="温泉、駅近など"
                aria-label="キーワード検索"
                className={`${inputClasses} pl-9`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* -- Filters -- */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row gap-5 items-start sm:items-end">
          <div className="flex-1 min-w-0">
            <label className="block text-xs font-semibold text-slate-500 mb-1.5 tracking-wide uppercase">
              エリア
            </label>
            <select
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              aria-label="エリアフィルター"
              className={inputClasses}
            >
              {areas.map((a) => (
                <option key={a} value={a}>
                  {a}
                </option>
              ))}
            </select>
          </div>
          <div className="flex-1 min-w-0">
            <label className="block text-xs font-semibold text-slate-500 mb-1.5 tracking-wide uppercase">
              上限価格:{" "}
              <span className="font-bold text-slate-700 normal-case">
                ¥{formatPrice(maxPrice)}
              </span>
              <span className="normal-case">/泊</span>
            </label>
            <input
              type="range"
              min={3000}
              max={30000}
              step={500}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              aria-label="上限価格"
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 mt-0.5">
              <span>¥3,000</span>
              <span>¥30,000</span>
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <label className="block text-xs font-semibold text-slate-500 mb-1.5 tracking-wide uppercase">
              最低評価
            </label>
            <div className="flex gap-1.5">
              {[0, 3, 3.5, 4, 4.5].map((r) => (
                <button
                  key={r}
                  onClick={() => setMinRating(r)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                    minRating === r
                      ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/20"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {r === 0 ? "すべて" : `${r}+`}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* -- Hotel List -- */}
      {bookingStep === "list" && (
        <>
          <div className="flex items-center justify-between px-1">
            <p className="text-sm text-slate-500">
              <span className="font-bold text-slate-800">{filteredHotels.length}件</span>
              の宿泊施設 ({nights}泊 / {guests}名)
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {filteredHotels.map((hotel) => (
              <div
                key={hotel.id}
                className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden hover:shadow-lg hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer group"
                onClick={() => {
                  setSelectedHotel(hotel);
                  setBookingStep("detail");
                }}
              >
                {/* Hotel Photo */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={hotel.image}
                    alt={hotel.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  <div className="absolute bottom-3 left-3 flex gap-1.5">
                    {hotel.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-0.5 text-[11px] font-medium text-slate-700 shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                    {hotel.tags.length > 2 && (
                      <span className="rounded-full bg-white/90 backdrop-blur-sm px-2 py-0.5 text-[11px] font-medium text-slate-500 shadow-sm">
                        +{hotel.tags.length - 2}
                      </span>
                    )}
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="inline-flex items-center gap-1 rounded-full bg-white/90 backdrop-blur-sm px-2.5 py-1 text-xs font-bold text-amber-600 shadow-sm">
                      <svg className="h-3.5 w-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {hotel.rating}
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-4">
                  <h3 className="text-[15px] font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                    {hotel.name}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                      />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {hotel.area}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-1">{hotel.description}</p>

                  <div className="mt-3 pt-3 border-t border-slate-100 flex items-end justify-between">
                    <div>
                      <span className="text-lg font-bold text-slate-800">¥{formatPrice(hotel.pricePerNight)}</span>
                      <span className="text-xs text-slate-400"> /泊</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[11px] text-slate-400 block">
                        {nights}泊合計
                      </span>
                      <span className="text-sm font-semibold text-indigo-600">
                        ¥{formatPrice(hotel.pricePerNight * nights)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            {filteredHotels.length === 0 && (
              <div className="col-span-full text-center py-16">
                <svg
                  className="mx-auto h-12 w-12 text-slate-300 mb-3"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <p className="text-slate-400 text-sm">
                  条件に合う宿泊施設が見つかりませんでした。
                </p>
                <p className="text-slate-400 text-xs mt-1">フィルターを変更してお試しください。</p>
              </div>
            )}
          </div>
        </>
      )}

      {/* -- Hotel Detail -- */}
      {bookingStep === "detail" && selectedHotel && (
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          {/* Hero Image */}
          <div className="relative h-64 sm:h-80 overflow-hidden">
            <img
              src={selectedHotel.image}
              alt={selectedHotel.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <button
                onClick={resetBooking}
                className="text-xs text-white/80 hover:text-white mb-3 inline-flex items-center gap-1 transition"
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                一覧に戻る
              </button>
              <h3 className="text-2xl font-bold text-white mb-1">{selectedHotel.name}</h3>
              <p className="text-sm text-white/80 flex items-center gap-1">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {selectedHotel.area}
              </p>
            </div>
          </div>

          <div className="p-6 sm:p-8">
            {/* Rating & Tags Row */}
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center justify-center rounded-lg bg-amber-50 px-2.5 py-1.5 text-sm font-bold text-amber-700">
                  {selectedHotel.rating}
                </span>
                <div>
                  <Stars rating={selectedHotel.rating} size="md" />
                  <p className="text-xs text-slate-400 mt-0.5">
                    {selectedHotel.reviewCount}件のレビュー
                  </p>
                </div>
              </div>
              <div className="h-8 w-px bg-slate-200 hidden sm:block" />
              <div className="flex flex-wrap gap-1.5">
                {selectedHotel.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-indigo-50 text-indigo-700 px-3 py-1 text-xs font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Description */}
            <p className="text-sm text-slate-600 leading-relaxed mb-6">
              {selectedHotel.description}
            </p>

            {/* Amenity-style icons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
              {[
                { label: "Wi-Fi完備", icon: "M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.858 15.355-5.858 21.213 0" },
                { label: "フロント24H", icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" },
                { label: "禁煙ルーム", icon: "M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" },
                { label: "荷物預かり", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2 rounded-lg border border-slate-100 bg-slate-50 px-3 py-2.5"
                >
                  <svg className="h-4 w-4 text-slate-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={item.icon} />
                  </svg>
                  <span className="text-xs text-slate-600">{item.label}</span>
                </div>
              ))}
            </div>

            {/* Price summary */}
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-5 mb-6">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
                料金内訳
              </h4>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">宿泊料金</span>
                <span className="text-slate-700">
                  ¥{formatPrice(selectedHotel.pricePerNight)} x {nights}泊
                </span>
              </div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">宿泊人数</span>
                <span className="text-slate-700">{guests}名</span>
              </div>
              <div className="flex justify-between items-baseline font-bold pt-3 border-t border-slate-200 mt-3">
                <span className="text-slate-800">合計</span>
                <span className="text-indigo-600 text-xl">
                  ¥{formatPrice(selectedHotel.pricePerNight * nights)}
                </span>
              </div>
            </div>

            <button
              onClick={() => setBookingStep("form")}
              className="w-full rounded-xl bg-indigo-600 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/25 focus:ring-2 focus:ring-indigo-200 focus:outline-none transition-all"
            >
              予約手続きへ進む
            </button>
          </div>
        </div>
      )}

      {/* -- Booking Form -- */}
      {bookingStep === "form" && selectedHotel && (
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          {/* Form Header with mini hotel preview */}
          <div className="border-b border-slate-100 px-6 py-5">
            <button
              onClick={() => setBookingStep("detail")}
              className="text-xs text-indigo-600 hover:text-indigo-800 mb-3 inline-flex items-center gap-1 transition"
            >
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              詳細に戻る
            </button>
            <div className="flex items-center gap-4">
              <img
                src={selectedHotel.image}
                alt={selectedHotel.name}
                className="w-16 h-16 rounded-xl object-cover shrink-0"
              />
              <div>
                <h3 className="text-lg font-bold text-slate-800">{selectedHotel.name}</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  {checkIn} ~ {checkOut} ({nights}泊) / {guests}名
                </p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            {/* Step indicator */}
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-indigo-600 text-white text-[10px] font-bold">
                1
              </span>
              <span className="text-indigo-600 font-medium">プラン選択</span>
              <span className="flex-1 h-px bg-slate-200" />
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-200 text-slate-500 text-[10px] font-bold">
                2
              </span>
              <span>お客様情報</span>
              <span className="flex-1 h-px bg-slate-200" />
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-slate-200 text-slate-500 text-[10px] font-bold">
                3
              </span>
              <span>確認</span>
            </div>

            {/* Plan selection */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-3">宿泊プラン</label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(["素泊まり", "朝食付き", "朝夕食付き"] as const).map((plan) => {
                  const extra = planExtra(plan);
                  const selected = bookingForm.plan === plan;
                  const icons: Record<string, string> = {
                    素泊まり: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
                    朝食付き: "M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707",
                    朝夕食付き: "M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z",
                  };
                  return (
                    <button
                      key={plan}
                      onClick={() => setBookingForm((f) => ({ ...f, plan }))}
                      className={`relative rounded-xl border-2 p-4 text-left transition-all ${
                        selected
                          ? "border-indigo-500 bg-indigo-50/50 shadow-sm"
                          : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                      }`}
                    >
                      {selected && (
                        <span className="absolute top-3 right-3 inline-flex items-center justify-center w-5 h-5 rounded-full bg-indigo-600">
                          <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                      )}
                      <svg
                        className={`h-6 w-6 mb-2 ${selected ? "text-indigo-600" : "text-slate-400"}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d={icons[plan]} />
                      </svg>
                      <p className={`text-sm font-bold ${selected ? "text-indigo-700" : "text-slate-800"}`}>
                        {plan}
                      </p>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {extra === 0 ? "追加料金なし" : `+¥${formatPrice(extra)}/泊`}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Guest info */}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-3">お客様情報</label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">宿泊者名</label>
                  <input
                    type="text"
                    value={bookingForm.guestName}
                    onChange={(e) => setBookingForm((f) => ({ ...f, guestName: e.target.value }))}
                    placeholder="山田 太郎"
                    aria-label="宿泊者名"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">メールアドレス</label>
                  <input
                    type="email"
                    value={bookingForm.email}
                    onChange={(e) => setBookingForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="taro@example.com"
                    aria-label="メールアドレス"
                    className={inputClasses}
                  />
                </div>
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">電話番号</label>
              <input
                type="tel"
                value={bookingForm.phone}
                onChange={(e) => setBookingForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder="090-1234-5678"
                aria-label="電話番号"
                className={`${inputClasses} sm:max-w-xs`}
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1.5">ご要望・備考</label>
              <textarea
                value={bookingForm.requests}
                onChange={(e) => setBookingForm((f) => ({ ...f, requests: e.target.value }))}
                placeholder="レイトチェックイン希望、禁煙ルーム希望 など"
                rows={3}
                aria-label="ご要望"
                className={`${inputClasses} resize-none`}
              />
            </div>

            {/* Total */}
            <div className="rounded-xl bg-slate-50 border border-slate-100 p-5">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-3">
                お支払い金額
              </h4>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-500">宿泊料金</span>
                <span className="text-slate-700">
                  ¥{formatPrice(selectedHotel.pricePerNight)} x {nights}泊
                </span>
              </div>
              {bookingForm.plan !== "素泊まり" && (
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-slate-500">{bookingForm.plan}</span>
                  <span className="text-slate-700">
                    +¥{formatPrice(planExtra(bookingForm.plan) * nights)}
                  </span>
                </div>
              )}
              <div className="flex justify-between items-baseline font-bold pt-3 border-t border-slate-200 mt-3">
                <span className="text-slate-800">合計金額</span>
                <span className="text-indigo-600 text-xl">
                  ¥{formatPrice((selectedHotel.pricePerNight + planExtra(bookingForm.plan)) * nights)}
                </span>
              </div>
            </div>

            <button
              onClick={handleBook}
              className="w-full rounded-xl bg-indigo-600 py-3.5 text-sm font-bold text-white shadow-md shadow-indigo-600/20 hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-600/25 focus:ring-2 focus:ring-indigo-200 focus:outline-none transition-all"
            >
              この内容で予約を確定する
            </button>
          </div>
        </div>
      )}

      {/* -- Confirmation -- */}
      {bookingStep === "confirmed" && selectedHotel && (
        <div className="rounded-2xl border border-emerald-200 bg-gradient-to-b from-emerald-50 to-white shadow-sm overflow-hidden">
          <div className="p-8 sm:p-10 text-center">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
              <svg className="h-8 w-8 text-emerald-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-emerald-800 mb-2">予約が完了しました</h3>
            <p className="text-sm text-emerald-600 mb-6">ご予約ありがとうございます。</p>

            {/* Confirmation details card */}
            <div className="max-w-sm mx-auto rounded-xl bg-white border border-emerald-100 shadow-sm p-5 text-left mb-6">
              <div className="flex items-center gap-3 mb-4 pb-4 border-b border-slate-100">
                <img
                  src={selectedHotel.image}
                  alt={selectedHotel.name}
                  className="w-14 h-14 rounded-lg object-cover shrink-0"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-800">{selectedHotel.name}</h4>
                  <p className="text-xs text-slate-500">{selectedHotel.area}</p>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">日程</span>
                  <span className="text-slate-700">
                    {checkIn} ~ {checkOut} ({nights}泊)
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">人数</span>
                  <span className="text-slate-700">{guests}名</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">プラン</span>
                  <span className="text-slate-700">{bookingForm.plan}</span>
                </div>
                {bookingForm.guestName && (
                  <div className="flex justify-between">
                    <span className="text-slate-500">予約者</span>
                    <span className="text-slate-700">{bookingForm.guestName}様</span>
                  </div>
                )}
              </div>
            </div>

            {bookingForm.email && (
              <p className="text-xs text-slate-500 mb-6">
                確認メールを {bookingForm.email} に送信しました。
              </p>
            )}

            <button
              onClick={resetBooking}
              className="rounded-xl bg-emerald-600 px-8 py-3 text-sm font-bold text-white shadow-md shadow-emerald-600/20 hover:bg-emerald-700 transition-all"
            >
              別のホテルを探す
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
