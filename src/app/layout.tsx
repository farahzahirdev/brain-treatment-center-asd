import type { Metadata, Viewport } from "next";
import { Red_Hat_Display, Red_Hat_Text } from "next/font/google";
import "./globals.css";

const display = Red_Hat_Display({ subsets: ["latin"], variable: "--font-display" });
const text = Red_Hat_Text({ subsets: ["latin"], variable: "--font-text" });

export const metadata: Metadata = {
  title: "Brain Treatment Center",
  icons: { icon: "/images/favicon.png", apple: "/images/favicon.png" },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
