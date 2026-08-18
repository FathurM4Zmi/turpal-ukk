import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: 'TixSpace - Tiket Konser dan Admin Event',
  description: 'Landing page tiket konser dengan dashboard admin untuk event, kategori tiket, artis, pesanan, pembayaran, dan kuota.',
}

export default function RootLayout({
  children,
}: {
  children: ReactNode
}) {
  return (
    <html lang="id">
      <body className="bg-[#f4f7f6] text-[#171717]">
        {children}
      </body>
    </html>
  )
}
