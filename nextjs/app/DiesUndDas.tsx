import { BIKE_COLORS } from "./palette";
import AndereStaedte from "./werde-aktiv/AndereStaedte";
import CriticalMaps from "./werde-aktiv/CriticalMaps";
import Guides, { type Guide } from "./werde-aktiv/Guides";
import KidicalMass from "./werde-aktiv/KidicalMass";
import styles from "./werde-aktiv/aktiv.module.css";

const guides: Guide[] = [
  {
    id: "kidical-mass",
    icon: "child",
    color: BIKE_COLORS[4],
    title: "Kidical Mass",
    teaser: "Die Critical Mass für Kinder.",
    Content: KidicalMass,
  },
  {
    id: "andere-staedte",
    icon: "map",
    color: BIKE_COLORS[6],
    title: "Andere Städte",
    teaser: "Treffpunkte und Zeiten der Critical Mass in der ganzen Schweiz.",
    Content: AndereStaedte,
  },
  {
    id: "critical-maps",
    icon: "map",
    color: BIKE_COLORS[5],
    title: "Critical Maps",
    teaser: "Sieh live auf der Karte, wo die Mass gerade fährt.",
    Content: CriticalMaps,
  },
];

/** Last frontpage section: odds and ends that fit nowhere else. */
export default function DiesUndDas({
  className,
  titleClassName,
}: {
  className?: string;
  titleClassName?: string;
}) {
  return (
    <section id="dies-und-das" className={`${className ?? ""} ${styles.root}`} aria-labelledby="dies-und-das-title">
      <h2 id="dies-und-das-title" className={titleClassName}>
        Dies und das
      </h2>
      <Guides guides={guides} />
    </section>
  );
}
