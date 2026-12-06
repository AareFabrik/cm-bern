import type { Metadata } from "next";
import { OPEN_GRAPH_DEFAULTS } from "@/lib/site";
import Link from "next/link";
import { BIKE_COLORS } from "../palette";
import SiteChrome from "../SiteChrome";
import pageStyles from "../rides/[id]/ride.module.css";
import Flyern from "./Flyern";
import Guides, { type Guide } from "./Guides";
import VernetzeDich from "./VernetzeDich";
import WagenBauen from "./WagenBauen";
import WerdeKreativ from "./WerdeKreativ";
import styles from "./aktiv.module.css";

export const metadata: Metadata = {
  title: "Werde Aktiv",
  description:
    "Flyern, Wagen bauen und verrückte Ideen: So gestaltest du die Critical Mass Bern mit.",
  alternates: { canonical: "/werde-aktiv" },
  openGraph: { ...OPEN_GRAPH_DEFAULTS, url: "/werde-aktiv" },
};

const guides: Guide[] = [
  {
    id: "vernetze-dich",
    icon: "chat",
    color: BIKE_COLORS[2],
    title: "Vernetze dich",
    teaser: "Telegram-Chats und Instagram rund um die Critical Mass.",
    Content: VernetzeDich,
  },
  {
    id: "flyern",
    icon: "megaphone",
    color: BIKE_COLORS[4],
    title: "Flyern & Tackern",
    teaser: "Flyer drucken, Streifen an Velos tackern oder einen eigenen gestalten.",
    Content: Flyern,
  },
  {
    id: "wagen-bauen",
    icon: "tools",
    color: BIKE_COLORS[5],
    title: "Wagen bauen",
    teaser: "Regeln, Gewicht und Strom für deinen geschmückten Veloanhänger.",
    Content: WagenBauen,
  },
  {
    id: "werde-kreativ",
    icon: "bulb",
    color: BIKE_COLORS[6],
    title: "Werde kreativ",
    teaser: "Deinen Ideen sind keine Grenzen gesetzt – lass dich inspirieren.",
    Content: WerdeKreativ,
  },
];

export default function WerdeAktivPage() {
  return (
    <div className={pageStyles.page}>
      <SiteChrome />

      <main className={`${pageStyles.main} ${styles.root}`}>
        <Link href="/#werde-aktiv" className={pageStyles.back}>
          ← Startseite
        </Link>
        <h1 className={pageStyles.title}>Werde Aktiv</h1>
        <p className={styles.lead}>
          Du warst schon an einer CM und hast Lust auf mehr? Hier findest du Ideen, wie du die
          Critical Mass Bern mitgestalten kannst – Flyer, Wagen und alles, was dir sonst noch
          einfällt.
        </p>

        <Guides guides={guides} />
      </main>
    </div>
  );
}
