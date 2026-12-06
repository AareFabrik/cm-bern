"use client";

import { useEffect, useRef } from "react";
import RideUploadForm from "./RideUploadForm";
import styles from "./RideUploadDialog.module.css";

type Props = {
  rideId: number;
  open: boolean;
  onClose: () => void;
};

/** Modal holding the visitor upload form. The form stays mounted while closed, so a running batch keeps going. */
export default function RideUploadDialog({ rideId, open, onClose }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={styles.dialog}
      aria-labelledby="upload-title"
      onClose={onClose}
      // A click on the backdrop (the dialog itself, not its content) closes it.
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
    >
      <div className={styles.content}>
        <h2 id="upload-title" className={styles.title}>
          Deine Bilder & Videos
        </h2>
        <RideUploadForm rideId={rideId} />
      </div>
      <button type="button" className={styles.close} onClick={() => dialogRef.current?.close()} aria-label="Schliessen">
        ✕
      </button>
    </dialog>
  );
}
