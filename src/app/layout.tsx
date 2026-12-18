import type { Metadata } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import AppShell from "./UI/UX/AppShell";

const font = Be_Vietnam_Pro({
  subsets: ["vietnamese", "latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Nhà trọ | Quản lý nhà trọ mini",
  description: "Hệ thống quản lý nhà trọ mini",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi">
      <body className={`${font.className} min-h-screen antialiased`}>
        <AppShell>
          {children}
        </AppShell>
      </body>
    </html>
  );
}
