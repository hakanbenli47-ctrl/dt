import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dönüş Tan",
  description: "Premium kuaför deneyimi",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className="h-full antialiased">
      <body>{children}</body>
    </html>
  );
}