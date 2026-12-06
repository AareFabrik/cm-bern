"use client";

import { useEffect, useState } from "react";
import { CRITICAL_MAPS_BERN_URL, isInWindow } from "@/lib/liveMap";
import styles from "./LiveMap.module.css";

/**
 * Live Critical Maps map of Bern, shown on ride day from 18:45 to 23:59.
 * Checked in the browser (and every 30 s), so a page left open switches on by itself.
 */
export default function LiveMap({ start, end }: { start: string; end: string }) {
  const [live, setLive] = useState(false);

  useEffect(() => {
    const check = () => setLive(isInWindow({ start, end }));
    check();
    const timer = setInterval(check, 30_000);
    return () => clearInterval(timer);
  }, [start, end]);

  if (!live) return null;

  return (
    <div className={styles.liveMap}>
      <p className={styles.badge}>
        <span className={styles.dot} aria-hidden="true" /> CM fährt jetzt – join the ride!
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
  );
}
