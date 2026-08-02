import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "豬鱻生｜台中大肚台式便當線上訂購",
  description:
    "豬鱻生台式便當、飯食與品牌禮盒線上點餐：肉燥飯、爌肉飯、排骨飯、黃金泡菜與辣椒醬。",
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
