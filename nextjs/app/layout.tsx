import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import SiteFooter from "./SiteFooter";

// Geometric grotesque with a few quirky details; bold weights pair with the sticker logo.
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Critical Mass Bern Fanpage",
  description:
    "Critical Mass ist eine grosse gemeinsame Velofahrt – Fest und Protest zugleich – jeden letzten Freitag im Monat.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={spaceGrotesk.variable}>
      <body>
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
