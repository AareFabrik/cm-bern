"use client";

import { useId, useRef, useState, type FormEvent } from "react";
import { ALLOWED_UPLOAD_TYPES, isMediaType, MAX_CREDIT_LENGTH, MAX_UPLOAD_BYTES, sanitizeCredit, UPLOAD_MESSAGES } from "@/lib/uploads";
import { effectiveType, isHeic, resizeImage, uploadFile } from "./uploadClient";
import styles from "./RideUploadForm.module.css";

type Item = {
  key: string;
  name: string;
  state: "waiting" | "uploading" | "done" | "error";
  progress: number;
  message?: string;
};

const STATE_LABELS: Record<Item["state"], string> = {
  waiting: "Wartet",
  uploading: "Wird hochgeladen…",
  done: "Hochgeladen",
  error: "Fehler",
};

/** HEIC is picked here but converted to JPEG before upload; the server doesn't accept it. */
const ACCEPT = [...ALLOWED_UPLOAD_TYPES, "image/heic", "image/heif", ".heic", ".heif"].join(",");

/** Lets visitors send their own images and videos of a ride for review. */
export default function RideUploadForm({ rideId }: { rideId: number }) {
  const [items, setItems] = useState<Item[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const creditHintId = useId();
  const formRef = useRef<HTMLFormElement>(null);

  const update = (key: string, patch: Partial<Item>) =>
    setItems((list) => list.map((item) => (item.key === key ? { ...item, ...patch } : item)));

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const files = form.getAll("files").filter((f): f is File => f instanceof File && f.size > 0);
    if (files.length === 0) return setError("Bitte wähle mindestens eine Datei aus.");
    if (form.get("consent") !== "on") return setError(UPLOAD_MESSAGES.consent);

    setError(null);
    setBusy(true);
    const honeypot = String(form.get("website") ?? "");
    const credit = sanitizeCredit(String(form.get("credit") ?? ""));
    const batch = Date.now();
    const queue = files.map((file, i) => ({ key: `${batch}-${i}`, file }));
    setItems(queue.map(({ key, file }) => ({ key, name: file.name, state: "waiting", progress: 0 })));

    // One after another, so a slow connection isn't split across several large videos.
    for (const { key, file } of queue) {
      const type = effectiveType(file);
      if (!isMediaType(type) && !isHeic(type)) {
        update(key, { state: "error", message: UPLOAD_MESSAGES.type });
        continue;
      }
      update(key, { state: "uploading" });
      const prepared = type.startsWith("image/") ? await resizeImage(file) : file;
      if (!isMediaType(prepared.type)) {
        update(key, { state: "error", message: isHeic(type) ? UPLOAD_MESSAGES.heicUnsupported : UPLOAD_MESSAGES.type });
        continue;
      }
      if (prepared.size > MAX_UPLOAD_BYTES) {
        update(key, { state: "error", message: UPLOAD_MESSAGES.tooLarge });
        continue;
      }
      const message = await uploadFile(rideId, prepared, honeypot, credit, (progress) => update(key, { progress }));
      update(key, message ? { state: "error", message } : { state: "done", progress: 1 });
    }

    setBusy(false);
    formRef.current?.reset();
  }

  const anyDone = items.some((item) => item.state === "done");

  return (
    <div className={styles.wrapper}>
      <p className={styles.intro}>
        Warst du dabei? Schick uns deine Bilder und Videos. Nach einer kurzen Prüfung erscheinen sie hier in der
        Galerie.
      </p>

      <form ref={formRef} className={styles.form} onSubmit={onSubmit}>
        <label className={styles.field}>
          <span>Bilder und Videos (max. 200 MB pro Datei)</span>
          <input type="file" name="files" accept={ACCEPT} multiple disabled={busy} />
        </label>

        <div className={styles.field}>
          <label className={styles.fieldLabel}>
            <span>Dein Name (optional)</span>
            <input
              type="text"
              name="credit"
              maxLength={MAX_CREDIT_LENGTH}
              autoComplete="name"
              aria-describedby={creditHintId}
              disabled={busy}
            />
          </label>
          <small id={creditHintId} className={styles.hint}>
            Wird bei deinen Bildern und Videos als «Hochgeladen von: Name» angezeigt, sobald sie freigegeben sind.
          </small>
        </div>

        <label className={styles.consent}>
          <input type="checkbox" name="consent" required disabled={busy} />
          <span>
            Ich habe diese Bilder und Videos selbst aufgenommen, und die erkennbaren Personen sind mit der
            Veröffentlichung einverstanden.
          </span>
        </label>

        {/* Spam trap: hidden from people, often filled in by bots. */}
        <div className={styles.trap} aria-hidden>
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <button type="submit" className={styles.submit} disabled={busy}>
          {busy ? "Wird hochgeladen…" : "Hochladen"}
        </button>
      </form>

      {items.length > 0 && (
        <ul className={styles.list} aria-live="polite">
          {items.map((item) => (
            <li key={item.key} className={styles.item} data-state={item.state}>
              <span className={styles.name}>{item.name}</span>
              <progress max={1} value={item.progress} aria-label={`Fortschritt ${item.name}`} />
              <span className={styles.state}>{item.message ?? STATE_LABELS[item.state]}</span>
            </li>
          ))}
        </ul>
      )}

      {anyDone && !busy && (
        <p className={styles.thanks} role="status">
          Danke! Deine Bilder werden nach einer kurzen Prüfung angezeigt.
        </p>
      )}
    </div>
  );
}
