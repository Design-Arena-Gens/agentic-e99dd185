import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "حلو ومالح | من كل طعم لقمة",
  description:
    "استكشف مطعم حلو ومالح - موهيتو، عصائر، برجر، شاورما، وأكثر. انتعاش الصيف في كوب واحد."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
