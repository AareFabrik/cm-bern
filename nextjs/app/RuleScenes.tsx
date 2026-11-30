// Illustrations for the ride rules, drawn from the same bike icons and
// colours as the pop-ups in the background. Everything is deterministic so
// server and client render the same markup.
import type { ReactNode } from "react";
import { BIKE_ICONS } from "./bikeIcons";
import { BIKE_COLORS } from "./palette";
import styles from "./RuleSlideshow.module.css";

const SIDE_VIEW_BIKES = [
  "uix:city-bike",
  "mdi:bicycle",
  "iconoven:cargo-bike",
  "ph:bicycle-bold",
  "mdi:bicycle-basket",
  "uix:bmx-bike",
  "iconoven:tandem-bike",
  "tabler:bike",
  "mdi:bicycle-cargo",
  "uix:fat-bike",
  "ion:bicycle",
  "mdi:bicycle-penny-farthing",
  "lucide:bike",
  "uix:delivery-bicycle",
  "bi:bicycle",
];

const iconById = new Map(BIKE_ICONS.map((icon) => [icon.id, icon]));

type Point = { x: number; y: number };

function Bike({ x, y, size = 34, index, color }: Point & { size?: number; index: number; color?: string }) {
  const icon = iconById.get(SIDE_VIEW_BIKES[index % SIDE_VIEW_BIKES.length]) ?? BIKE_ICONS[0];
  return (
    <svg
      x={x - size / 2}
      y={y - size / 2}
      width={size}
      height={size}
      viewBox={icon.viewBox}
      style={{ color: color ?? BIKE_COLORS[index % BIKE_COLORS.length] }}
      // Static markup from our generated icon file, not user input.
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}

/** A loose bunch of bikes, laid out on a jittered grid. */
function Pack({ x, y, cols, rows, gapX = 46, gapY = 36, size = 32, offset = 0 }: Point & {
  cols: number;
  rows: number;
  gapX?: number;
  gapY?: number;
  size?: number;
  offset?: number;
}) {
  const bikes: ReactNode[] = [];
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      const i = row * cols + col + offset;
      const jitterX = ((i * 37) % 13) - 6;
      const jitterY = ((i * 23) % 9) - 4;
      const stagger = row % 2 ? gapX / 2 : 0;
      bikes.push(
        <Bike key={i} index={i} size={size} x={x + col * gapX + stagger + jitterX} y={y + row * gapY + jitterY} />,
      );
    }
  }
  return <g>{bikes}</g>;
}

function Road({ x, y, width, height, divider = "dashed" }: Point & {
  width: number;
  height: number;
  divider?: "dashed" | "solid" | "none";
}) {
  return (
    <g>
      <rect x={x} y={y} width={width} height={height} rx={14} className={styles.road} />
      {divider !== "none" && (
        <line
          x1={x + 12}
          x2={x + width - 12}
          y1={y + height / 2}
          y2={y + height / 2}
          className={styles.roadLine}
          strokeDasharray={divider === "dashed" ? "14 12" : undefined}
        />
      )}
    </g>
  );
}

function TrafficLight({ x, y, on }: Point & { on: "red" | "green" }) {
  const lamps = [
    { cy: 16, color: "#ef4444", lit: on === "red" },
    { cy: 42, color: "#f59e0b", lit: false },
    { cy: 68, color: "#22c55e", lit: on === "green" },
  ];
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={14} y={80} width={6} height={56} rx={3} fill="#4b5563" />
      <rect x={0} y={0} width={34} height={84} rx={10} fill="#1f2937" />
      {lamps.map((lamp) => (
        <g key={lamp.cy}>
          {lamp.lit && <circle cx={17} cy={lamp.cy} r={15} fill={lamp.color} opacity={0.3} className={styles.glow} />}
          <circle cx={17} cy={lamp.cy} r={9} fill={lamp.lit ? lamp.color : "#4b5563"} />
        </g>
      ))}
    </g>
  );
}

