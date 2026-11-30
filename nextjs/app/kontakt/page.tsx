import type { Metadata } from "next";
import Link from "next/link";
import SubpageHeader from "../rides/SubpageHeader";
import pageStyles from "../rides/[id]/ride.module.css";
import ContactForm from "./ContactForm";
import styles from "./kontakt.module.css";

export const metadata: Metadata = { title: "Kontakt – Critical Mass Bern" };

export default function KontaktPage() {
  return (
    <div className={pageStyles.page}>
      <SubpageHeader />

      <main className={pageStyles.main}>
        <Link href="/" className={pageStyles.back}>
          ← Startseite
        </Link>
        <h1 className={pageStyles.title}>Kontakt</h1>

        <div className={styles.intro}>
          <p>
            Die Critical Mass hat keine Chef*innen und keine Sprecher*innen. Mit diesem Formular
            erreichst du die Betreiber*innen dieser Fanpage – für die Critical Mass als Ganzes können
            wir aber nicht sprechen.
          </p>
          <p>
            Wenn du dich mit anderen Velofahrer*innen austauschen willst, schau bei{" "}
            <Link href="/#werde-aktiv">Werde Aktiv</Link> vorbei und komm in einen unserer Chats.
          </p>
        </div>

        <ContactForm />
      </main>
    </div>
  );
}
