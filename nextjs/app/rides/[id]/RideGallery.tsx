"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { RideMedia } from "@/lib/rides";
import { useSwipe } from "./useSwipe";
import styles from "./RideGallery.module.css";

type Props = {
  rideId: number;
  media: RideMedia[];
  /** Describes the ride in alt texts, e.g. "Critical Mass Juli 2026". */
  label: string;
  /** When given, the gallery offers an upload slide and a "+" tile that call it. */
  onUpload?: () => void;
};

function mediaUrl(rideId: number, file: RideMedia, width?: number) {
  const url = `/rides/${rideId}/media/${encodeURIComponent(file.id)}`;
  return file.kind === "image" && width ? `${url}?w=${width}` : url;
}

function altText(file: RideMedia, index: number, label: string) {
  const kind = file.kind === "video" ? "Video" : "Bild";
  if (file.submitted) return `Eingesendetes ${kind} ${index + 1} der ${label}`;
  if (file.title) return file.title;
  if (index === 0 && file.kind === "image") return `Flyer der ${label}`;
  return `${kind} ${index + 1} der ${label}`;
}

/** The images and videos of a ride: a large view, thumbnails to switch, and a fullscreen view. */
export default function RideGallery({ rideId, media, label, onUpload }: Props) {
  const [index, setIndex] = useState(0);
  // Lightbox content is only mounted while open, so a video there stops when it closes.
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  // The stage has one extra slide after the last media item when uploads are possible.
  const slideCount = media.length + (onUpload ? 1 : 0);
  const onUploadSlide = index === media.length;
  const current = media[Math.min(index, media.length - 1)];
  const multiple = media.length > 1;

  const step = useCallback(
    (delta: number) => setIndex((i) => (i + delta + slideCount) % slideCount),
    [slideCount],
  );
  // The lightbox only cycles through real media.
  const stepLightbox = useCallback(
    (delta: number) => setIndex((i) => (Math.min(i, media.length - 1) + delta + media.length) % media.length),
    [media.length],
  );
  const swipe = useSwipe(step);

  const openLightbox = () => {
    dialogRef.current?.showModal();
    setLightboxOpen(true);
  };
  const closeLightbox = () => dialogRef.current?.close();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || !multiple) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowLeft") stepLightbox(-1);
      if (event.key === "ArrowRight") stepLightbox(1);
    };
    dialog.addEventListener("keydown", onKey);
    return () => dialog.removeEventListener("keydown", onKey);
  }, [multiple, stepLightbox]);

  return (
    <div className={styles.gallery}>
      <div className={styles.stage} {...swipe}>
        {onUploadSlide ? (
          <div className={styles.uploadSlide}>
            <p>Warst du dabei? Zeig uns deine Bilder.</p>
            <button type="button" className={styles.uploadSlideButton} onClick={onUpload}>
              Eigene Bilder & Videos hochladen
            </button>
          </div>
        ) : current.kind === "video" ? (
          <video
            key={current.id}
            className={styles.media}
            src={mediaUrl(rideId, current)}
            controls
            playsInline
            preload="metadata"
            aria-label={altText(current, index, label)}
          />
        ) : (
          <button type="button" className={styles.stageButton} onClick={openLightbox} aria-label="Gross anzeigen">
            {/* Resized by the media route, so next/image optimization isn't needed. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              key={current.id}
              className={styles.media}
              src={mediaUrl(rideId, current, 960)}
              alt={altText(current, index, label)}
              fetchPriority={index === 0 ? "high" : undefined}
            />
          </button>
        )}
        {!onUploadSlide && current.submitted && <span className={styles.badge}>Eingesendet</span>}
        {slideCount > 1 && (
          <>
            <button type="button" className={`${styles.arrow} ${styles.prev}`} onClick={() => step(-1)} aria-label="Vorheriges">
              ‹
            </button>
            <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={() => step(1)} aria-label="Nächstes">
              ›
            </button>
            {!onUploadSlide && (
              <span className={styles.counter}>
                {index + 1} / {media.length}
              </span>
            )}
          </>
        )}
      </div>

      {!onUploadSlide && current.submitted && current.credit && <p className={styles.credit}>Hochgeladen von: {current.credit}</p>}

      {(multiple || onUpload) && (
        <ul className={styles.thumbs} aria-label="Bilder und Videos">
          {media.map((file, i) => (
            <li key={file.id}>
              <button
                type="button"
                className={styles.thumb}
                aria-current={i === index}
                aria-label={altText(file, i, label)}
                onClick={() => setIndex(i)}
              >
                {file.kind === "video" ? (
                  <>
                    {/* The first frame serves as preview. */}
                    <video className={styles.thumbMedia} src={`${mediaUrl(rideId, file)}#t=0.1`} preload="metadata" muted playsInline />
                    <span className={styles.playBadge} aria-hidden="true">
                      ▶
                    </span>
                  </>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img className={styles.thumbMedia} src={mediaUrl(rideId, file, 320)} alt="" loading="lazy" />
                )}
                {file.submitted && file.credit && (
                  <span className={`${styles.badge} ${styles.thumbBadge}`} aria-hidden="true">
                    by: {file.credit}
                  </span>
                )}
              </button>
            </li>
          ))}
          {onUpload && (
            <li>
              <button
                type="button"
                className={`${styles.thumb} ${styles.addThumb}`}
                aria-current={onUploadSlide}
                aria-label="Eigene Bilder oder Videos hochladen"
                onClick={onUpload}
              >
                +
              </button>
            </li>
          )}
        </ul>
      )}

      <dialog
        ref={dialogRef}
        className={styles.lightbox}
        aria-label={altText(current, Math.min(index, media.length - 1), label)}
        onClose={() => setLightboxOpen(false)}
        // A click on the backdrop (the dialog itself, not its content) closes it.
        onClick={(event) => event.target === event.currentTarget && closeLightbox()}
      >
        <div className={styles.lightboxContent} onClick={(event) => event.target === event.currentTarget && closeLightbox()}>
          {!lightboxOpen ? null : current.kind === "video" ? (
            <video key={current.id} className={styles.lightboxMedia} src={mediaUrl(rideId, current)} controls playsInline />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={current.id} className={styles.lightboxMedia} src={mediaUrl(rideId, current, 1920)} alt={altText(current, index, label)} />
          )}
          {lightboxOpen && current.submitted && current.credit && (
            <p className={`${styles.credit} ${styles.lightboxCredit}`}>Hochgeladen von: {current.credit}</p>
          )}
        </div>
        <button type="button" className={styles.close} onClick={closeLightbox} aria-label="Schliessen">
          ✕
        </button>
        {multiple && (
          <>
            <button type="button" className={`${styles.arrow} ${styles.prev}`} onClick={() => stepLightbox(-1)} aria-label="Vorheriges">
              ‹
            </button>
            <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={() => stepLightbox(1)} aria-label="Nächstes">
              ›
            </button>
            <span className={styles.counter}>
              {index + 1} / {media.length}
            </span>
          </>
        )}
      </dialog>
    </div>
  );
}
