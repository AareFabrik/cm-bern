import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { BIKE_COLORS } from "./palette";

// Link preview image for every page without its own (WhatsApp, Instagram, Signal, search results…).

export const alt = "Critical Mass Bern – jeden letzten Freitag im Monat, 18:45 beim Helvetiaplatz";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/logo.svg"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 80px",
          background: "#ffffff",
          color: "#111111",
          position: "relative",
        }}
      >
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 24, display: "flex" }}>
          {BIKE_COLORS.map((color) => (
            <div key={color} style={{ flex: 1, background: color }} />
          ))}
        </div>
        <img src={`data:image/svg+xml;base64,${logo}`} width={400} height={400} alt="" />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2 }}>
            Critical Mass Bern
          </div>
          <div style={{ fontSize: 34, marginTop: 28, lineHeight: 1.25 }}>
            Jeden letzten Freitag im Monat
          </div>
          <div style={{ fontSize: 34, lineHeight: 1.25, color: "#555555" }}>18:45 · Helvetiaplatz</div>
        </div>
      </div>
    ),
    size,
  );
}
