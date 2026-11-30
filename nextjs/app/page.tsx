import Image from "next/image";
import BikePopups from "./BikePopups";
import styles from "./page.module.css";

const menuItems = [
  "Critical Mass",
  "Bern Rides",
  "Über critical Mass",
  "Werde Aktiv",
];

export default function Home() {
  return (
    <div className={styles.page}>
      <BikePopups />

      <main className={styles.main}>
        <div className={styles.hero}>
          <p className={styles.description}>
            Critical Mass is a mass bike ride and celebration-protest on the
            last Friday of each month, taking place in cities across the world.
            Bring your bike or other wheels and roll along! All are invited and
            no one&apos;s in charge!
          </p>
        </div>
      </main>

      <div className={styles.logoContainer}>
        <Image
          src="/logo.png"
          alt="Critical Mass logo"
          className={styles.logo}
          width={220}
          height={220}
          priority
        />
      </div>

      <aside className={styles.sidebar}>
        <nav className={styles.nav} aria-label="Main navigation">
          {menuItems.map((item) => (
            <a key={item} href="#" className={styles.navItem}>
              {item}
            </a>
          ))}
        </nav>
      </aside>
    </div>
  );
}
