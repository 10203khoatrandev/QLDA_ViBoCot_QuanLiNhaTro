"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Search,
  Plus,
  Home,
  Users,
  DoorOpen,
  AlertCircle,
  ArrowUpRight,
  Building2,
  SlidersHorizontal,
  MapPin,
} from "lucide-react";

import {
  initialRooms,
  roomTypeOf,
  statusMeta,
  vnd,
  type RoomStatus,
} from "@/lib/rooms";

const filters = [
  { value: "all", label: "Tất cả" },
  { value: "occupied", label: "Đang thuê" },
  { value: "vacant", label: "Còn trống" },
  { value: "overdue", label: "Chưa đóng tiền" },
  { value: "repair", label: "Đang sửa" },
];

const statusStyles: Record<RoomStatus, string> = {
  occupied: "bg-emerald-50 text-emerald-700 border-emerald-100",
  vacant: "bg-sky-50 text-sky-700 border-sky-100",
  overdue: "bg-rose-50 text-rose-700 border-rose-100",
  repair: "bg-slate-100 text-slate-600 border-slate-200",
};

export default function RoomPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const stats = [
    {
      label: "Tổng số phòng",
      value: initialRooms.length,
      icon: Building2,
      color: "bg-slate-100 text-slate-700",
    },
    {
      label: "Đang có khách",
      value: initialRooms.filter(
        (r) => r.status === "occupied"
      ).length,
      icon: Users,
      color: "bg-emerald-50 text-emerald-700",
    },
    {
      label: "Phòng còn trống",
      value: initialRooms.filter(
        (r) => r.status === "vacant"
      ).length,
      icon: DoorOpen,
      color: "bg-sky-50 text-sky-700",
    },
    {
      label: "Cần xử lý",
      value: initialRooms.filter(
        (r) => r.status === "overdue" || r.status === "repair"
      ).length,
      icon: AlertCircle,
      color: "bg-rose-50 text-rose-700",
    },
  ];

  const filteredRooms = useMemo(() => {
    return initialRooms.filter((room) => {
      const matchesSearch =
        room.id.toLowerCase().includes(search.toLowerCase()) ||
        room.tenant?.toLowerCase().includes(search.toLowerCase()) ||
        roomTypeOf(room.type).name.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        filter === "all" || room.status === filter;

      return matchesSearch && matchesStatus;
    });
  }, [search, filter]);

  return (
    <main className="min-h-screen bg-[#F7F8F6] px-4 py-6 md:px-8 md:py-9">
      <div className="mx-auto max-w-7xl space-y-8">

        {/* HEADER */}
        <header className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-teal-700">
              <Building2 size={16} />
              <span>QUẢN LÝ NHÀ TRỌ</span>
            </div>

            <h1 className="text-3xl font-bold tracking-tight text-slate-900">
              Quản lý phòng
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              Theo dõi tình trạng và thông tin các phòng cho thuê.
            </p>
          </div>

          <Link
            href="/khach-thue/moi"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-teal-800 px-5 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-900"
          >
            <Plus size={18} />
            Thêm khách thuê
          </Link>
        </header>

        {/* STATISTICS */}
        <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.color}`}>
                    <Icon size={21} />
                  </div>
                  <ArrowUpRight size={17} className="text-slate-300" />
                </div>

                <p className="mt-5 text-3xl font-bold tabular-nums text-slate-900">
                  {item.value}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  {item.label}
                </p>
              </div>
            );
          })}
        </section>

        {/* ROOM LIST */}
        <section className="space-y-5">

          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Danh sách phòng
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Hiển thị {filteredRooms.length} / {initialRooms.length} phòng
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Tìm phòng, khách thuê..."
                  className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm outline-none transition focus:border-teal-600 focus:ring-2 focus:ring-teal-100 sm:w-64"
                />
              </div>
            </div>
          </div>

          {/* FILTER */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <SlidersHorizontal size={17} className="shrink-0 text-slate-400" />

            {filters.map((item) => (
              <button
                key={item.value}
                onClick={() => setFilter(item.value)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition ${
                  filter === item.value
                    ? "bg-teal-800 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-600 hover:border-teal-300 hover:text-teal-800"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* CARDS */}
          {filteredRooms.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {filteredRooms.map((room) => {
                const type = roomTypeOf(room.type);
                const status = statusMeta[room.status];

                return (
                  <Link
                    key={room.id}
                    href={`/phong/${room.id}`}
                    className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl"
                  >
                    {/* IMAGE */}
                    <div className="relative h-48 overflow-hidden" style={{ backgroundColor: type.tint }}>
                      {type.photo ? (
                        <img
                          src={type.photo}
                          alt={type.name}
                          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full items-center justify-center">
                          <Home size={54} className="text-teal-800/30" />
                        </div>
                      )}

                      <div className="absolute left-4 top-4 rounded-lg bg-white/95 px-3 py-1.5 text-sm font-bold text-slate-900 shadow-sm">
                        PHÒNG {room.id}
                      </div>

                      <div className={`absolute right-4 top-4 rounded-full border px-3 py-1.5 text-xs font-semibold ${statusStyles[room.status]}`}>
                        <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-current" />
                        {status.label}
                      </div>

                      <div className="absolute bottom-4 left-4 flex items-center gap-1.5 rounded-lg bg-black/45 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
                        <MapPin size={13} />
                        Tầng {room.floor}
                      </div>
                    </div>

                    {/* CONTENT */}
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 group-hover:text-teal-800">
                            {type.name}
                          </h3>
                          <p className="mt-1 text-sm text-slate-500">
                            {type.area} m² · Tối đa {type.maxGuests} người
                          </p>
                        </div>

                        <ArrowUpRight
                          size={20}
                          className="shrink-0 text-slate-300 transition group-hover:text-teal-700"
                        />
                      </div>

                      <div className="my-4 border-t border-slate-100" />

                      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
                        Khách thuê
                      </p>

                      <p className="mt-1 truncate text-sm font-semibold text-slate-800">
                        {room.tenant || "Chưa có khách thuê"}
                      </p>

                      <div className="mt-4 flex items-end justify-between">
                        <div>
                          <p className="text-xs text-slate-400">Giá thuê / tháng</p>
                          <p className="mt-1 text-xl font-bold tabular-nums text-teal-800">
                            {vnd(room.price)}
                          </p>
                        </div>

                        {room.status === "overdue" && (
                          <span className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700">
                            Nợ {vnd(room.debt || 0)}
                          </span>
                        )}

                        {room.status === "vacant" && (
                          <span className="rounded-lg bg-sky-50 px-3 py-2 text-xs font-semibold text-sky-700">
                            Sẵn sàng thuê
                          </span>
                        )}

                        {room.status === "repair" && (
                          <span className="rounded-lg bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-600">
                            Bảo trì
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
              <Search size={32} className="mx-auto text-slate-300" />
              <p className="mt-3 font-semibold text-slate-700">
                Không tìm thấy phòng
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Thử thay đổi từ khóa hoặc bộ lọc.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
