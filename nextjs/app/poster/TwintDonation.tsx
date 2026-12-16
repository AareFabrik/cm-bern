import Image from "next/image";
import styles from "./poster.module.css";

/** TWINT QR code for voluntary donations. It holds a TWINT payment code, not a link, so it can't be tapped. */
export default function TwintDonation({ className }: { className?: string }) {
  return (
    <section className={`${styles.twint} ${className ?? ""}`} aria-labelledby="twint-title">
      <div>
        <h2 id="twint-title">Spende mit TWINT</h2>
        <p>Das Poster ist gratis. Wenn du magst, hilf uns mit einer freiwilligen Spende. Scanne dazu den Code mit der TWINT-App.</p>
      </div>
      <Image src="/poster/twint-qr.webp" alt="TWINT-QR-Code für eine Spende" width={640} height={617} unoptimized />
    </section>
  );
}
