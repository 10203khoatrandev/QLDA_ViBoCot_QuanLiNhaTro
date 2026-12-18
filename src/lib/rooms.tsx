import Link from "next/link";

/* Dữ liệu dùng chung cho các trang. Thay bằng API/DB của bạn khi sẵn sàng. */

export type RoomStatus = "occupied" | "vacant" | "overdue" | "repair";

export type RoomTypeId =
  | "studio"
  | "studio-balcony"
  | "duplex"
  | "duplex-balcony"
  | "superior"
  | "deluxe";

export interface Room {
  id: string;
  floor: number;
  type: RoomTypeId;
  status: RoomStatus;
  price: number;
  tenant?: string;
  phone?: string;
  moveIn?: string;
  contractEnd?: string;
  debt?: number;
  debtNote?: string;
}

export interface RoomType {
  id: RoomTypeId;
  name: string;
  price: number;
  maxGuests: number;
  area: number;
  balcony: boolean;
  loft: boolean;
  summary: string;
  description: string;
  amenities: string[];
  photo?: string;
  tint: string;
  gallery?: string[];
  features?: string[];
}

/* Nội dung mô tả và tiện nghi dưới đây là dữ liệu mẫu, hãy chỉnh theo phòng thật của bạn. */
export const roomTypes: RoomType[] = [
  {
    id: "studio",
    name: "Studio",
    price: 2_300_000,
    maxGuests: 2,
    area: 20,
    balcony: false,
    loft: false,
    summary: "Gọn gàng, đủ tiện nghi cho 1 đến 2 người.",
    description:
      "Căn phòng một không gian liền mạch, bố trí gọn để tận dụng từng góc. Phù hợp với người đi làm hoặc sinh viên cần chỗ ở sạch sẽ, yên tĩnh và chi phí hợp lý.",
    amenities: ["Máy lạnh", "Nước nóng", "Wi-Fi", "Tủ quần áo", "Bếp nhỏ", "Bàn làm việc"],
    tint: "#E3EEEC",
    photo: "https://i.pinimg.com/1200x/fc/2d/1b/fc2d1b848eb71dd956a9b6a4ff2a7902.jpg",
    gallery: [
      "https://i.pinimg.com/736x/54/6d/83/546d8327944e042e733c8b53e3505317.jpg",
      "https://i.pinimg.com/736x/17/79/f6/1779f6ee6a398db52cc76ce5f063e7df.jpg",
      "https://i.pinimg.com/736x/8b/97/96/8b9796c0752ce0518f9a9e47f7417a59.jpg",
    ],
    features: [
      "Thiết kế không gian mở",
      "Khu vực bếp riêng",
      "Ánh sáng tự nhiên",
      "Tối ưu không gian sinh hoạt",
    ],
  },
  {
    id: "studio-balcony",
    name: "Studio có ban công",
    price: 2_500_000,
    maxGuests: 2,
    area: 24,
    balcony: true,
    loft: false,
    summary: "Có ban công riêng để phơi đồ và đón gió.",
    description:
      "Giống Studio nhưng rộng hơn và có cửa kính mở ra ban công riêng. Ánh sáng tự nhiên tốt, tiện phơi đồ và có góc nhỏ để thư giãn buổi chiều.",
    amenities: ["Máy lạnh", "Nước nóng", "Wi-Fi", "Ban công riêng", "Tủ quần áo", "Bếp nhỏ"],
    tint: "#E2ECF5",
    photo: "https://i.pinimg.com/736x/55/d1/7b/55d17b92779694df5def930737ff1943.jpg",
    gallery: [
      "https://i.pinimg.com/736x/c5/a8/22/c5a822a18c6bca2d7be0052b1a0ce483.jpg",
      "https://i.pinimg.com/736x/a5/b9/e0/a5b9e0af3ecf662ea71696c11a5eb15e.jpg",
      "https://i.pinimg.com/736x/1a/41/85/1a4185ab2828d7e87110b0392631efee.jpg",
    ],
    features: [
      "Thiết kế không gian mở",
      "Khu vực bếp riêng",
      "Ánh sáng tự nhiên",
      "Tối ưu không gian sinh hoạt",
    ],
  },
  {
    id: "duplex",
    name: "Duplex không có ban công",
    price: 2_600_000,
    maxGuests: 4,
    area: 28,
    balcony: false,
    loft: true,
    summary: "Có gác lửng, thoải mái cho nhóm bạn hoặc gia đình nhỏ.",
    description:
      "Thiết kế hai tầng với gác lửng làm khu ngủ riêng, tầng dưới dùng để sinh hoạt và tiếp khách. Chia không gian rõ ràng nên thoải mái hơn khi ở từ 3 đến 4 người.",
    amenities: ["Máy lạnh", "Nước nóng", "Wi-Fi", "Gác lửng", "Sofa", "Tủ quần áo", "Bếp nhỏ"],
    tint: "#E9ECF5",
    photo: "/phong/studio.jpg",
    gallery: [
      "/phong/studio.jpg",
      "/phong/studio-2.jpg",
      "/phong/studio-3.jpg",
    ],
    features: [
      "Thiết kế không gian mở",
      "Khu vực bếp riêng",
      "Ánh sáng tự nhiên",
      "Tối ưu không gian sinh hoạt",
    ],
  },
  {
    id: "duplex-balcony",
    name: "Duplex có ban công",
    price: 2_800_000,
    maxGuests: 4,
    area: 32,
    balcony: true,
    loft: true,
    summary: "Gác lửng cộng ban công, thoáng và nhiều ánh sáng.",
    description:
      "Có đủ gác lửng và ban công riêng. Tầng dưới thoáng nhờ cửa kính lớn, tầng gác yên tĩnh để nghỉ ngơi. Lựa chọn cân bằng giữa không gian và giá thuê.",
    amenities: ["Máy lạnh", "Nước nóng", "Wi-Fi", "Gác lửng", "Ban công riêng", "Sofa", "Bếp nhỏ"],
    tint: "#E3F0E8",
    photo: "/phong/studio.jpg",
    gallery: [
      "/phong/studio.jpg",
      "/phong/studio-2.jpg",
      "/phong/studio-3.jpg",
    ],
    features: [
      "Thiết kế không gian mở",
      "Khu vực bếp riêng",
      "Ánh sáng tự nhiên",
      "Tối ưu không gian sinh hoạt",
    ],
  },
  {
    id: "superior",
    name: "Superior Room",
    price: 2_900_000,
    maxGuests: 5,
    area: 36,
    balcony: false,
    loft: false,
    summary: "Rộng rãi, có khu tiếp khách, ở được tới 5 người.",
    description:
      "Phòng rộng một tầng, tách riêng khu ngủ và khu tiếp khách. Có tivi và bàn làm việc, thích hợp cho gia đình nhỏ muốn ở lâu dài.",
    amenities: ["Máy lạnh", "Nước nóng", "Wi-Fi", "Tivi", "Bàn làm việc", "Tủ quần áo lớn", "Bếp nhỏ"],
    tint: "#EAE8F3",
    photo: "/phong/studio.jpg",
    gallery: [
      "/phong/studio.jpg",
      "/phong/studio-2.jpg",
      "/phong/studio-3.jpg",
    ],
    features: [
      "Thiết kế không gian mở",
      "Khu vực bếp riêng",
      "Ánh sáng tự nhiên",
      "Tối ưu không gian sinh hoạt",
    ],
  },
  {
    id: "deluxe",
    name: "Deluxe Room",
    price: 3_000_000,
    maxGuests: 5,
    area: 40,
    balcony: false,
    loft: false,
    summary: "Hạng cao nhất: rộng, thoáng, nội thất đầy đủ.",
    description:
      "Phòng lớn nhất nhà, trần cao, nhiều ánh sáng và nội thất đầy đủ. Có sofa và tivi, phù hợp với khách cần sự thoải mái và riêng tư khi ở lâu.",
    amenities: ["Máy lạnh", "Nước nóng", "Wi-Fi", "Tivi", "Sofa", "Tủ quần áo lớn", "Bếp nhỏ", "Bàn làm việc"],
    tint: "#E0EFEC",
    photo: "/phong/studio.jpg",
    gallery: [
      "/phong/studio.jpg",
      "/phong/studio-2.jpg",
      "/phong/studio-3.jpg",
    ],
    features: [
      "Thiết kế không gian mở",
      "Khu vực bếp riêng",
      "Ánh sáng tự nhiên",
      "Tối ưu không gian sinh hoạt",
    ],
  },
];

