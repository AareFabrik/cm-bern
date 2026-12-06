import styles from "./aktiv.module.css";

const channels: { title: string; href: string; text: string }[] = [
  {
    title: "Chat «CM Bern»",
    href: "https://t.me/+22KY1kJclE04Zjg0",
    text: "Telegram-Chat der Critical Mass Bern. Hier erfährst du auch Ort und Zeit der offenen Treffen.",
  },
  {
    title: "Chat «Stay Critical»",
    href: "https://t.me/staycritical",
    text: "Grösster Telegram-Chat zur Critical Mass. Hier werden laufend die wichtigsten Infos über die CM gepostet.",
  },
  {
    title: "Chat «CM Dies+Das»",
    href: "https://t.me/CM_DiesUndDas",
    text: "Diskussionschat. Hier kann über die CM und andere Dinge geplaudert werden.",
  },
  {
    title: "Chat «Critical Mass CH»",
    href: "https://t.me/criticalmassCH",
    text: "Schweizweiter Chat zur Critical Mass – für den Austausch mit anderen Städten.",
  },
  {
    title: "Instagram",
    href: "https://www.instagram.com/criticalmassbern/",
    text: "Bilder und Neuigkeiten der Critical Mass Bern.",
  },
];

export default function VernetzeDich() {
  return (
    <>
      <p className={styles.lead}>
        Tausche dich mit anderen Velofahrer*innen aus, finde Leute für Aktionen oder frag
        einfach, was am Freitag läuft.
      </p>

      <ul className={styles.ideas}>
        {channels.map(({ title, href, text }) => (
          <li key={href} className={styles.idea}>
            <strong>
              <a href={href} target="_blank" rel="noopener noreferrer">
                {title}
              </a>
            </strong>
            <span>{text}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
