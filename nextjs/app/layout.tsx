import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Critical Mass Bern Fanpage",
  description:
    "Critical Mass is a mass bike ride and celebration-protest on the last Friday of each month.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body>{children}</body>
    </html>
  );
}
