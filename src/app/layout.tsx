import type { Metadata, Viewport } from "next";
import "./globals.css";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: profile.seo.title,
  description: profile.seo.description,
  applicationName: "苑文韬个人成长系统",
  authors: [{ name: profile.name }],
  creator: profile.name,
  metadataBase: new URL(profile.siteUrl),
  openGraph: {
    title: profile.seo.title,
    description: profile.seo.description,
    type: "website",
    images: [
      {
        url: profile.heroImage,
        width: 1870,
        height: 841,
        alt: "一张安静的书桌，包含技术学习、笔记、健身和全球规划元素。"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: profile.seo.title,
    description: profile.seo.description,
    images: [profile.heroImage]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#f7f5f0"
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
