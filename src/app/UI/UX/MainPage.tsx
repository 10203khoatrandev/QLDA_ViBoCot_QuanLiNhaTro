"use client";

import Link from "next/link";
import { Be_Vietnam_Pro } from "next/font/google";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";

/* Be Vietnam Pro được thiết kế riêng cho tiếng Việt: dấu thanh rõ, dễ đọc ở cỡ chữ lớn */
const font = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/* ---------- Kiểu dữ liệu & dữ liệu mẫu (thay bằng API/DB của bạn) ---------- */

type RoomStatus = "occupied" | "vacant" | "overdue" | "repair";

interface Room {
  id: string;
  floor: number;
  status: RoomStatus;
  price: number;
  tenant?: string;
  phone?: string;
  moveIn?: string;
  contractEnd?: string;
  debt?: number;
  debtNote?: string;
  occupants?: number;
}

const initialRooms: Room[] = [
  { id: "101", floor: 1, status: "occupied", price: 2_500_000, tenant: "Nguyễn Văn An", phone: "0903 112 233", moveIn: "03/2025", contractEnd: "03/2027" },
  { id: "102", floor: 1, status: "overdue", price: 2_500_000, tenant: "Trần Thị Bích", phone: "0912 445 566", moveIn: "08/2025", contractEnd: "08/2027", debt: 2_850_000, debtNote: "Trễ 5 ngày" },
  { id: "103", floor: 1, status: "vacant", price: 2_300_000 },
  { id: "104", floor: 1, status: "occupied", price: 2_300_000, tenant: "Lê Minh Cường", phone: "0987 654 321", moveIn: "11/2025", contractEnd: "01/2027" },
  { id: "201", floor: 2, status: "occupied", price: 2_800_000, tenant: "Phạm Thu Dung", phone: "0938 777 888", moveIn: "01/2026", contractEnd: "01/2028" },
  { id: "202", floor: 2, status: "repair", price: 2_800_000 },
  { id: "203", floor: 2, status: "occupied", price: 2_800_000, tenant: "Hoàng Gia Huy", phone: "0976 321 654", moveIn: "01/2026", contractEnd: "01/2027" },
  { id: "204", floor: 2, status: "overdue", price: 2_600_000, tenant: "Võ Ngọc Lan", phone: "0909 888 000", moveIn: "05/2026", contractEnd: "05/2027", debt: 3_120_000, debtNote: "Trễ 2 ngày" },
  { id: "301", floor: 3, status: "vacant", price: 3_000_000 },
  { id: "302", floor: 3, status: "occupied", price: 3_000_000, tenant: "Đặng Quốc Khánh", phone: "0917 090 909", moveIn: "06/2026", contractEnd: "06/2027" },
  { id: "303", floor: 3, status: "occupied", price: 3_000_000, tenant: "Bùi Thanh Mai", phone: "0966 123 987", moveIn: "09/2026", contractEnd: "09/2027" },
  { id: "304", floor: 3, status: "vacant", price: 2_900_000 },
];

const monthly = [
  { m: "T7", v: 21.4 },
  { m: "T8", v: 22.8 },
  { m: "T9", v: 23.1 },
  { m: "T10", v: 22.0 },
  { m: "T11", v: 23.6 },
];

const activity = [
  { t: "Hôm nay, 08:40", text: "Phòng 303 đóng tiền tháng 12", amount: "+3.000.000đ" },
  { t: "Hôm qua", text: "Chốt chỉ số điện nước phòng 201" },
  { t: "10/12", text: "Phòng 202 báo hỏng máy lạnh, đã chuyển sang sửa chữa" },
  { t: "08/12", text: "Phòng 302 đóng tiền tháng 12", amount: "+3.000.000đ" },
];

const EXPECTED = 24_100_000;
const INITIAL_COLLECTED = 14_850_000;
const NOW = { month: 12, year: 2026 };
const EXPIRING_WITHIN_MONTHS = 3;

/* ---------- Cấu hình hiển thị ---------- */

