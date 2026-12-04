import type { ComponentType } from "react";
import HandIcon from "../HandIcon";
import type { HandIconName } from "../handIcons";
import styles from "./aktiv.module.css";

export type Guide = {
  id: string;
  icon: HandIconName;
  color: string;
  title: string;
  teaser: string;
  Content: ComponentType;
};

/** Longer guides as expandable panels; each panel's id works as a deep link. */
export default function Guides({ guides }: { guides: Guide[] }) {
  return (
    <div className={styles.guides}>
      {guides.map(({ id, icon, color, title, teaser, Content }) => (
        <details key={id} id={id} className={styles.guide}>
          <summary className={styles.guideSummary}>
            <HandIcon name={icon} className={styles.cardIcon} style={{ color }} />
            <span className={styles.guideText}>
              <span className={styles.guideTitle}>{title}</span>
              <span className={styles.guideTeaser}>{teaser}</span>
            </span>
            <span className={styles.guideToggle} aria-hidden>
              +
            </span>
          </summary>
          <div className={styles.guideBody}>
            <Content />
          </div>
        </details>
      ))}
    </div>
  );
}
