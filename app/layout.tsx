import type { Metadata } from "next";
import { Geist, Cairo, Noto_Sans_Arabic, Almarai } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const notoSansArabic = Noto_Sans_Arabic({
  subsets: ["arabic"],
  // weight: ["400", "500", "700"],
  variable: "--font-notoSansArabic",
});
const cairo = Cairo({
  subsets: ["arabic"],
  // weight: ["400", "500", "700"],
  variable: "--font-cairo",
});
const almarai = Almarai({
  subsets: ["arabic"],
  weight: ["300" , "400" , "700" , "800" ],
  variable: "--font-almarai",
});


export const metadata: Metadata = {
  title: "حصن المسلم",
  description: "موقع حصن المسلم لتسهيل الوصول إلى الأذكار والأدعية الإسلامية بطريقة سهلة ومريحة.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cairo.variable} ${almarai.variable} antialiased`}>
        <main className="container m-auto flex items-center justify-center mb-10">
        {children}
        </main>
        </body>
    </html>
  );
}
