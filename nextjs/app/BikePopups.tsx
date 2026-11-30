"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { BIKE_ICONS } from "./bikeIcons";
import styles from "./BikePopups.module.css";

const COLORS = ["#1f2937", "#b45309", "#0369a1", "#4d7c0f", "#be185d", "#6d28d9", "#0f766e", "#c2410c"];

const SPAWN_INTERVAL_MS = 1100;
const MAX_BIKES = 150;
const BIKES_PER_CLICK = 5;
const MAX_TILT_DEG = 10;

type Bike = {
  id: number;
  x: number;
  y: number;
  icon: number;
  color: string;
  size: number;
  life: number;
  // Riding speed in px per second.
  speed: number;
};

const pick = <T,>(items: T[]) => items[Math.floor(Math.random() * items.length)];
const between = (min: number, max: number) => min + Math.random() * (max - min);

let nextId = 0;

function randomBike(): Bike {
  return {
    id: nextId++,
    x: between(3, 93),
    y: between(5, 90),
    icon: Math.floor(Math.random() * BIKE_ICONS.length),
    color: pick(COLORS),
    size: between(30, 54),
    life: between(2.6, 4.2),
    speed: between(12, 25),
  };
}

export default function BikePopups() {
  const [bikes, setBikes] = useState<Bike[]>([]);
  const spawn = useCallback((count: number) => {
    setBikes((current) => {
      const room = Math.max(0, MAX_BIKES - current.length);
      const added = Array.from({ length: Math.min(count, room) }, randomBike);
      return [...current, ...added];
    });
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => spawn(1), SPAWN_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [spawn]);

  // Bikes point and ride towards the cursor height: top = uphill, bottom = downhill.
  // Driven by one animation loop that writes styles directly, so the mouse
  // and the riding never re-render React.
  const layerRef = useRef<HTMLDivElement>(null);
  const elements = useRef(new Map<number, HTMLButtonElement>());
  const offsets = useRef(new Map<number, { x: number; y: number }>());

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetTilt = 0;
    let tilt = 0;
    let last = performance.now();
    let frame = requestAnimationFrame(function step(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;

      // Ease towards the cursor tilt so direction changes feel smooth.
      tilt += (targetTilt - tilt) * Math.min(1, dt * 4);
      layerRef.current?.style.setProperty("--cursor-tilt", `${tilt.toFixed(2)}deg`);

      const rad = (tilt * Math.PI) / 180;
      for (const [id, el] of elements.current) {
        if (el.matches(":hover")) continue; // hovering a bike stops it, easier to click
        const speed = Number(el.dataset.speed);
        const offset = offsets.current.get(id) ?? { x: 0, y: 0 };
        offset.x += Math.cos(rad) * speed * dt;
        offset.y += Math.sin(rad) * speed * dt;
        offsets.current.set(id, offset);
        el.style.translate = `${offset.x.toFixed(1)}px ${offset.y.toFixed(1)}px`;
      }
      // Forget positions of bikes that are gone.
      for (const id of offsets.current.keys()) {
        if (!elements.current.has(id)) offsets.current.delete(id);
      }
      frame = requestAnimationFrame(step);
    });

    const handlePointerMove = (event: PointerEvent) => {
      const height = event.clientY / window.innerHeight;
      targetTilt = (height - 0.5) * 2 * MAX_TILT_DEG;
    };
    window.addEventListener("pointermove", handlePointerMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", handlePointerMove);
    };
  }, []);

  const remove = (id: number) => setBikes((current) => current.filter((bike) => bike.id !== id));

  const handleClick = (id: number) => {
    remove(id);
    spawn(BIKES_PER_CLICK);
  };

  return (
    <div ref={layerRef} className={styles.layer}>
      {bikes.map((bike) => {
        const icon = BIKE_ICONS[bike.icon];
        const style = {
          left: `${bike.x}%`,
          top: `${bike.y}%`,
          width: `${bike.size}px`,
          height: `${bike.size}px`,
          color: bike.color,
          "--life": `${bike.life}s`,
        } as CSSProperties;

        return (
          <button
            key={bike.id}
            type="button"
            className={styles.bike}
            style={style}
            data-speed={bike.speed}
            ref={(el) => {
              if (el) elements.current.set(bike.id, el);
              else elements.current.delete(bike.id);
            }}
            aria-label="Velo – klick für fünf weitere"
            onClick={() => handleClick(bike.id)}
            onAnimationEnd={() => remove(bike.id)}
          >
            <svg
              className={styles.icon}
              viewBox={icon.viewBox}
              aria-hidden="true"
              // Static markup from our generated icon file, not user input.
              dangerouslySetInnerHTML={{ __html: icon.body }}
            />
          </button>
        );
      })}
    </div>
  );
}
