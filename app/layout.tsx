import type { Metadata, Viewport } from "next";
import { Karla, Nanum_Pen_Script, Rosarivo } from "next/font/google";
import { birthday } from "@/config/birthday";
import "./globals.css";

const serif = Rosarivo({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-rosarivo" });
const hand = Nanum_Pen_Script({ weight: "400", subsets: ["latin"], variable: "--font-nanum" });
const sans = Karla({ subsets: ["latin"], variable: "--font-karla" });

export const metadata: Metadata = {
  title: `Happy Birthday, ${birthday.herName}`,
  description: birthday.cover.subtitle,
  // A private gift: keep it out of search engines.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#e9d9c3", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${hand.variable} ${sans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
