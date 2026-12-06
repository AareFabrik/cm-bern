"use client";

import { type ReactNode, useEffect, useState } from "react";
import { CRITICAL_MAPS_BERN_URL, isInWindow } from "@/lib/liveMap";
import styles from "./LiveMap.module.css";

/**
 * Live Critical Maps map of Bern, shown on ride day from 18:45 to 23:59 in place of `children`
 * (the next-ride date, meeting point and flyer). Checked in the browser (and every 30 s), so a page
 * left open switches over by itself.
 */
export default function LiveMap({
  start,
  end,
  titleClassName,
  children,
}: {
  start: string;
  end: string;
  /** Same look as the next-ride date heading it replaces. */
  titleClassName?: string;
  children: ReactNode;
}) {
  const [live, setLive] = useState(false);

  useEffect(() => {
    const check = () => setLive(isInWindow({ start, end }));
    check();
    const timer = setInterval(check, 30_000);
    return () => clearInterval(timer);
  }, [start, end]);

  if (!live) return children;

  return (
    <>
      {/* Takes over the id of the date heading it replaces, which labels the hero section. */}
      <h1 id="next-ride" className={titleClassName}>
        CM Bern rollt!
      </h1>
      <div className={styles.liveMap}>
        <p className={styles.badge}>
          <span className={styles.dot} aria-hidden="true" /> Join the ride!
        </p>
        {/* The frame is shifted up inside a clipping box to hide Critical Maps' own header bar. */}
        <div className={styles.frame}>
          <iframe
            src={CRITICAL_MAPS_BERN_URL}
            title="Live-Karte von Critical Maps: wo die Critical Mass Bern gerade fährt"
            loading="lazy"
            referrerPolicy="no-referrer"
            allow="fullscreen"
          />
        </div>
        <a className={styles.button} href={CRITICAL_MAPS_BERN_URL} target="_blank" rel="noopener noreferrer">
          Live-Karte öffnen
        </a>
      </div>
    </>
  );
}
