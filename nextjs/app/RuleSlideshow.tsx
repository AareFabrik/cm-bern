"use client";

import { useRef, useState, type ComponentType, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import {
  AppScene,
  CorkScene,
  EmergencyScene,
  GreenScene,
  HelpScene,
  OncomingScene,
  PeaceScene,
  RedScene,
} from "./RuleScenes";
import { ArrowIcon } from "./ArrowIcon";
import styles from "./RuleSlideshow.module.css";

type Rule = { title: string; text: ReactNode; Scene: ComponentType };

const RULES: Rule[] = [
  {
    title: "Vorne fahren",
    text: (
      <>
        Wer vorne fährt, gibt die Richtung vor und darf nur bei <mark className={styles.green}>Grün</mark> losfahren.
      </>
    ),
    Scene: GreenScene,
  },
  {
    title: "Zusammenbleiben",
    text: (
      <>
        Der folgende Verband bleibt zusammen und darf auch bei <mark className={styles.red}>Rot</mark> passieren.
      </>
    ),
    Scene: RedScene,
  },
  {
    title: "Corken",
    text: (
      <>
        <mark>Zur Sicherheit aller</mark>, Corker*innen verhindern das Einfahren von Autos in den Verband.
      </>
    ),
    Scene: CorkScene,
  },
  {
    title: "Eigene Spur",
    text: (
      <>
        Fahrt nicht auf der <mark>Gegenfahrbahn</mark> und corkt nicht den Gegenverkehr.
      </>
    ),
    Scene: OncomingScene,
  },
  {
    title: "Abwechseln",
    text: (
      <>
        Wenn du jemanden alleine corken siehst, biete deine <mark>Hilfe</mark> an und wechselt euch ab.
      </>
    ),
    Scene: HelpScene,
  },
  {
    title: "Stoppt nur im Notfall",
    text: (
      <>
        Macht Platz für <mark>Einsatzfahrzeuge</mark> mit Blaulicht und informiert die anderen Mitfahrenden.
      </>
    ),
    Scene: EmergencyScene,
  },
  {
    title: "Critical Maps App",
    text: (
      <>
        Aktiviert die{" "}
        <a href="https://www.criticalmaps.net/" target="_blank" rel="noopener noreferrer">
          <mark>Critical Maps App</mark>
        </a>
        , damit sich andere während der Fahrt anschliessen können.
      </>
    ),
    Scene: AppScene,
  },
  {
    title: "Viel Spass!",
    text: (
      <>
        Wir alle wollen eine <mark>friedliche</mark> CM. Bedankt euch bei den Wartenden für ihre Geduld.
      </>
    ),
    Scene: PeaceScene,
  },
];

const SWIPE_THRESHOLD_PX = 50;

export default function RuleSlideshow() {
  const [current, setCurrent] = useState(0);
  const swipeStart = useRef<number | null>(null);
  const count = RULES.length;
  const goTo = (index: number) => setCurrent((index + count) % count);

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowLeft") goTo(current - 1);
    else if (event.key === "ArrowRight") goTo(current + 1);
    else return;
    event.preventDefault();
  };

  const handlePointerDown = (event: PointerEvent) => {
    swipeStart.current = event.clientX;
  };
  const handlePointerUp = (event: PointerEvent) => {
    if (swipeStart.current === null) return;
    const delta = event.clientX - swipeStart.current;
    swipeStart.current = null;
    if (delta > SWIPE_THRESHOLD_PX) goTo(current - 1);
    else if (delta < -SWIPE_THRESHOLD_PX) goTo(current + 1);
  };

  return (
    <div
      className={styles.slideshow}
      role="region"
      aria-roledescription="Karussell"
      aria-label="Regeln für die Critical Mass"
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        className={styles.viewport}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => (swipeStart.current = null)}
      >
        <div className={styles.track} style={{ transform: `translateX(-${current * 100}%)` }}>
          {RULES.map(({ title, text, Scene }, index) => (
            <article
              key={title}
              className={styles.slide}
              role="group"
              aria-roledescription="Folie"
              aria-label={`${index + 1} von ${count}: ${title}`}
              aria-hidden={index !== current}
              inert={index !== current}
            >
              <div className={styles.illustration}>
                <Scene />
              </div>
              <div className={styles.copy}>
                <p className={styles.counter}>
                  Regel {index + 1} / {count}
                </p>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.text}>{text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <button type="button" className={styles.navButton} onClick={() => goTo(current - 1)} aria-label="Vorherige Regel">
          <ArrowIcon direction="left" />
        </button>
        <div className={styles.dots}>
          {RULES.map(({ title }, index) => (
            <button
              key={title}
              type="button"
              className={styles.dot}
              aria-label={`Regel ${index + 1}: ${title}`}
              aria-current={index === current}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
        <button type="button" className={styles.navButton} onClick={() => goTo(current + 1)} aria-label="Nächste Regel">
          <ArrowIcon direction="right" />
        </button>
      </div>
    </div>
  );
}
