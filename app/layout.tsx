import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const getBaseUrl = () =>
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(getBaseUrl()),
  title: {
    default: "日向坂46サイリウムカラー暗記クイズ",
    template: "%s | 日向坂46サイリウムカラー暗記クイズ",
  },
  description:
    "日向坂46メンバーのサイリウムカラーをクイズ形式で覚えられるWebアプリ。ペンライト操作で色を合わせて学習できます。",
  keywords: [
    "日向坂46",
    "サイリウムカラー",
    "ペンライト",
    "コール",
    "暗記",
    "クイズ",
    "Hinatazaka46",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "日向坂46サイリウムカラー暗記クイズ",
    description:
      "日向坂46メンバーのサイリウムカラーをクイズ形式で覚えられるWebアプリ。ペンライト操作で色を合わせて学習できます。",
    type: "website",
    locale: "ja_JP",
    url: "/",
    siteName: "日向坂46サイリウムカラー暗記クイズ",
  },
  twitter: {
    card: "summary",
    title: "日向坂46サイリウムカラー暗記クイズ",
    description:
      "日向坂46メンバーのサイリウムカラーをクイズ形式で覚えられるWebアプリ。ペンライト操作で色を合わせて学習できます。",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