const statusMeta: Record<RoomStatus, { label: string; tile: string; chip: string; dot: string }> = {
  occupied: { label: "Đang thuê", tile: "border-teal-200 bg-white", chip: "bg-teal-100 text-teal-900", dot: "bg-teal-600" },
  vacant: { label: "Còn trống", tile: "border-dashed border-sky-400 bg-sky-50", chip: "bg-sky-100 text-sky-900", dot: "bg-sky-600" },
  overdue: { label: "Chưa đóng tiền", tile: "border-rose-300 bg-rose-50", chip: "bg-rose-100 text-rose-900", dot: "bg-rose-600" },
  repair: { label: "Đang sửa", tile: "border-slate-300 bg-slate-100", chip: "bg-slate-200 text-slate-800", dot: "bg-slate-500" },
};

type IconName = "home" | "rooms" | "users" | "invoice" | "bolt" | "settings";

const nav: { href: string; label: string; icon: IconName; badge?: number }[] = [
  { href: "/", label: "Tổng quan", icon: "home" },
  { href: "/phong", label: "Phòng", icon: "rooms" },
  { href: "/khach-thue", label: "Khách thuê", icon: "users" },
  { href: "/hoa-don", label: "Hóa đơn", icon: "invoice", badge: 3 },
  { href: "/dien-nuoc", label: "Điện nước", icon: "bolt" },
  { href: "/cai-dat", label: "Cài đặt", icon: "settings" },
];
const ACTIVE_HREF = "/";

const vnd = (n: number) => new Intl.NumberFormat("vi-VN").format(n) + "đ";
const initial = (name: string) => name.trim().split(" ").pop()!.charAt(0).toUpperCase();
const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

const monthsLeft = (end?: string) => {
  if (!end) return Infinity;
  const [m, y] = end.split("/").map(Number);
  return (y - NOW.year) * 12 + (m - NOW.month);
};

const roomTypes: Record<number, { name: string; maxGuests: number }> = {
  2_300_000: { name: "Studio", maxGuests: 2 },
  2_500_000: { name: "Studio có ban công", maxGuests: 2 },
  2_600_000: { name: "Duplex không có ban công", maxGuests: 4 },
  2_800_000: { name: "Duplex có ban công", maxGuests: 4 },
  2_900_000: { name: "Superior Room", maxGuests: 5 },
  3_000_000: { name: "Deluxe Room", maxGuests: 5 },
};

const roomType = (price: number) => roomTypes[price] ?? { name: "Phòng tiêu chuẩn", maxGuests: 2 };

const RING = 2 * Math.PI * 52;

/* Vòng focus dùng chung: luôn nhìn thấy khi dùng bàn phím */
const focus = "outline-none focus-visible:ring-2 focus-visible:ring-teal-600 focus-visible:ring-offset-2";
const focusLight = "outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0F3F3D]";

/* ---------- Biểu tượng ---------- */

const icons: Record<IconName | "search" | "phone" | "close", ReactNode> = {
  home: <path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6" />,
  rooms: <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />,
  users: <path d="M16 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 20v-1a4 4 0 00-3-3.87M16 4.13a3.5 3.5 0 010 6.74" />,
  invoice: <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />,
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7z" />,
  settings: (
    <>
      <path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1" />
      <circle cx="15" cy="6" r="2" />
      <circle cx="9" cy="12" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </>
  ),
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
};

function Icon({ name, className = "h-6 w-6" }: { name: keyof typeof icons; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#0F3F3D] text-amber-300">
        <Icon name="home" className="h-6 w-6" />
      </span>
      <div>
        <p className="text-lg font-bold leading-tight text-[#0F3F3D]">Nhà trọ Vi Bơ Cốt</p>
        <p className="text-sm text-slate-600">12 phòng, 3 tầng</p>
      </div>
    </div>
  );
}

/* ---------- Trang chủ ---------- */

interface Toast {
  msg: string;
  undo?: () => void;
}

