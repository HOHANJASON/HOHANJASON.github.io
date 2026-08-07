import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://hohanjason.github.io"),
  title: "豬鱻生｜台中大肚台式便當線上訂購",
  description:
    "豬鱻生台式便當、飯食與品牌禮盒線上點餐：肉燥飯、爌肉飯、排骨飯、黃金泡菜與辣椒醬。",
  openGraph: {
    title: "豬鱻生｜一口滷香，就是家的方向",
    description: "台中大肚台式飯食、便當與品牌小菜線上選購。",
    type: "website",
    locale: "zh_TW",
    images: [{ url: "/og.png", width: 1734, height: 908, alt: "豬鱻生品牌餐點" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "豬鱻生｜一口滷香，就是家的方向",
    description: "台中大肚台式飯食、便當與品牌小菜線上選購。",
    images: ["/og.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
