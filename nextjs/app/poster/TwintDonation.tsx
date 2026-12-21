import Image from "next/image";
import styles from "./poster.module.css";

const DONATION_URL = "https://terminal.raisenow.io/vgwmq?lng=de";

/**
 * Voluntary donation: a RaiseNow payment link, plus the TWINT QR code for scanning with the app.
 * The QR code holds a TWINT payment code, not a link, so it can't be tapped.
 */
export default function TwintDonation({ className }: { className?: string }) {
  return (
    <section className={`${styles.twint} ${className ?? ""}`} aria-labelledby="twint-title">
      <div>
        <h2 id="twint-title">Spende</h2>
        <p>Das Poster ist gratis. Wenn du magst, hilf uns mit einer freiwilligen Spende.</p>
      </div>
      <a className={styles.donateButton} href={DONATION_URL} target="_blank" rel="noopener noreferrer">
        Jetzt spenden
      </a>
      <p>Oder scanne den Code mit der TWINT-App:</p>
      <Image src="/poster/twint-qr.webp" alt="TWINT-QR-Code für eine Spende" width={640} height={617} unoptimized />
    </section>
  );
}