export default function HomePage() {
  const [rooms, setRooms] = useState<Room[]>(initialRooms);
  const [collected, setCollected] = useState(INITIAL_COLLECTED);
  const [filter, setFilter] = useState<RoomStatus | "all">("all");
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<Toast | null>(null);
  const [mounted, setMounted] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMounted(true), []);

  /* Thông báo tự tắt; thông báo có "Hoàn tác" ở lại lâu hơn để kịp bấm */
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), toast.undo ? 7000 : 3500);
    return () => clearTimeout(t);
  }, [toast]);

  /* Ngăn chi tiết: Esc để đóng, khóa cuộn nền, trả focus về nút đã mở */
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previous?.focus?.();
    };
  }, [open]);

  const count = (s: RoomStatus) => rooms.filter((r) => r.status === s).length;
  const rented = count("occupied") + count("overdue");
  const pct = rented / rooms.length;
  const collectPct = Math.min(collected / EXPECTED, 1);
  const remaining = Math.max(EXPECTED - collected, 0);
  const dues = rooms.filter((r) => r.status === "overdue");
  const totalDue = dues.reduce((s, r) => s + (r.debt ?? 0), 0);
  const selected = rooms.find((r) => r.id === selectedId) ?? null;

  const expiring = useMemo(
    () =>
      rooms
        .filter((r) => r.tenant && monthsLeft(r.contractEnd) <= EXPIRING_WITHIN_MONTHS)
        .sort((a, b) => monthsLeft(a.contractEnd) - monthsLeft(b.contractEnd)),
    [rooms],
  );

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rooms.filter(
      (r) =>
        (filter === "all" || r.status === filter) &&
        (!q || r.id.includes(q) || r.tenant?.toLowerCase().includes(q)),
    );
  }, [rooms, filter, query]);
  const floors = [...new Set(visible.map((r) => r.floor))];

  const openRoom = (id: string) => {
    setSelectedId(id);
    setOpen(true);
  };

  const markPaid = (id: string) => {
    const prev = rooms.find((x) => x.id === id);
    if (!prev?.debt) return;
    const amount = prev.debt;
    setCollected((c) => c + amount);
    setRooms((all) =>
      all.map((x) => (x.id === id ? { ...x, status: "occupied", debt: undefined, debtNote: undefined } : x)),
    );
    setToast({
      msg: `Đã ghi nhận thu ${vnd(amount)} từ phòng ${id}`,
      undo: () => {
        setCollected((c) => c - amount);
        setRooms((all) => all.map((x) => (x.id === id ? prev : x)));
        setToast({ msg: `Đã hoàn tác, phòng ${id} chưa đóng tiền` });
      },
    });
  };

  const markRepaired = (id: string) => {
    setRooms((all) => all.map((x) => (x.id === id ? { ...x, status: "vacant" } : x)));
    setToast({ msg: `Phòng ${id} đã sửa xong, sẵn sàng cho thuê` });
  };

  const chart = [...monthly, { m: "T12", v: collected / 1_000_000 }];
  const chartMax = 28;
  const filters: [RoomStatus | "all", string, number][] = [
    ["all", "Tất cả", rooms.length],
    ...(Object.keys(statusMeta) as RoomStatus[]).map((s): [RoomStatus, string, number] => [s, statusMeta[s].label, count(s)]),
  ];

  return (
    <>
      <main className="mx-auto w-full max-w-6xl space-y-6 px-4 pb-28 pt-5 md:px-8 md:pb-10 md:pt-8">
        {/* Tổng quan tháng: điểm nhấn duy nhất của trang */}
        <section aria-labelledby="overview" className="rounded-3xl bg-[#0F3F3D] text-white">
          <div className="grid gap-7 p-6 md:grid-cols-[auto_1fr] md:items-center md:gap-10 md:p-9">
            <div className="relative mx-auto h-40 w-40 shrink-0 md:mx-0">
              <svg
                viewBox="0 0 120 120"
                className="h-full w-full -rotate-90"
                role="img"
                aria-label={`Có khách ở ${rented} trên ${rooms.length} phòng`}
              >
                <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,.16)" strokeWidth="11" />
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  fill="none"
                  stroke="#FBBF24"
                  strokeWidth="11"
                  strokeLinecap="round"
                  strokeDasharray={RING}
                  strokeDashoffset={mounted ? RING * (1 - pct) : RING}
                  className="transition-[stroke-dashoffset] duration-1000 ease-out motion-reduce:transition-none"
                />
              </svg>
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <p className="text-4xl font-bold leading-none tabular-nums">
                    {rented}/{rooms.length}
                  </p>
                  <p className="mt-1.5 text-sm text-teal-100">phòng có khách</p>
                </div>
              </div>
            </div>

            <div>
              <h1 id="overview" className="text-3xl font-bold">
                Tháng 12/2026
              </h1>
              <p className="mt-1 text-lg text-teal-50">
                {dues.length > 0
                  ? `Còn ${dues.length} phòng chưa đóng tiền, tổng cộng ${vnd(totalDue)}.`
                  : "Tất cả các phòng đã đóng tiền tháng này."}
              </p>

              <div className="mt-6">
                <p className="text-base text-teal-100">Đã thu tháng này</p>
                <p className="text-4xl font-bold tabular-nums">{vnd(collected)}</p>
                <div
                  className="mt-3 h-3.5 overflow-hidden rounded-full bg-white/15"
                  role="progressbar"
                  aria-valuenow={Math.round(collectPct * 100)}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Tiến độ thu tiền tháng này"
                >
                  <div
                    className="h-full rounded-full bg-amber-400 transition-[width] duration-700 motion-reduce:transition-none"
                    style={{ width: `${collectPct * 100}%` }}
                  />
                </div>
                <div className="mt-2 flex flex-wrap justify-between gap-x-4 text-base text-teal-100">
                  <span>Đạt {Math.round(collectPct * 100)}% của {vnd(EXPECTED)}</span>
                  <span className="font-semibold text-white">
                    {remaining > 0 ? `Còn thiếu ${vnd(remaining)}` : "Đã thu đủ"}
                  </span>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href="/hoa-don/moi"
                  className={`inline-flex min-h-12 items-center rounded-xl bg-amber-400 px-6 text-base font-semibold text-[#0F3F3D] hover:bg-amber-300 ${focusLight}`}
                >
                  Lập hóa đơn
                </Link>
                <Link
                  href="/dien-nuoc"
                  className={`inline-flex min-h-12 items-center rounded-xl border border-white/40 px-5 text-base font-semibold hover:bg-white/10 ${focusLight}`}
                >
                  Chốt điện nước
                </Link>
                <Link
                  href="/khach-thue/moi"
                  className={`inline-flex min-h-12 items-center rounded-xl border border-white/40 px-5 text-base font-semibold hover:bg-white/10 ${focusLight}`}
                >
                  Thêm khách thuê
                </Link>
              </div>
            </div>
          </div>
        </section>

        <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
          {/* Việc cần làm lên trước trên điện thoại */}
          <div className="order-1 space-y-6 lg:order-2">
            <section aria-labelledby="due" className="rounded-3xl border border-slate-900/[0.06] bg-white p-5 md:p-6">
              <div className="flex items-baseline justify-between gap-3">
                <h2 id="due" className="text-xl font-bold">
                  Cần thu tiền
                </h2>
                {dues.length > 0 && <p className="text-base font-semibold tabular-nums text-rose-700">{vnd(totalDue)}</p>}
              </div>
              {dues.length === 0 ? (
                <p className="mt-4 rounded-2xl bg-teal-50 px-4 py-7 text-center text-base text-teal-900">
                  Đã thu đủ. Không còn khoản nào quá hạn.
                </p>
              ) : (
                <ul className="mt-4 space-y-3">
                  {dues.map((r) => (
                    <li key={r.id} className="rounded-2xl border border-rose-200 bg-rose-50 p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-lg font-semibold">Phòng {r.id}</p>
                          <p className="truncate text-base">{r.tenant}</p>
                          <p className="text-base font-medium text-rose-800">{r.debtNote}</p>
                        </div>
                        <p className="shrink-0 text-lg font-bold tabular-nums">{vnd(r.debt!)}</p>
                      </div>
                      <div className="mt-4 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => markPaid(r.id)}
                          className={`min-h-12 rounded-xl bg-teal-700 px-3 text-base font-semibold text-white hover:bg-teal-800 ${focus}`}
                        >
                          Đã thu tiền
                        </button>
                        <button
                          type="button"
                          onClick={() => setToast({ msg: `Đã gửi nhắc nợ tới ${r.tenant}` })}
                          className={`min-h-12 rounded-xl border border-slate-300 bg-white px-3 text-base font-semibold hover:bg-slate-100 ${focus}`}
                        >
                          Gửi nhắc nợ
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </section>

            <section aria-labelledby="expiring" className="rounded-3xl border border-slate-900/[0.06] bg-white p-5 md:p-6">
              <h2 id="expiring" className="text-xl font-bold">
                Hợp đồng sắp hết hạn
              </h2>
              {expiring.length === 0 ? (
                <p className="mt-3 text-base text-slate-600">Chưa có hợp đồng nào hết hạn trong {EXPIRING_WITHIN_MONTHS} tháng tới.</p>
              ) : (
                <ul className="mt-4 space-y-2">
                  {expiring.map((r) => {
                    const left = monthsLeft(r.contractEnd);
                    return (
                      <li key={r.id}>
                        <button
                          type="button"
                          onClick={() => openRoom(r.id)}
                          className={`flex min-h-14 w-full items-center justify-between gap-3 rounded-2xl bg-amber-50 px-4 py-2 text-left hover:bg-amber-100 ${focus}`}
                        >
                          <span>
                            <span className="block font-semibold">Phòng {r.id}</span>
                            <span className="block text-base text-slate-700">{r.tenant}</span>
                          </span>
                          <span className="text-right text-base">
                            <span className="block font-semibold tabular-nums">{r.contractEnd}</span>
                            <span className="block text-slate-700">{left <= 0 ? "hết hạn tháng này" : `còn ${left} tháng`}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          </div>

          {/* Sơ đồ phòng */}
          <section aria-labelledby="room-map" className="order-2 rounded-3xl border border-slate-900/[0.06] bg-white p-5 md:p-6 lg:order-1">
            <h2 id="room-map" className="text-xl font-bold">
              Sơ đồ phòng
            </h2>

            <label className="relative mt-4 block">
              <span className="sr-only">Tìm phòng hoặc khách thuê</span>
              <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm số phòng hoặc tên khách"
                className="min-h-12 w-full rounded-xl border border-slate-300 bg-white pl-11 pr-4 text-base outline-none placeholder:text-slate-500 focus:border-teal-600 focus:ring-2 focus:ring-teal-200"
              />
            </label>

            <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Lọc phòng theo trạng thái">
              {filters.map(([key, label, n]) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={filter === key}
                  onClick={() => setFilter(key)}
                  className={`min-h-11 rounded-full border px-4 text-base font-medium ${focus} ${
                    filter === key
                      ? "border-teal-800 bg-teal-800 text-white"
                      : "border-slate-300 bg-white text-slate-800 hover:bg-slate-100"
                  }`}
                >
                  {label} <span className="ml-0.5 tabular-nums opacity-80">{n}</span>
                </button>
              ))}
            </div>

            {visible.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-dashed border-slate-300 px-4 py-12 text-center">
                <p className="text-lg font-semibold">Không có phòng phù hợp</p>
                <p className="mt-1 text-base text-slate-600">Thử đổi bộ lọc hoặc từ khóa tìm kiếm.</p>
                <button
                  type="button"
                  onClick={() => {
                    setFilter("all");
                    setQuery("");
                  }}
                  className={`mt-5 min-h-12 rounded-xl bg-teal-700 px-6 text-base font-semibold text-white hover:bg-teal-800 ${focus}`}
                >
                  Xóa bộ lọc
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-6">
                {floors.map((f) => (
                  <div key={f}>
                    <h3 className="mb-3 text-base font-semibold text-slate-700">Tầng {f}</h3>
                    <ul className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4">
                      {visible
                        .filter((r) => r.floor === f)
                        .map((r) => (
                          <li key={r.id}>
                            <button
                              type="button"
                              onClick={() => openRoom(r.id)}
                              aria-label={`Phòng ${r.id}, ${statusMeta[r.status].label}${r.tenant ? `, ${r.tenant}` : ""}. Bấm để xem chi tiết`}
                              className={`flex h-full w-full flex-col rounded-2xl border-2 p-4 text-left hover:shadow-md ${focus} motion-safe:transition motion-safe:hover:-translate-y-0.5 ${statusMeta[r.status].tile}`}
                            >
                              <div className="flex items-start justify-between">
                                <span className="text-3xl font-bold leading-none">{r.id}</span>
                                {r.tenant ? (
                                  <span
                                    className="grid h-9 w-9 place-items-center rounded-full bg-teal-700 text-base font-bold text-white"
                                    aria-hidden="true"
                                  >
                                    {initial(r.tenant)}
                                  </span>
                                ) : (
                                  <span className={`mt-1 h-3 w-3 rounded-full ${statusMeta[r.status].dot}`} aria-hidden="true" />
                                )}
                              </div>
                              <span className="mt-3 truncate text-base font-medium">{r.tenant ?? "Chưa có khách"}</span>
                              <span
                                className={`mt-2 w-fit rounded-full px-2.5 py-0.5 text-sm font-semibold ${statusMeta[r.status].chip}`}
                              >
                                {statusMeta[r.status].label}
                              </span>
                              {r.status === "overdue" && r.debt && (
                                <span className="mt-2 text-base font-bold tabular-nums text-rose-800">Nợ {vnd(r.debt)}</span>
                              )}
                              <span className="mt-3 text-sm tabular-nums text-slate-700">{vnd(r.price)}/tháng</span>
                              <span className="text-sm text-slate-600">
                                {roomType(r.price).name}, tối đa {roomType(r.price).maxGuests} người
                              </span>
                            </button>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Doanh thu 6 tháng */}
          <section aria-labelledby="revenue" className="rounded-3xl border border-slate-900/[0.06] bg-white p-5 md:p-6">
            <h2 id="revenue" className="text-xl font-bold">
              Doanh thu 6 tháng gần nhất
            </h2>
            <p className="text-base text-slate-600">Đơn vị: triệu đồng. Cột vàng là tháng 12, tính theo số tiền đã thu.</p>
            <ul className="mt-5 flex h-52 items-end gap-2 sm:gap-3">
              {chart.map((c, i) => (
                <li key={c.m} className="flex h-full flex-1 flex-col items-center">
                  <div className="flex w-full flex-1 flex-col items-center justify-end gap-1">
                    <span className="text-sm font-semibold tabular-nums">{c.v.toFixed(1)}</span>
                    <div
                      className={`w-full rounded-t-lg transition-[height] duration-700 motion-reduce:transition-none ${
                        i === chart.length - 1 ? "bg-amber-400" : "bg-teal-700"
                      }`}
                      style={{ height: mounted ? `${(c.v / chartMax) * 100}%` : "0%" }}
                    />
                  </div>
                  <span className="mt-2 text-sm text-slate-700">{c.m}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Hoạt động */}
          <section aria-labelledby="activity" className="rounded-3xl border border-slate-900/[0.06] bg-white p-5 md:p-6">
            <h2 id="activity" className="text-xl font-bold">
              Hoạt động gần đây
            </h2>
            <ul className="mt-5 space-y-5 border-l-2 border-slate-200 pl-5">
              {activity.map((a) => (
                <li key={a.t + a.text} className="relative">
                  <span
                    className="absolute -left-[27px] top-2 h-3 w-3 rounded-full bg-teal-600 ring-4 ring-white"
                    aria-hidden="true"
                  />
                  <p className="text-sm text-slate-600">{a.t}</p>
                  <p className="text-base">
                    {a.text}
                    {a.amount && <span className="ml-2 font-semibold tabular-nums text-teal-800">{a.amount}</span>}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </main>

      {/* Ngăn chi tiết phòng */}
      <div
        className={`fixed inset-0 z-30 bg-slate-900/50 transition-opacity motion-reduce:transition-none ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={selected ? `Chi tiết phòng ${selected.id}` : "Chi tiết phòng"}
        className={`${font.className} fixed right-0 top-0 z-40 flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-[transform,visibility] duration-300 motion-reduce:transition-none ${
          open ? "translate-x-0" : "invisible translate-x-full"
        }`}
      >
        {selected && (
          <>
            <div className="flex items-start justify-between gap-3 border-b border-slate-200 p-5">
              <div>
                <p className="text-3xl font-bold">Phòng {selected.id}</p>
                <span
                  className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-semibold ${statusMeta[selected.status].chip}`}
                >
                  {statusMeta[selected.status].label}
                </span>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className={`flex min-h-12 items-center gap-2 rounded-xl px-4 text-base font-medium hover:bg-slate-100 ${focus}`}
              >
                <Icon name="close" className="h-5 w-5" />
                Đóng
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto p-5">
              {selected.status === "overdue" && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4">
                  <p className="text-base font-medium text-rose-800">{selected.debtNote}</p>
                  <p className="text-2xl font-bold tabular-nums">{vnd(selected.debt!)}</p>
                </div>
              )}
              <dl className="divide-y divide-slate-100 text-base">
                <Row k="Khách thuê" v={selected.tenant ?? "Chưa có"} />
                {selected.phone && (
                  <Row
                    k="Điện thoại"
                    v={
                      <a href={telHref(selected.phone)} className="text-teal-800 underline underline-offset-2">
                        {selected.phone}
                      </a>
                    }
                  />
                )}
                <Row k="Giá thuê" v={`${vnd(selected.price)}/tháng`} />
                <Row k="Hạng phòng" v={roomType(selected.price).name} />
                <Row k="Số người tối đa" v={`${roomType(selected.price).maxGuests} người`} />
                {selected.moveIn && <Row k="Vào ở từ" v={selected.moveIn} />}
                {selected.contractEnd && <Row k="Hợp đồng đến" v={selected.contractEnd} />}
              </dl>
            </div>

            <div className="space-y-2 border-t border-slate-200 p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
              {selected.status === "overdue" && (
                <button
                  type="button"
                  onClick={() => {
                    markPaid(selected.id);
                    setOpen(false);
                  }}
                  className={`min-h-12 w-full rounded-xl bg-teal-700 px-4 text-base font-semibold text-white hover:bg-teal-800 ${focus}`}
                >
                  Ghi nhận đã thu tiền
                </button>
              )}
              {selected.status === "repair" && (
                <button
                  type="button"
                  onClick={() => {
                    markRepaired(selected.id);
                    setOpen(false);
                  }}
                  className={`min-h-12 w-full rounded-xl bg-teal-700 px-4 text-base font-semibold text-white hover:bg-teal-800 ${focus}`}
                >
                  Đánh dấu đã sửa xong
                </button>
              )}
              {selected.status === "vacant" && (
                <Link
                  href="/khach-thue/moi"
                  className={`flex min-h-12 items-center justify-center rounded-xl bg-teal-700 px-4 text-base font-semibold text-white hover:bg-teal-800 ${focus}`}
                >
                  Thêm khách thuê
                </Link>
              )}
              {(selected.status === "occupied" || selected.status === "overdue") && (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href={`/hoa-don/moi?phong=${selected.id}`}
                    className={`flex min-h-12 items-center justify-center rounded-xl px-3 text-center text-base font-semibold ${focus} ${
                      selected.status === "occupied"
                        ? "bg-teal-700 text-white hover:bg-teal-800"
                        : "border border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    Lập hóa đơn
                  </Link>
                  {selected.phone && (
                    <a
                      href={telHref(selected.phone)}
                      className={`flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 px-3 text-base font-semibold hover:bg-slate-100 ${focus}`}
                    >
                      <Icon name="phone" className="h-5 w-5" />
                      Gọi khách
                    </a>
                  )}
                </div>
              )}
              <Link
                href={`/phong/${selected.id}`}
                className={`flex min-h-11 items-center justify-center rounded-xl px-4 text-base font-semibold text-teal-800 hover:underline ${focus}`}
              >
                Xem trang chi tiết phòng
              </Link>
            </div>
          </>
        )}
      </aside>

      {/* Thông báo (nằm trên thanh điều hướng dưới ở điện thoại) */}
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center px-4 md:bottom-8"
      >
        {toast && (
          <div className="pointer-events-auto flex max-w-md items-center gap-4 rounded-2xl bg-slate-900 py-3 pl-5 pr-3 text-base font-medium text-white shadow-lg">
            <p>{toast.msg}</p>
            {toast.undo && (
              <button
                type="button"
                onClick={toast.undo}
                className="min-h-11 shrink-0 rounded-xl px-4 font-semibold text-amber-300 outline-none hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-white"
              >
                Hoàn tác
              </button>
            )}
          </div>
        )}
      </div>
    </>
  );
}

function Row({ k, v }: { k: string; v: ReactNode }) {
  return (
    <div className="flex justify-between gap-4 py-3.5">
      <dt className="text-slate-600">{k}</dt>
      <dd className="text-right font-medium">{v}</dd>
    </div>
  );
}