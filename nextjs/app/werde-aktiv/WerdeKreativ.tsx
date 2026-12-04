import styles from "./aktiv.module.css";

const ideas: { title: string; text: string }[] = [
  { title: "Verkleide dich", text: "Kostüme, Perücken, Glitzer – oder alle in derselben Farbe." },
  { title: "Bring Licht mit", text: "Lichterketten in den Speichen machen dein Velo zum Leuchtkörper." },
  { title: "Ungewöhnliche Räder", text: "Tandem, Hochrad, Liegevelo, Cargobike oder Rollschuhe – alles, was rollt." },
  { title: "Seifenblasen & Konfetti", text: "Ein Seifenblasengerät am Gepäckträger sorgt garantiert für Lächeln." },
];

export default function WerdeKreativ() {
  return (
    <>
      <p className={styles.lead}>
        Deinen Ideen sind keine Grenzen gesetzt. Lass dich von lustigen und verrückten Ideen
        inspirieren – und überrasch uns am nächsten letzten Freitag.
      </p>

      <ul className={styles.ideas}>
        {ideas.map(({ title, text }) => (
          <li key={title} className={styles.idea}>
            <strong>{title}</strong>
            <span>{text}</span>
          </li>
        ))}
      </ul>

      <section className={styles.section}>
        <h4>Teile deine Idee</h4>
        <p>
          Du suchst Mitstreiter*innen für eine verrückte Aktion? Erzähl im Chat davon – sicher
          findest du Leute, die mitmachen.
        </p>
        <div className={styles.actions}>
          <a
            className={styles.button}
            href="https://t.me/CM_DiesUndDas"
            target="_blank"
            rel="noopener noreferrer"
          >
            Chat «CM Dies+Das»
          </a>
        </div>
      </section>
    </>
  );
}
