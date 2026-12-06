import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";
import { OPEN_GRAPH_DEFAULTS, SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/site";
import SiteFooter from "./SiteFooter";

// Geometric grotesque with a few quirky details; bold weights pair with the sticker logo.
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  metadataBase: SITE_URL,
  title: {
    default: `${SITE_NAME} – jeden letzten Freitag im Monat mit dem Velo durch Bern`,
    template: `%s – ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  category: "Velo",
  alternates: { canonical: "/" },
  openGraph: {
    ...OPEN_GRAPH_DEFAULTS,
    url: "/",
    title: SITE_NAME,
    description: SITE_DESCRIPTION,
  },
  // Without title/description here, X falls back to each page's Open Graph tags.
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large" },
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
