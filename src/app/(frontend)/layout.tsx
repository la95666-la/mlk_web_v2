import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.millink.cn"),
  title: "米林客 Millink · 酒店全场景一站式供应链平台",
  description:
    "深圳米林客智能科技有限公司——从智能客控到全品类供应链，一家就够。携手长虹、TCL、同程、美团、惠达、晚安、心之约等战略伙伴，为全国18000+酒店、70万+客房提供智能化与一站式供应链解决方案。",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/images/favicon_32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/images/favicon_192x192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/images/apple-touch-icon_180x180.png", sizes: "180x180" }],
  },
  openGraph: {
    title: "米林客 Millink · 酒店全场景一站式供应链平台",
    description:
      "从智能客控到全品类供应链，一家就够。深耕智慧酒店十年，服务全国 18,000+ 酒店、70 万+ 客房。",
    images: [
      {
        url: "/images/og_image.png",
        width: 1600,
        height: 800,
        alt: "米林客 Millink",
      },
    ],
  },
};

export default function FrontendLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
