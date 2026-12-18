
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

type IconName =
  | "home"
  | "rooms"
  | "users"
  | "invoice"
  | "bolt"
  | "settings";

const nav = [
  { href: "/", label: "Tổng quan", icon: "home" as IconName },
  { href: "/phong", label: "Phòng", icon: "rooms" as IconName },
  { href: "/khach-thue", label: "Khách thuê", icon: "users" as IconName },
  { href: "/hoa-don", label: "Hóa đơn", icon: "invoice" as IconName, badge: 3 },
  { href: "/dien-nuoc", label: "Điện nước", icon: "bolt" as IconName },
  { href: "/cai-dat", label: "Cài đặt", icon: "settings" as IconName },
];

const icons: Record<IconName, ReactNode> = {
  home: (
    <path d="M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6" />
  ),
  rooms: (
    <path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z" />
  ),
  users: (
    <path d="M16 20v-1a4 4 0 00-4-4H7a4 4 0 00-4 4v1M9.5 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM21 20v-1a4 4 0 00-3-3.87M16 4.13a3.5 3.5 0 010 6.74" />
  ),
  invoice: (
    <path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" />
  ),
  bolt: (
    <path d="M13 2L4 14h7l-1 8 9-12h-7z" />
  ),
  settings: (
    <>
      <path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1" />
      <circle cx="15" cy="6" r="2" />
      <circle cx="9" cy="12" r="2" />
      <circle cx="17" cy="18" r="2" />
    </>
  ),
};

function Icon({ name }: { name: IconName }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 shrink-0"
      aria-hidden="true"
    >
      {icons[name]}
    </svg>
  );
}

export default function AppShell({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-[#EDF2F0] md:grid md:grid-cols-[256px_minmax(0,1fr)]">

      {/* SIDEBAR */}
      <aside className="z-30 border-b border-slate-200 bg-white md:sticky md:top-0 md:h-screen md:border-b-0 md:border-r">

        {/* LOGO */}
        <div className="px-5 py-6 md:py-7">
          <div className="flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-xl bg-teal-800 text-white">
              <Icon name="home" />
            </div>

            <div>
              <p className="text-xl font-bold tracking-tight text-slate-900">
                Nhà trọ Vi Bơ Cốt
              </p>
              <p className="text-xs text-slate-500">
                Quản lý tiện ích
              </p>
            </div>
          </div>
        </div>

        {/* NAVIGATION */}
        <nav
          aria-label="Điều hướng chính"
          className="flex gap-1 overflow-x-auto px-3 pb-3 md:flex-col md:overflow-visible"
        >
          <p className="hidden px-3 pb-2 pt-2 text-[11px] font-bold uppercase tracking-widest text-slate-400 md:block">
            MENU CHÍNH
          </p>

          {nav.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(item.href + "/");

            const disabled =
              !["/", "/phong"].includes(item.href);

            const content = (
              <>
                <Icon name={item.icon} />

                <span className="flex-1 whitespace-nowrap">
                  {item.label}
                </span>

                {item.badge && (
                  <span className="grid h-5 min-w-5 place-items-center rounded-full bg-rose-600 px-1 text-xs font-semibold text-white">
                    {item.badge}
                  </span>
                )}
              </>
            );

            const className = `flex min-h-11 shrink-0 items-center gap-3 rounded-xl px-3 text-sm font-semibold transition ${
              active
                ? "bg-teal-50 text-teal-900"
                : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
            }`;

            if (disabled) {
              return (
                <div
                  key={item.href}
                  aria-disabled="true"
                  title="Chức năng đang phát triển"
                  className={`${className} cursor-not-allowed opacity-60`}
                >
                  {content}
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={className}
              >
                {content}
              </Link>
            );
          })}
        </nav>

        {/* SIDEBAR FOOTER */}
        <div className="hidden px-5 md:absolute md:bottom-6 md:block md:w-full">
          <div className="rounded-xl bg-[#F5F8F6] p-4">
            <p className="text-sm font-semibold text-slate-800">
              Hệ thống quản lý
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Mini Rental Management
            </p>
            <p className="mt-3 text-[11px] text-teal-700">
              Version 1.0.0
            </p>
          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <div className="min-w-0">
        {children}
      </div>
    </div>
  );
}