export const roomTypeOf = (id: RoomTypeId) => roomTypes.find((t) => t.id === id)!;

export const initialRooms: Room[] = [
  { id: "101", floor: 1, type: "studio-balcony", status: "occupied", price: 2_500_000, tenant: "Nguyễn Văn An", phone: "0903 112 233", moveIn: "03/2025", contractEnd: "03/2027" },
  { id: "102", floor: 1, type: "studio-balcony", status: "overdue", price: 2_500_000, tenant: "Trần Thị Bích", phone: "0912 445 566", moveIn: "08/2025", contractEnd: "08/2027", debt: 2_850_000, debtNote: "Trễ 5 ngày" },
  { id: "103", floor: 1, type: "studio", status: "vacant", price: 2_300_000 },
  { id: "104", floor: 1, type: "studio", status: "occupied", price: 2_300_000, tenant: "Lê Minh Cường", phone: "0987 654 321", moveIn: "11/2025", contractEnd: "01/2027" },
  { id: "201", floor: 2, type: "duplex-balcony", status: "occupied", price: 2_800_000, tenant: "Phạm Thu Dung", phone: "0938 777 888", moveIn: "01/2026", contractEnd: "01/2028" },
  { id: "202", floor: 2, type: "duplex-balcony", status: "repair", price: 2_800_000 },
  { id: "203", floor: 2, type: "duplex-balcony", status: "occupied", price: 2_800_000, tenant: "Hoàng Gia Huy", phone: "0976 321 654", moveIn: "01/2026", contractEnd: "01/2027" },
  { id: "204", floor: 2, type: "duplex", status: "overdue", price: 2_600_000, tenant: "Võ Ngọc Lan", phone: "0909 888 000", moveIn: "05/2026", contractEnd: "05/2027", debt: 3_120_000, debtNote: "Trễ 2 ngày" },
  { id: "301", floor: 3, type: "deluxe", status: "vacant", price: 3_000_000 },
  { id: "302", floor: 3, type: "deluxe", status: "occupied", price: 3_000_000, tenant: "Đặng Quốc Khánh", phone: "0917 090 909", moveIn: "06/2026", contractEnd: "06/2027" },
  { id: "303", floor: 3, type: "deluxe", status: "occupied", price: 3_000_000, tenant: "Bùi Thanh Mai", phone: "0966 123 987", moveIn: "09/2026", contractEnd: "09/2027" },
  { id: "304", floor: 3, type: "superior", status: "vacant", price: 2_900_000 },
];

