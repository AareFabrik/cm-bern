"use client";

import { useState, type ReactNode } from "react";
import type { RideMedia as RideMediaFile } from "@/lib/rides";
import RideGallery from "./RideGallery";
import RideUploadDialog from "./RideUploadDialog";
import layout from "./ride.module.css";
import styles from "./RideMedia.module.css";

type Props = {
  rideId: number;
  media: RideMediaFile[];
  label: string;
  canUpload: boolean;
  /** Placeholder shown when the ride has no media yet (rendered on the server). */
  flyer: ReactNode;
};

/** The ride's gallery (or flyer placeholder) together with the upload pop-up that opens from it. */
export default function RideMedia({ rideId, media, label, canUpload, flyer }: Props) {
  const [uploadOpen, setUploadOpen] = useState(false);
  const openUpload = () => setUploadOpen(true);

  return (
    <>
      {media.length > 0 ? (
        <div className={layout.gallery}>
          <RideGallery rideId={rideId} media={media} label={label} onUpload={canUpload ? openUpload : undefined} />
        </div>
      ) : (
        <div className={styles.flyerColumn}>
          <div className={layout.flyer}>{flyer}</div>
          {canUpload && (
            <button type="button" className={styles.uploadButton} onClick={openUpload}>
              + Bilder & Videos hochladen
            </button>
          )}
        </div>
      )}
      {canUpload && <RideUploadDialog rideId={rideId} open={uploadOpen} onClose={() => setUploadOpen(false)} />}
    </>
  );
}
