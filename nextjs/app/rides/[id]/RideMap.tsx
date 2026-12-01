"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import styles from "./ride.module.css";

/** The ride's route on an OpenStreetMap map. Points are [longitude, latitude]. */
export default function RideMap({ route }: { route: [number, number][][] }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;

    // Leaflet needs `window`, so load it only in the browser.
    import("leaflet").then((L) => {
      if (cancelled || !container.current) return;
      map = L.map(container.current, { scrollWheelZoom: false });
      // Standard OSM tiles, darkened with a CSS filter (see .darkTiles in ride.module.css).
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        className: styles.darkTiles,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      }).addTo(map);

      const lines = route.map((line) => line.map(([lng, lat]) => L.latLng(lat, lng)));
      const path = L.polyline(lines, { color: "#c2410c", weight: 5, opacity: 0.9 }).addTo(map);
      const start = lines[0]?.[0];
      const end = lines.at(-1)?.at(-1);
      if (start) L.circleMarker(start, { radius: 7, color: "#4d7c0f", fillOpacity: 1 }).bindTooltip("Start").addTo(map);
      if (end) L.circleMarker(end, { radius: 7, color: "#f5f5f4", fillOpacity: 1 }).bindTooltip("Ziel").addTo(map);
      map.fitBounds(path.getBounds(), { padding: [24, 24] });
    });

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [route]);

  return <div ref={container} className={styles.map} role="img" aria-label="Karte mit der Route des Rides" />;
}
