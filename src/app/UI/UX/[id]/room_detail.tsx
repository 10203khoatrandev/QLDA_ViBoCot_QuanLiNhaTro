
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  BedDouble,
  CalendarDays,
  Check,
  Clock,
  DoorOpen,
  Home,
  MapPin,
  Maximize2,
  Pencil,
  Phone,
  Users,
  Wallet,
  Wifi,
  Wrench,
} from "lucide-react";

import {
  initialRooms,
  roomTypeOf,
  statusMeta,
  vnd,
} from "@/lib/rooms";

export default async function RoomDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const room = initialRooms.find((r) => r.id === id);

  if (!room) notFound();

  const type = roomTypeOf(room.type);
  const status = statusMeta[room.status];

  const images = type.gallery?.length
    ? type.gallery
    : type.photo
      ? [type.photo]
      : [];

  const info = [
    {
      label: "Diện tích",
      value: `${type.area} m²`,
      icon: Maximize2,
    },
    {
      label: "Sức chứa",
      value: `${type.maxGuests} người`,
      icon: Users,
    },
    {
      label: "Ban công",
      value: type.balcony ? "Có" : "Không",
      icon: DoorOpen,
    },
    {
      label: "Thiết kế",
      value: type.loft ? "Có gác lửng" : "Một tầng",
      icon: BedDouble,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F7F8F6] px-4 py-6 md:px-8 md:py-9">
      <div className="mx-auto max-w-7xl space-y-6">

        {/* BREADCRUMB */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/phong"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition hover:text-teal-800"
          >
            <ArrowLeft size={17} />
            Quay lại danh sách phòng
          </Link>

          <Link
            href={`/phong/${room.id}/sua`}
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-teal-300 hover:text-teal-800"
          >
            <Pencil size={16} />
            Chỉnh sửa phòng
          </Link>
        </div>

        {/* HEADER */}
        <section className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-teal-700">
              Chi tiết căn hộ
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
              Phòng {room.id}
            </h1>

            <p className="mt-2 flex items-center gap-2 text-sm text-slate-500">
              <MapPin size={16} />
              Tầng {room.floor} · {type.name}
            </p>
          </div>

          <span className={`w-fit rounded-full border px-4 py-2 text-sm font-semibold ${status.chip}`}>
            <span className="mr-2 inline-block h-2 w-2 rounded-full bg-current" />
            {status.label}
          </span>
        </section>

        {/* GALLERY */}
        <section className="grid gap-3 lg:grid-cols-5">
          <div
            className="relative flex min-h-[280px] overflow-hidden rounded-2xl bg-slate-200 lg:col-span-3 lg:min-h-[430px]"
            style={{ backgroundColor: type.tint }}
          >
            {images[0] ? (
              <img
                src={images[0]}
                alt={`${type.name} - ảnh phòng`}
                className="absolute inset-0 h-full w-full object-cover"
              />
            ) : (
              <div className="m-auto text-center text-teal-900/40">
                <Home size={72} className="mx-auto" />
                <p className="mt-3 text-sm font-medium">Chưa có hình ảnh phòng</p>
              </div>
            )}

            <div className="absolute bottom-5 left-5 rounded-xl bg-black/50 px-4 py-3 text-white backdrop-blur-md">
              <p className="text-xs font-medium text-white/70">HẠNG PHÒNG</p>
              <p className="mt-1 text-lg font-bold">{type.name}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-2 lg:grid-cols-1">
            {[images[1], images[2]].map((src, index) => (
              <div
                key={index}
                className="relative min-h-[130px] overflow-hidden rounded-2xl bg-slate-200 lg:min-h-0"
                style={{ backgroundColor: type.tint }}
              >
                {src ? (
                  <img
                    src={src}
                    alt={`${type.name} - góc nhìn ${index + 2}`}
                    className="absolute inset-0 h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-teal-900/30">
                    <Home size={38} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* MAIN CONTENT */}
        <div className="grid gap-6 lg:grid-cols-3">

          {/* LEFT */}
          <div className="space-y-6 lg:col-span-2">

            {/* ROOM DESCRIPTION */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-7">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
                    Giới thiệu
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-slate-900">
                    {type.name}
                  </h2>
                </div>
                <div className="rounded-xl bg-teal-50 p-3 text-teal-800">
                  <Home size={23} />
                </div>
              </div>

              <p className="mt-5 text-sm leading-7 text-slate-600">
                {type.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                {info.map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-xl bg-[#F7F8F6] p-4"
                    >
                      <Icon size={20} className="text-teal-700" />
                      <p className="mt-3 text-xs text-slate-500">
                        {item.label}
                      </p>
                      <p className="mt-1 text-sm font-bold text-slate-800">
                        {item.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* AMENITIES */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-7">
              <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
                Tiện nghi
              </p>

              <h2 className="mt-2 text-xl font-bold text-slate-900">
                Tiện ích trong phòng
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Các trang thiết bị và tiện nghi được cung cấp.
              </p>

              <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
                {type.amenities.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-3 rounded-xl border border-slate-100 p-3"
                  >
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-teal-50 text-teal-700">
                      <Check size={17} />
                    </div>
                    <span className="text-sm font-medium text-slate-700">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* FEATURES */}
            {type.features && type.features.length > 0 && (
              <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-7">
                <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
                  Đặc điểm nổi bật
                </p>

                <h2 className="mt-2 text-xl font-bold text-slate-900">
                  Không gian sống
                </h2>

                <div className="mt-5 space-y-3">
                  {type.features.map((feature) => (
                    <div key={feature} className="flex items-center gap-3">
                      <div className="rounded-full bg-emerald-50 p-1.5 text-emerald-700">
                        <Check size={14} />
                      </div>
                      <p className="text-sm text-slate-600">{feature}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* TENANT */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm md:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-teal-700">
                    Thông tin lưu trú
                  </p>
                  <h2 className="mt-2 text-xl font-bold text-slate-900">
                    Khách thuê hiện tại
                  </h2>
                </div>
                <Users size={23} className="text-slate-300" />
              </div>

              {room.tenant ? (
                <div className="mt-6 rounded-xl bg-[#F7F8F6] p-5">
                  <p className="font-bold text-slate-900">
                    {room.tenant}
                  </p>

                  {room.phone && (
                    <a
                      href={`tel:${room.phone.replace(/\s/g, "")}`}
                      className="mt-3 flex items-center gap-2 text-sm text-teal-800 hover:underline"
                    >
                      <Phone size={16} />
                      {room.phone}
                    </a>
                  )}

                  <div className="mt-5 grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-slate-500">Ngày nhận phòng</p>
                      <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-800">
                        <CalendarDays size={15} />
                        {room.moveIn || "Chưa cập nhật"}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs text-slate-500">Kết thúc hợp đồng</p>
                      <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-slate-800">
                        <Clock size={15} />
                        {room.contractEnd || "Chưa cập nhật"}
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
                  <Users size={30} className="mx-auto text-slate-300" />
                  <p className="mt-3 text-sm font-semibold text-slate-700">
                    Phòng hiện chưa có khách thuê
                  </p>
                  <Link
                    href="/khach-thue/moi"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-teal-800 hover:underline"
                  >
                    Thêm khách thuê <ArrowUpRight size={15} />
                  </Link>
                </div>
              )}
            </section>
          </div>

          {/* RIGHT SIDEBAR */}
          <aside className="space-y-5">

            {/* PRICE */}
            <section className="rounded-2xl bg-teal-900 p-6 text-white shadow-lg">
              <p className="text-sm font-medium text-teal-100">
                Giá thuê hàng tháng
              </p>

              <p className="mt-3 text-3xl font-bold tracking-tight">
                {vnd(room.price)}
              </p>

              <p className="mt-1 text-sm text-teal-200">
                / tháng
              </p>

              <div className="my-6 border-t border-white/15" />

              <div className="flex items-center justify-between text-sm">
                <span className="text-teal-100">Hạng phòng</span>
                <span className="font-semibold">{type.name}</span>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-teal-100">Mã phòng</span>
                <span className="font-semibold">{room.id}</span>
              </div>

              <div className="mt-4 flex items-center justify-between text-sm">
                <span className="text-teal-100">Tình trạng</span>
                <span className="font-semibold">{status.label}</span>
              </div>
            </section>

            {/* DEBT */}
            {room.debt && room.debt > 0 && (
              <section className="rounded-2xl border border-rose-200 bg-rose-50 p-6">
                <div className="flex items-center gap-2 text-rose-700">
                  <Wallet size={19} />
                  <p className="font-bold">Công nợ hiện tại</p>
                </div>

                <p className="mt-4 text-2xl font-bold text-rose-700">
                  {vnd(room.debt)}
                </p>

                <p className="mt-2 text-sm text-rose-600">
                  {room.debtNote || "Chưa thanh toán tiền phòng"}
                </p>
              </section>
            )}

            {/* QUICK INFO */}
            <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-bold text-slate-900">
                Thông tin quản lý
              </h3>

              <div className="mt-5 space-y-4 text-sm">
                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Mã phòng</span>
                  <span className="font-semibold text-slate-800">
                    P.{room.id}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Tầng</span>
                  <span className="font-semibold text-slate-800">
                    Tầng {room.floor}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Hạng phòng</span>
                  <span className="font-semibold text-slate-800">
                    {type.name}
                  </span>
                </div>

                <div className="flex justify-between gap-3">
                  <span className="text-slate-500">Số người tối đa</span>
                  <span className="font-semibold text-slate-800">
                    {type.maxGuests} người
                  </span>
                </div>
              </div>
            </section>

            {room.status === "repair" && (
              <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-100 p-5 text-slate-700">
                <Wrench size={22} />
                <div>
                  <p className="text-sm font-bold">Phòng đang bảo trì</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Chưa sẵn sàng để cho thuê.
                  </p>
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