export const statusMeta: Record<RoomStatus, { label: string; tile: string; chip: string; dot: string }> = {
  occupied: { label: "Đang thuê", tile: "border-teal-200 bg-white", chip: "bg-teal-100 text-teal-900", dot: "bg-teal-600" },
  vacant: { label: "Còn trống", tile: "border-dashed border-sky-400 bg-sky-50", chip: "bg-sky-100 text-sky-900", dot: "bg-sky-600" },
  overdue: { label: "Chưa đóng tiền", tile: "border-rose-300 bg-rose-50", chip: "bg-rose-100 text-rose-900", dot: "bg-rose-600" },
  repair: { label: "Đang sửa", tile: "border-slate-300 bg-slate-100", chip: "bg-slate-200 text-slate-800", dot: "bg-slate-500" },
};

export const vnd = (n: number) => new Intl.NumberFormat("vi-VN").format(n) + "đ";

export default function RoomPage() {
  return (
    <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-5 md:px-8 md:pb-10 md:pt-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">Quản lý nhà trọ</p>
          <h1 className="mt-1 text-3xl font-bold text-slate-900">Phòng</h1>
          <p className="mt-1 text-slate-600">{initialRooms.length} phòng · 3 tầng</p>
        </div>
        <Link href="/khach-thue/moi" className="inline-flex min-h-12 items-center rounded-xl bg-teal-700 px-5 font-semibold text-white hover:bg-teal-800">
          Thêm khách thuê
        </Link>
      </header>

      <section className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-label="Danh sách phòng">
        {initialRooms.map((room) => (
          <Link key={room.id} href={`/phong/${room.id}`} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-teal-300 hover:shadow-md">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xl font-bold text-slate-900">Phòng {room.id}</p>
                <p className="mt-1 text-sm text-slate-500">Tầng {room.floor} · {roomTypeOf(room.type).name}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusMeta[room.status].chip}`}>
                {statusMeta[room.status].label}
              </span>
            </div>
            <p className="mt-5 text-lg font-semibold tabular-nums text-teal-800">{vnd(room.price)} / tháng</p>
            <p className="mt-1 text-sm text-slate-600">{room.tenant ?? "Chưa có khách thuê"}</p>
          </Link>
        ))}
      </section>
    </main>
  );
}