"use client";

import "leaflet/dist/leaflet.css";
import { useEffect, useRef } from "react";
import { BIKE_ICONS } from "../../bikeIcons";
import styles from "./ride.module.css";

const ROUTE_RED = "#e4002b"; // same red as the logo hover (--accent)
const INK = "#121212";
const bike = BIKE_ICONS.find((icon) => icon.id === "mdi:bicycle")!;
const bikeSvg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${bike.viewBox}" width="18" height="18" aria-hidden="true">${bike.body}</svg>`;

/** The ride's route on Esri's light grey canvas map. Points are [longitude, latitude]. */
export default function RideMap({ route }: { route: [number, number][][] }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let map: import("leaflet").Map | undefined;
    let cancelled = false;

    // Leaflet needs `window`, so load it only in the browser.
    import("leaflet").then((L) => {
      if (cancelled || !container.current) return;
      map = L.map(container.current, { scrollWheelZoom: false });
      // Esri's light grey canvas has tiles up to zoom 16; Leaflet scales them up beyond that.
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}",
        {
          maxNativeZoom: 16,
          maxZoom: 19,
          attribution: 'Tiles &copy; <a href="https://www.esri.com/">Esri</a> &mdash; Esri, HERE, Garmin, &copy; OpenStreetMap contributors',
        },
      ).addTo(map);

      const lines = route.map((line) => line.map(([lng, lat]) => L.latLng(lat, lng)));
      const path = L.polyline(lines, { color: ROUTE_RED, weight: 5, opacity: 0.95 }).addTo(map);
      const start = lines[0]?.[0];
      const end = lines.at(-1)?.at(-1);
      if (start) {
        L.circleMarker(start, { radius: 7, color: "#fff", weight: 2, fillColor: INK, fillOpacity: 1 })
          .bindTooltip("Start")
          .addTo(map);
      }
      if (end) {
        const icon = L.divIcon({ html: bikeSvg, className: styles.finishMarker, iconSize: [28, 28] });
        L.marker(end, { icon, keyboard: false }).bindTooltip("Ziel").addTo(map);
      }
      map.fitBounds(path.getBounds(), { padding: [24, 24] });
    });

    return () => {
      cancelled = true;
      map?.remove();
    };
  }, [route]);

  return <div ref={container} className={styles.map} role="img" aria-label="Karte mit der Route des Rides" />;
}
