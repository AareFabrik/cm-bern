"use client";

import { useRef, useState, type ComponentType, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { CorkScene } from "./RuleScenes";
import faqStyles from "./FaqSlideshow.module.css";
import { ArrowIcon } from "./ArrowIcon";
import styles from "./RuleSlideshow.module.css";

type Faq = { question: string; answer: ReactNode; Scene?: ComponentType };

const FAQS: Faq[] = [
  {
    question: "Kann ich bei der Critical Mass einfach mitfahren?",
    answer: (
      <p>
        <mark>Klar!</mark> Alles was du brauchst, ist ein Velo. (Zur Not tut es auch ein PubliBike.)
      </p>
    ),
  },
  {
    question: "Wer organisiert die Critical Mass?",
    answer: (
      <p>
        Die Critical Mass ist nicht organisiert und kennt keine Verantwortlichen. <mark>Alle gemeinsam</mark> bilden
        die Critical Mass.
      </p>
    ),
  },
  {
    question: "Aber irgendjemand muss doch im Hintergrund die Fäden ziehen?…",
    answer: (
      <p>
        <mark>Nein, wirklich nicht.</mark> Der Treffpunkt und die Uhrzeit sind bekannt, alles andere ergibt sich
        spontan. Es kann auch niemand für die CM sprechen – denn es gibt keine offiziellen Ziele, keine Struktur. Diese
        Website ist z.B. einfach eine Fanseite, die ein paar Leute erstellt haben. So etwas wie eine «offizielle»
        Website kann es gar nicht geben.
      </p>
    ),
  },
  {
    question: "Aber wer bestimmt dann die Route?",
    answer: (
      <p>
        Ganz einfach: <mark>Wer zuvorderst fährt.</mark>
      </p>
    ),
  },
  {
    question: "Ist das legal?",
    answer: (
      <p>
        Die Critical Mass ist{" "}
        <a
          href="https://twitter.com/StadtpolizeiZH/status/1178548916171747329"
          target="_blank"
          rel="noopener noreferrer"
        >
          keine Demonstration
        </a>
        , sondern ein spontanes, grosses Verkehrsaufkommen von Velos. Die{" "}
        <a
          href="https://www.admin.ch/opc/de/classified-compilation/19620246/index.html#a43"
          target="_blank"
          rel="noopener noreferrer"
        >
          Verkehrsregelnverordnung
        </a>{" "}
        erlaubt das Nebeneinanderfahren von Velos im geschlossenen Verband von mehr als zehn Fahrrädern, sofern der
        übrige Verkehr nicht behindert wird. Denk dran: <mark>Wir blockieren den Verkehr nicht, wir sind der Verkehr!</mark>
      </p>
    ),
  },
  {
    question: "Muss ich mich an die Verkehrsregeln halten?",
    answer: (
      <>
        <p>
          Die Critical Mass verhält sich wie ein <mark>langes, zusammenhängendes Fahrzeug</mark>. Dieses Fahrzeug hält
          sich an die Verkehrsregeln. Das bedeutet:
        </p>
        <ul>
          <li>Nicht auf der Gegenfahrbahn oder auf dem Trottoir fahren!</li>
          <li>
            Wenn die Ampel zuvorderst auf <mark className={styles.red}>Rot</mark> steht, wird angehalten. Schaltet sie
            während der Durchfahrt um, fährt die ganze Masse durch.
          </li>
        </ul>
      </>
    ),
  },
  {
    question: "Wie lang ist die Fahrt?",
    answer: (
      <p>
        In den letzten Monaten war die Critical Mass jeweils etwa <mark>zwei Stunden</mark> unterwegs und hat knapp{" "}
        <mark>20 Kilometer</mark> zurückgelegt. Das Tempo ist eher gemächlich, so dass alle mitfahren können.
        Selbstverständlich kannst du auch erst später dazustossen oder früher gehen.
      </p>
    ),
  },
  {
    question: "Was bedeutet «Corken» und wie funktioniert es?",
    answer: (
      <p>
        Beim Corken wird eine Kreuzung so abgesperrt, dass keine motorisierten Fahrzeuge in die Critical Mass gelangen
        können. Es geht nicht darum, andere Verkehrsteilnehmer*innen zu provozieren, sondern die{" "}
        <mark>Sicherheit der Velofahrenden</mark> zu gewährleisten.
      </p>
    ),
    Scene: CorkScene,
  },
];

const SWIPE_THRESHOLD_PX = 50;

export default function FaqSlideshow() {
  const [current, setCurrent] = useState(0);
  const swipeStart = useRef<number | null>(null);
  const count = FAQS.length;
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
      aria-label="Häufige Fragen zur Critical Mass"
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
          {FAQS.map(({ question, answer, Scene }, index) => (
            <article
              key={question}
              className={`${styles.slide} ${Scene ? "" : faqStyles.textOnly}`}
              role="group"
              aria-roledescription="Folie"
              aria-label={`${index + 1} von ${count}: ${question}`}
              aria-hidden={index !== current}
              inert={index !== current}
            >
              {Scene && (
                <div className={styles.illustration}>
                  <Scene />
                </div>
              )}
              <div className={styles.copy}>
                <p className={styles.counter}>
                  Frage {index + 1} / {count}
                </p>
                <h4 className={styles.title}>{question}</h4>
                <div className={`${styles.text} ${faqStyles.answer}`}>{answer}</div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.controls}>
        <button type="button" className={styles.navButton} onClick={() => goTo(current - 1)} aria-label="Vorherige Frage">
          <ArrowIcon direction="left" />
        </button>
        <div className={styles.dots}>
          {FAQS.map(({ question }, index) => (
            <button
              key={question}
              type="button"
              className={styles.dot}
              aria-label={`Frage ${index + 1}: ${question}`}
              aria-current={index === current}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
        <button type="button" className={styles.navButton} onClick={() => goTo(current + 1)} aria-label="Nächste Frage">
          <ArrowIcon direction="right" />
        </button>
      </div>
    </div>
  );
}
