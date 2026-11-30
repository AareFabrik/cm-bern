"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./rides.module.css";

type Props = {
  rideId: number;
  hasFlyer: boolean;
  alt: string;
  /** Requested image width in px; the flyer route picks the nearest size. */
  width: number;
  sizes: string;
  priority?: boolean;
};

/** A ride's flyer, or a placeholder when there is none or it can't be loaded. */
export default function FlyerImage({ rideId, hasFlyer, alt, width, sizes, priority }: Props) {
  const [failed, setFailed] = useState(false);

  if (!hasFlyer || failed) {
    return (
      <div className={styles.flyerPlaceholder} aria-hidden="true">
        <svg viewBox="0 0 24 24" className={styles.placeholderIcon}>
          <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="5.5" cy="15.5" r="3.5" />
            <circle cx="18.5" cy="15.5" r="3.5" />
            <path d="M5.5 15.5 9 8h6l3.5 7.5M9 8 12 15.5h-6.5M15 8l-1.5-3H16" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <Image
      src={`/rides/${rideId}/flyer?w=${width}`}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      // The flyer route already resizes the image in Directus.
      unoptimized
      className={styles.flyerImage}
      onError={() => setFailed(true)}
    />
  );
}