/** Car seen from above, nose pointing up before rotation. */
function Car({ x, y, color, rotate = 0 }: Point & { color: string; rotate?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate})`}>
      <rect x={-15} y={-27} width={30} height={54} rx={10} fill={color} />
      <rect x={-11} y={-15} width={22} height={11} rx={3} fill="#1f2937" opacity={0.85} />
      <rect x={-11} y={12} width={22} height={7} rx={3} fill="#1f2937" opacity={0.85} />
      <rect x={-9} y={-3} width={18} height={14} rx={3} fill="#fff" opacity={0.2} />
      <circle cx={-9} cy={-24} r={2.5} fill="#fde68a" />
      <circle cx={9} cy={-24} r={2.5} fill="#fde68a" />
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const head = (spread: number) =>
    `${x2 - 14 * Math.cos(angle + spread)},${y2 - 14 * Math.sin(angle + spread)}`;
  return (
    <g className={styles.arrow}>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <polyline points={`${head(0.5)} ${x2},${y2} ${head(-0.5)}`} />
    </g>
  );
}

function Cross({ x, y }: Point) {
  return (
    <g className={styles.cross} transform={`translate(${x} ${y})`}>
      <line x1={-20} y1={-20} x2={20} y2={20} />
      <line x1={20} y1={-20} x2={-20} y2={20} />
    </g>
  );
}

function Bubble({ x, y, text }: Point & { text: string }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0h70a12 12 0 0 1 12 12v16a12 12 0 0 1-12 12H26l-12 12v-12H0a12 12 0 0 1-12-12V12A12 12 0 0 1 0 0z" fill="#facc15" />
      <text x={29} y={26} className={styles.bubbleText} textAnchor="middle">
        {text}
      </text>
    </g>
  );
}

function Scene({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg className={styles.scene} viewBox="0 0 400 260" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

export function GreenScene() {
  return (
    <Scene label="Die Spitze der Gruppe fährt bei grüner Ampel los.">
      <Road x={0} y={110} width={400} height={120} />
      <Pack x={30} y={140} cols={4} rows={3} gapX={44} gapY={32} />
      <Bike x={250} y={172} index={4} size={40} color="#4d7c0f" />
      <TrafficLight x={300} y={10} on="green" />
      <Arrow x1={240} y1={246} x2={380} y2={246} />
    </Scene>
  );
}

export function RedScene() {
  return (
    <Scene label="Die ganze Gruppe bleibt zusammen und fährt auch bei Rot weiter.">
      <Road x={0} y={110} width={400} height={120} />
      <rect x={14} y={120} width={330} height={100} rx={40} className={styles.verband} />
      <Pack x={40} y={140} cols={6} rows={3} gapX={48} gapY={32} offset={3} />
      <TrafficLight x={350} y={10} on="red" />
      <Arrow x1={60} y1={80} x2={240} y2={80} />
    </Scene>
  );
}

export function CorkScene() {
  return (
    <Scene label="Velos stellen sich vor eine Seitenstrasse und halten die Autos an, bis die Gruppe vorbei ist.">
      <rect x={270} y={120} width={96} height={140} className={styles.road} />
      <Road x={0} y={20} width={400} height={110} />
      <Pack x={26} y={48} cols={6} rows={2} gapX={60} gapY={44} offset={1} />
      <Bike x={296} y={148} index={2} size={34} />
      <Bike x={340} y={150} index={7} size={34} />
      <Car x={296} y={208} color="#ef4444" />
      <Car x={342} y={222} color="#38bdf8" />
    </Scene>
  );
}

export function OncomingScene() {
  return (
    <Scene label="Die Gruppe bleibt auf ihrer Spur, Velos auf der Gegenfahrbahn sind durchgestrichen.">
      <Road x={0} y={30} width={400} height={200} divider="solid" />
      <Pack x={30} y={60} cols={6} rows={2} gapX={60} gapY={36} offset={5} />
      <Bike x={90} y={180} index={1} size={36} />
      <Cross x={90} y={180} />
      <Bike x={240} y={180} index={8} size={36} />
      <Cross x={240} y={180} />
      <Car x={320} y={180} color="#38bdf8" rotate={-90} />
    </Scene>
  );
}

export function HelpScene() {
  return (
    <Scene label="Eine zweite Person kommt dazu und wechselt sich beim Corken ab.">
      <rect x={270} y={120} width={96} height={140} className={styles.road} />
      <Road x={0} y={20} width={400} height={110} />
      <Pack x={26} y={48} cols={6} rows={2} gapX={60} gapY={44} offset={4} />
      <Bike x={318} y={150} index={10} size={34} />
      <Car x={296} y={214} color="#ef4444" />
      <Car x={342} y={224} color="#facc15" />
      <Bike x={190} y={196} index={3} size={34} />
      <g className={styles.swap}>
        <path d="M218 178 C 250 150, 280 150, 296 160" />
        <polyline points="284,152 296,160 284,168" />
        <path d="M296 178 C 270 206, 244 210, 218 200" />
        <polyline points="230,192 218,200 230,208" />
      </g>
    </Scene>
  );
}

export function EmergencyScene() {
  return (
    <Scene label="Die Gruppe weicht zur Seite aus und macht Platz für ein Feuerwehrauto mit Blaulicht.">
      <Road x={0} y={20} width={400} height={230} divider="none" />
      <Pack x={24} y={46} cols={7} rows={1} gapX={54} offset={2} />
      <Pack x={50} y={224} cols={6} rows={1} gapX={56} offset={9} />
      <g transform="translate(110 96)">
        <line x1={6} y1={-8} x2={110} y2={-8} stroke="#9ca3af" strokeWidth={4} />
        <path d="M14 -8v-6M30 -8v-6M46 -8v-6M62 -8v-6M78 -8v-6M94 -8v-6" stroke="#9ca3af" strokeWidth={3} />
        <rect x={0} y={0} width={120} height={56} rx={6} fill="#dc2626" />
        <rect x={10} y={10} width={22} height={28} rx={2} fill="#fee2e2" />
        <rect x={40} y={10} width={22} height={28} rx={2} fill="#fee2e2" />
        <rect x={70} y={10} width={22} height={28} rx={2} fill="#fee2e2" />
        <path d="M120 12h26a10 10 0 0 1 9 6l13 22v16h-48z" fill="#dc2626" />
        <path d="M128 18h18l10 18h-28z" fill="#bae6fd" />
        <rect x={0} y={42} width={168} height={4} fill="#fff" opacity={0.8} />
        <rect x={130} y={2} width={16} height={9} rx={3} fill="#2563eb" className={styles.blueLight} />
        {[28, 62, 144].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy={60} r={12} fill="#1f2937" />
            <circle cx={cx} cy={60} r={5} fill="#9ca3af" />
          </g>
        ))}
      </g>
    </Scene>
  );
}

export function AppScene() {
  const dots = [
    [180, 92], [194, 100], [186, 112], [202, 116], [174, 124], [196, 132], [210, 104],
  ];
  return (
    <Scene label="Ein Handy zeigt eine Karte mit der Position der Gruppe, weitere Velos fahren dazu.">
      <rect x={140} y={14} width={120} height={232} rx={22} fill="#1f2937" />
      <rect x={150} y={34} width={100} height={192} rx={10} fill="#e0f2fe" />
      <path d="M150 80h100M150 150h100M178 34v192M226 34v192M150 200l100-60" stroke="#fff" strokeWidth={8} />
      {dots.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={5} fill={BIKE_COLORS[i % BIKE_COLORS.length]} />
      ))}
      <path d="M194 56c-9 0-16 7-16 16 0 12 16 26 16 26s16-14 16-26c0-9-7-16-16-16z" fill="#4d7c0f" />
      <circle cx={194} cy={72} r={6} fill="#fff" />
      <rect x={185} y={22} width={30} height={5} rx={2.5} fill="#4b5563" />
      <Bike x={50} y={70} index={5} size={36} />
      <Bike x={70} y={190} index={11} size={36} />
      <Bike x={340} y={130} index={6} size={36} />
      <Arrow x1={80} y1={80} x2={128} y2={100} />
      <Arrow x1={100} y1={182} x2={128} y2={160} />
      <Arrow x1={318} y1={130} x2={272} y2={130} />
    </Scene>
  );
}

export function PeaceScene() {
  return (
    <Scene label="Velofahrende bedanken sich bei wartenden Autos mit einem Merci.">
      <rect x={290} y={120} width={96} height={140} className={styles.road} />
      <Road x={0} y={20} width={400} height={110} />
      <Pack x={26} y={48} cols={6} rows={2} gapX={60} gapY={44} offset={6} />
      <Bike x={250} y={160} index={0} size={34} />
      <Bubble x={190} y={176} text="Merci!" />
      <Car x={316} y={190} color="#ef4444" />
      <Car x={360} y={210} color="#2dd4bf" />
    </Scene>
  );
}
