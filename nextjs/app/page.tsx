"use client";

import Image from "next/image";
import { useEffect, useState, type CSSProperties } from "react";
import styles from "./page.module.css";

const menuItems = [
  "Critical Mass",
  "Bern Rides",
  "Über critical Mass",
  "Werde Aktiv",
];

const bikeField = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  left: (index * 10 + (index % 5) * 7) % 100,
  top: 18 + (index % 6) * 11,
  scale: 0.38 + (index % 5) * 0.12,
  opacity: 0.18 + (index % 5) * 0.12,
  delay: (index % 9) * 0.75,
  variant: index % 6,
}));

export default function Home() {
  const [pointer, setPointer] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const handlePointerMove = (event: PointerEvent) => {
      const x = (event.clientX / window.innerWidth) * 100;
      const y = (event.clientY / window.innerHeight) * 100;
      setPointer({ x, y });
    };

    window.addEventListener("pointermove", handlePointerMove);
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  const flowAngle = (pointer.x - 50) * 0.8 + (pointer.y - 50) * 0.15;

  const sceneStyle = {
    "--flow-angle": `${flowAngle}deg`,
  } as CSSProperties;

  return (
    <div className={styles.page}>
      <div className={styles.bikeScene} aria-hidden="true" style={sceneStyle}>
        {bikeField.map((bike) => {
          const bikeStyle = {
            left: `${bike.left}%`,
            top: `${bike.top}%`,
            opacity: bike.opacity,
            animationDelay: `${bike.delay}s`,
            ["--bike-scale" as string]: bike.scale,
            ["--bike-rotation" as string]: "0deg",
          } as CSSProperties;

          const bikeVariant = (() => {
            switch (bike.variant) {
              case 0:
                return (
                  <svg
                    className={styles.bikeIcon}
                    viewBox="0 0 64 40"
                    aria-hidden="true"
                  >
                    <circle
                      cx="16"
                      cy="28"
                      r="9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                    />
                    <circle
                      cx="48"
                      cy="28"
                      r="9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                    />
                    <path
                      d="M16 28 L28 12 L40 28 M28 12 L22 18 M40 28 L48 28 L36 18 M20 18 L28 28"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M28 12 L32 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M31 7 L40 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                    <path
                      d="M38 7 L44 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  </svg>
                );
              case 1:
                return (
                  <svg
                    className={styles.bikeIcon}
                    viewBox="0 0 64 40"
                    aria-hidden="true"
                  >
                    <circle
                      cx="16"
                      cy="28"
                      r="9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    />
                    <circle
                      cx="48"
                      cy="28"
                      r="9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M16 28 L22 18 L32 18 L40 28 M22 18 L32 28 L48 28 M32 18 L48 18 L42 10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M30 10 L36 10 L40 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M38 7 L44 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                );
              case 2:
                return (
                  <svg
                    className={styles.bikeIcon}
                    viewBox="0 0 64 40"
                    aria-hidden="true"
                  >
                    <circle
                      cx="16"
                      cy="28"
                      r="8.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    />
                    <circle
                      cx="48"
                      cy="28"
                      r="8.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M16 28 L24 18 L35 18 L48 28 M24 18 L18 12 M35 18 L48 18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M32 18 L29 10 M29 10 L39 10"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M38 10 L44 15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                );
              case 3:
                return (
                  <svg
                    className={styles.bikeIcon}
                    viewBox="0 0 64 40"
                    aria-hidden="true"
                  >
                    <circle
                      cx="16"
                      cy="28"
                      r="8.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <circle
                      cx="48"
                      cy="28"
                      r="8.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    />
                    <path
                      d="M20 28 L30 12 L40 28 M30 12 L18 16 M40 28 L48 28 L44 18 M18 16 L28 28"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M30 12 L34 6 M34 6 L43 6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M33 6 L38 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </svg>
                );
              case 4:
                return (
                  <svg
                    className={styles.bikeIcon}
                    viewBox="0 0 64 40"
                    aria-hidden="true"
                  >
                    <circle
                      cx="16"
                      cy="28"
                      r="9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    />
                    <circle
                      cx="48"
                      cy="28"
                      r="9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M16 28 L28 20 L40 28 L48 28 M28 20 L24 12 M32 12 L40 28 L36 18"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M24 12 L30 12 L38 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M38 7 L44 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                );
              default:
                return (
                  <svg
                    className={styles.bikeIcon}
                    viewBox="0 0 64 40"
                    aria-hidden="true"
                  >
                    <circle
                      cx="16"
                      cy="28"
                      r="8.8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                    />
                    <circle
                      cx="48"
                      cy="28"
                      r="8.8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                    />
                    <path
                      d="M18 28 L28 12 L38 12 L48 28 M28 12 L22 18 M38 12 L40 28"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M30 12 L34 7 L42 7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M42 7 L45 12"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.3"
                      strokeLinecap="round"
                    />
                  </svg>
                );
            }
          })();

          return (
            <div key={bike.id} className={styles.tinyBike} style={bikeStyle}>
              {bikeVariant}
            </div>
          );
        })}
      </div>

      <main className={styles.main}>
        <div className={styles.hero}>
          <p className={styles.description}>
            Critical Mass is a mass bike ride and celebration-protest on the
            last Friday of each month, taking place in cities across the world.
            Bring your bike or other wheels and roll along! All are invited and
            no one&apos;s in charge!
          </p>
        </div>
      </main>

      <div className={styles.logoContainer}>
        <Image
          src="/logo.png"
          alt="Critical Mass logo"
          className={styles.logo}
          width={220}
          height={220}
          priority
        />
      </div>

      <aside className={styles.sidebar}>
        <nav className={styles.nav} aria-label="Main navigation">
          {menuItems.map((item) => (
            <a key={item} href="#" className={styles.navItem}>
              {item}
            </a>
          ))}
        </nav>
      </aside>
    </div>
  );
}
