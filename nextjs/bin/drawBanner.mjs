// Draws a wide silhouette banner of a Critical Mass: people riding past,
// some of them standing and lifting their bikes overhead, and writes it to
// public/banner.svg.
//
// Usage: node ./bin/drawBanner.mjs
//
// The look is cut paper rather than icons: every body part is a filled shape
// with a tapering outline (thick thighs, thin wrists), people differ in build,
// hair and clothes, bikes differ in type and gear, and every edge is nudged by
// a seeded wobble so nothing is perfectly straight or round. The same seed
// gives the same drawing every run.
import { writeFile } from "node:fs/promises";
import path from "node:path";

const W = 1600;
const H = 400;
const GROUND = 370;
const INK = "#121212";

// ---------------------------------------------------------------- randomness

function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// A smooth, slightly rough edge offset as a function of distance along it.
function edge(rng, amp) {
  const ph = [rng(), rng(), rng()].map((v) => v * Math.PI * 2);
  const fr = [0.07 + rng() * 0.05, 0.2 + rng() * 0.1, 0.55 + rng() * 0.3];
  return (s) =>
    amp *
    (0.55 * Math.sin(s * fr[0] + ph[0]) +
      0.3 * Math.sin(s * fr[1] + ph[1]) +
      0.15 * Math.sin(s * fr[2] + ph[2]) +
      0.3 * (rng() - 0.5));
}

// ---------------------------------------------------------------- geometry

const add = (a, b) => [a[0] + b[0], a[1] + b[1]];
const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const mul = (a, k) => [a[0] * k, a[1] * k];
const lerp = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const len = (a) => Math.hypot(a[0], a[1]);
const unit = (a) => mul(a, 1 / (len(a) || 1));
const polar = (r, deg) => [r * Math.cos((deg * Math.PI) / 180), r * Math.sin((deg * Math.PI) / 180)];

// Two-link joint (knee or elbow); `bend` picks which side it folds to.
function joint(from, to, l1, l2, bend = 1) {
  const d = Math.min(len(sub(to, from)), l1 + l2 - 0.01);
  const a = Math.acos((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d));
  const phi = Math.atan2(to[1] - from[1], to[0] - from[0]) - bend * a;
  return [from[0] + l1 * Math.cos(phi), from[1] + l1 * Math.sin(phi)];
}

// Catmull-Rom through the points, so bent limbs curve instead of kinking.
function spline(pts, step = 5) {
  if (pts.length === 2) {
    const n = Math.max(2, Math.ceil(len(sub(pts[1], pts[0])) / step));
    return Array.from({ length: n + 1 }, (_, i) => ({ p: lerp(pts[0], pts[1], i / n), t: i / n }));
  }
  const out = [];
  const segs = pts.length - 1;
  for (let i = 0; i < segs; i++) {
    const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(segs, i + 2)];
    const n = Math.max(2, Math.ceil(len(sub(p2, p1)) / step));
    for (let k = i === 0 ? 0 : 1; k <= n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const c = (a, b, c2, d) =>
        0.5 * (2 * b + (-a + c2) * t + (2 * a - 5 * b + 4 * c2 - d) * t2 + (-a + 3 * b - 3 * c2 + d) * t3);
      out.push({ p: [c(p0[0], p1[0], p2[0], p3[0]), c(p0[1], p1[1], p2[1], p3[1])], t: (i + t) / segs });
    }
  }
  return out;
}

// ---------------------------------------------------------------- shapes

const f = (v) => (Math.round(v * 10) / 10).toString();

// Closed outline through the points, corners softened like cut paper.
// Written with relative commands and tenth-of-a-unit steps to keep it small.
function closedPath(pts) {
  const n = pts.length;
  const q = (v) => Math.round(v * 10);
  const num = (v, prev) => {
    const t = (v / 10).toString().replace(/^(-?)0\./, "$1.");
    return (t.startsWith("-") || !prev ? "" : " ") + t;
  };
  const mid = (a, b) => lerp(a, b, 0.5);
  let [cx, cy] = mid(pts[n - 1], pts[0]).map(q);
  let d = `M${num(cx)}${num(cy, 1)}q`;
  let first = true;
  for (let i = 0; i < n; i++) {
    const [ax, ay] = pts[i].map(q);
    const [bx, by] = mid(pts[i], pts[(i + 1) % n]).map(q);
    d += num(ax - cx, !first) + num(ay - cy, 1) + num(bx - cx, 1) + num(by - cy, 1);
    first = false;
    cx = bx;
    cy = by;
  }
  return d + "z";
}

// A tapering limb (or tube) along `spine`, with radii given at each spine
// point and rounded ends.
function limb(rng, spine, radii, amp = 0.55) {
  const samples = spline(spine);
  const radiusAt = (t) => {
    const x = t * (radii.length - 1);
    const i = Math.min(radii.length - 2, Math.floor(x));
    return radii[i] + (radii[i + 1] - radii[i]) * (x - i);
  };
  const eL = edge(rng, amp), eR = edge(rng, amp);
  const left = [], right = [], angles = [];
  let s = 0;
  samples.forEach(({ p, t }, i) => {
    const a = samples[Math.max(0, i - 1)].p, b = samples[Math.min(samples.length - 1, i + 1)].p;
    const tan = unit(sub(b, a));
    const n = [-tan[1], tan[0]];
    if (i > 0) s += len(sub(p, samples[i - 1].p));
    const r = radiusAt(t);
    left.push(add(p, mul(n, Math.max(0.6, r + eL(s)))));
    right.push(add(p, mul(n, -Math.max(0.6, r + eR(s)))));
    angles.push(Math.atan2(tan[1], tan[0]));
  });
  const cap = (c, r, from, to) => {
    const out = [];
    const steps = Math.max(3, Math.round(r * 1.2));
    for (let k = 1; k < steps; k++) {
      const a = from + ((to - from) * k) / steps;
      const rr = r + amp * 0.6 * (rng() - 0.5);
      out.push([c[0] + rr * Math.cos(a), c[1] + rr * Math.sin(a)]);
    }
    return out;
  };
  const last = samples.length - 1;
  const aEnd = angles[last], aStart = angles[0];
  const pts = [
    ...left,
    ...cap(samples[last].p, radiusAt(1), aEnd + Math.PI / 2, aEnd - Math.PI / 2),
    ...right.reverse(),
    ...cap(samples[0].p, radiusAt(0), aStart - Math.PI / 2, aStart - (3 * Math.PI) / 2),
  ];
  return `<path d="${closedPath(pts)}"/>`;
}

// A lumpy ellipse: heads, hands, shoes, hair, bags.
function blob(rng, c, rx, ry, rotDeg = 0, amp = 0.5, count = 22) {
  const e = edge(rng, amp);
  const rot = (rotDeg * Math.PI) / 180;
  const pts = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const k = 1 + e(i * 3) / Math.max(rx, ry);
    const x = rx * k * Math.cos(a), y = ry * k * Math.sin(a);
    pts.push([c[0] + x * Math.cos(rot) - y * Math.sin(rot), c[1] + x * Math.sin(rot) + y * Math.cos(rot)]);
  }
  return `<path d="${closedPath(pts)}"/>`;
}

// A free shape from a rough polygon: edges are resampled and nudged.
function shape(rng, corners, amp = 0.7) {
  const pts = [];
  const e = edge(rng, amp);
  let s = 0;
  corners.forEach((a, i) => {
    const b = corners[(i + 1) % corners.length];
    const L = len(sub(b, a));
    const n = Math.max(1, Math.ceil(L / 5));
    const nrm = unit([-(b[1] - a[1]), b[0] - a[0]]);
    for (let k = 0; k < n; k++) {
      s += L / n;
      pts.push(add(lerp(a, b, k / n), mul(nrm, k === 0 ? 0 : e(s))));
    }
  });
  return `<path d="${closedPath(pts)}"/>`;
}

// A tyre: a wobbly annulus, a touch out of round.
function tyre(rng, c, r, th) {
  const loop = (rad, amp) => {
    const e = edge(rng, amp);
    const squash = 1 + (rng() - 0.5) * 0.03;
    const n = 36;
    return Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      const rr = rad + e(i * 4.7);
      return [c[0] + rr * Math.cos(a) * squash, c[1] + rr * Math.sin(a)];
    });
  };
  return `<path fill-rule="evenodd" d="${closedPath(loop(r + th / 2, 0.55))}${closedPath(loop(r - th / 2, 0.45))}"/>`;
}

// ---------------------------------------------------------------- bikes
// Local coordinates: rear axle at (0,0), facing right, y down.

const R = 33;
const GEO = {
  rear: [0, 0],
  front: [104, 0],
  bb: [42, 6],
  seatTop: [33, -50],
  head: [86, -48],
  headLow: [90, -33],
};

// Where the rider's hands go for each handlebar.
const GRIP = { city: [73, -64], std: [88, -61], road: [97, -54] };

function bike(rng, { type = "std", basket, rack, flag, fenders, crank = 0 } = {}) {
  const g = GEO;
  const out = [];
  const tube = (spine, r = 2.2) => out.push(limb(rng, spine, spine.map(() => r), 0.25));

  out.push(tyre(rng, g.rear, R, 4.6 + rng() * 0.8));
  out.push(tyre(rng, g.front, R, 4.6 + rng() * 0.8));
  out.push(blob(rng, g.rear, 3.6, 3.6, 0, 0.2, 10), blob(rng, g.front, 3.6, 3.6, 0, 0.2, 10));
  // A few thin, uneven spokes, like a quick pen stroke rather than a diagram.
  for (const c of [g.rear, g.front]) {
    const start = rng() * 180;
    for (let i = 0; i < 3; i++) {
      const a = start + i * 60 + (rng() - 0.5) * 10;
      out.push(limb(rng, [add(c, polar(-R + 3, a)), add(c, polar(R - 3, a))], [0.4, 0.4], 0.12));
    }
  }

  tube([g.rear, g.bb], 2);
  tube([g.rear, lerp(g.rear, g.seatTop, 0.5), g.seatTop], 1.8);
  tube([g.bb, g.seatTop], 2.4);
  if (type === "city") {
    // Step-through: one swooping tube from head to crank.
    tube([g.head, [72, -22], [56, -4], g.bb], 2.8);
  } else {
    tube([g.seatTop, lerp(g.seatTop, g.head, 0.5), g.head], 2.2);
    tube([g.headLow, g.bb], 2.6);
  }
  tube([[g.head[0] - 1, g.head[1] - 4], g.headLow], 2.8);
  tube([g.headLow, [95, -15], g.front], 2);

  // Seat post and saddle
  tube([g.seatTop, [31, -57]], 1.8);
  out.push(shape(rng, [[20, -58], [30, -62], [45, -60], [44, -56], [26, -55]], 0.4));

  // Stem and bars
  if (type === "city") {
    tube([g.head, [84, -60]], 2);
    out.push(limb(rng, [[84, -60], [80, -66], [73, -64]], [1.9, 1.9, 2.4], 0.2));
  } else if (type === "road") {
    tube([g.head, [93, -52]], 2);
    out.push(limb(rng, [[93, -52], [100, -53], [101, -45], [96, -42]], [1.8, 1.8, 1.8, 1.8], 0.2));
  } else {
    tube([g.head, [86, -60]], 2);
    out.push(limb(rng, [[82, -62], [90, -63]], [2.3, 2.3], 0.2));
  }

  // Chainring and cranks
  out.push(blob(rng, g.bb, 7.5, 7.5, 0, 0.4, 14));
  for (const a of [crank, crank + 180]) out.push(limb(rng, [g.bb, add(g.bb, polar(16, a))], [2.2, 1.8], 0.2));

  if (fenders) {
    for (const c of [g.rear, g.front]) {
      const arc = [];
      for (let a = 195; a <= 345; a += 25) arc.push(add(c, polar(R + 5, a)));
      out.push(limb(rng, arc, arc.map(() => 1.3), 0.15));
    }
  }
  if (basket) out.push(shape(rng, [[94, -58], [117, -60], [114, -40], [97, -40]], 0.6));
  if (rack) {
    tube([[-6, -38], [28, -40]], 1.8);
    tube([[2, -38], [4, -2]], 1.2);
  }
  if (flag) {
    // A tall flag on the back, the pennant curling in the wind.
    tube([[-2, -36], [-10, -120]], 1.1);
    out.push(shape(rng, [[-10, -120], [-34, -114], [-50, -112], [-36, -106], [-9, -103]], 0.6));
  }
  return out;
}

// ---------------------------------------------------------------- people

// Hair, hats and helmets, around a head centred on `h` facing +x.
function hair(rng, h, style) {
  switch (style) {
    case "bun":
      return [blob(rng, add(h, [-2, -7]), 10.5, 6, -10, 0.6), blob(rng, add(h, [-9, -11]), 5.5, 5, 0, 0.4)];
    case "ponytail":
      return [
        blob(rng, add(h, [-2, -7]), 10.5, 6, -10, 0.6),
        limb(rng, [add(h, [-7, -6]), add(h, [-17, -2]), add(h, [-25, 6]), add(h, [-28, 14])], [4.5, 4, 2.6, 0.9]),
      ];
    case "helmet":
      return [blob(rng, add(h, [-1, -5]), 12.5, 8.5, -8, 0.4), limb(rng, [add(h, [8, -6]), add(h, [14, -4])], [2, 1], 0.2)];
    case "beanie":
      return [blob(rng, add(h, [-1, -7]), 11, 7.5, -5, 0.4), blob(rng, add(h, [-3, -16]), 3.6, 3.4, 0, 0.4)];
    case "cap":
      return [blob(rng, add(h, [-1, -6]), 11, 6.5, -4, 0.4), limb(rng, [add(h, [3, -9]), add(h, [17, -6])], [2.4, 1.4], 0.3)];
    case "curly":
      return Array.from({ length: 7 }, (_, i) =>
        blob(rng, add(h, polar(10 + rng() * 2, 165 + i * 24)), 4.6, 4.3, rng() * 90, 0.4, 12),
      );
    case "long":
      return [limb(rng, [add(h, [-2, -10]), add(h, [-11, -3]), add(h, [-13, 10]), add(h, [-11, 18])], [6, 6, 5, 2.5])];
    default:
      return [blob(rng, add(h, [-2, -7]), 10.5, 6, -10, 0.6)];
  }
}

function head(rng, h, style) {
  return [
    blob(rng, h, 10, 11.5, 8, 0.45),
    // Nose and chin give the profile a direction.
    blob(rng, add(h, [9.5, 1]), 2.6, 2.2, 20, 0.2, 10),
    blob(rng, add(h, [6, 8]), 4, 3, 0, 0.2, 10),
    ...hair(rng, h, style),
  ];
}

// Unit vector pointing behind a torso that runs hip → shoulder.
const backOf = (hip, shoulder) => {
  const d = sub(shoulder, hip);
  const n = unit([d[1], -d[0]]);
  return n[0] > 0 ? mul(n, -1) : n;
};

function torso(rng, hip, shoulder, build, extras) {
  const back = backOf(hip, shoulder);
  const mid = add(lerp(hip, shoulder, 0.5), mul(back, 3));
  const out = [limb(rng, [hip, mid, shoulder], [10 * build, 9 * build, 11 * build], 0.6)];
  const angle = (Math.atan2(shoulder[1] - hip[1], shoulder[0] - hip[0]) * 180) / Math.PI;
  if (extras.backpack) out.push(blob(rng, add(mid, mul(back, 11 * build)), 13, 8.5, angle, 0.5));
  if (extras.coat) {
    out.push(shape(rng, [
      add(shoulder, mul(back, 9 * build)),
      add(hip, mul(back, 12 * build)),
      add(hip, add(mul(back, 24), [0, 12])),
      add(hip, add(mul(back, 8), [0, 13])),
      add(hip, [6, 4]),
    ]));
  }
  return { out, back };
}

function scarf(rng, neck, back) {
  return limb(
    rng,
    [neck, add(neck, add(mul(back, 12), [0, 3])), add(neck, add(mul(back, 22), [0, -1])), add(neck, add(mul(back, 32), [0, 4]))],
    [3.6, 3, 2.4, 1.2],
    0.4,
  );
}

const shoe = (rng, at) => blob(rng, add(at, [4, -1]), 8.5, 3.8, 6, 0.3, 14);

// A person riding. The bike type also sets the posture.
function rider(seed, o = {}) {
  const rng = seeded(seed);
  const type = o.type ?? "std";
  const build = o.build ?? 1;
  const crank = o.crank ?? 0;
  const g = GEO;
  const hip = [33, -63];
  const lean = { city: [12, -50], std: [27, -45], road: [41, -33] }[type];
  const shoulder = add(hip, lean);
  const h = add(shoulder, { city: [5, -20], std: [9, -17], road: [15, -10] }[type]);
  const hand = GRIP[type];
  const out = [];

  const leg = (ang) => {
    const pedal = add(g.bb, polar(16, ang));
    const knee = joint(hip, pedal, 47, 47, 1);
    return { parts: [limb(rng, [hip, knee, pedal], [8.5 * build, 6, 3.6], 0.5), shoe(rng, pedal)], knee };
  };
  // Far leg and far arm sit behind the bike; the rest goes on top.
  out.push(...leg(crank + 180).parts);
  if (o.cheer || o.wave) out.push(limb(rng, [shoulder, joint(shoulder, hand, 30, 29, -1), hand], [5, 4.2, 3.4], 0.4));
  out.push(...bike(rng, { ...o, type, crank }));
  const near = leg(crank);
  out.push(...near.parts);
  if (o.skirt) {
    out.push(shape(rng, [
      add(hip, [-12, -4]),
      add(hip, [12, -9]),
      add(lerp(hip, near.knee, 0.85), [3, -4]),
      add(lerp(hip, near.knee, 0.85), [1, 9]),
      add(hip, [-15, 10]),
    ]));
  }

  const t = torso(rng, hip, shoulder, build, o);
  out.push(...t.out);
  out.push(limb(rng, [shoulder, h], [5, 4.2], 0.3));
  out.push(...head(rng, h, o.hair));
  if (o.scarf) out.push(scarf(rng, lerp(shoulder, h, 0.45), t.back));

  if (o.cheer) {
    const fist = add(shoulder, [16, -56]);
    out.push(limb(rng, [shoulder, joint(shoulder, fist, 30, 29, 1), fist], [5, 4.2, 3.4], 0.4));
    out.push(blob(rng, fist, 4.5, 4.2, 0, 0.4, 12));
  } else if (o.wave) {
    const palm = add(shoulder, [-4, -50]);
    out.push(limb(rng, [shoulder, joint(shoulder, palm, 30, 29, 1), palm], [5, 4.2, 3.4], 0.4));
    out.push(blob(rng, add(palm, [0, -3]), 3.6, 5.2, -10, 0.5, 12));
  } else {
    out.push(limb(rng, [shoulder, joint(shoulder, hand, 30, 29, -1), hand], [5, 4.2, 3.4], 0.4));
  }
  out.push(blob(rng, hand, 3.8, 3.4, 0, 0.3, 10));
  return out;
}

// A person standing and lifting a bike overhead. Feet centred on (0,0).
function lifter(seed, o = {}) {
  const rng = seeded(seed);
  const build = o.build ?? 1;
  const tilt = o.tilt ?? -18;
  const reach = o.reach ?? 80;
  const out = [];
  const hip = [0, -97];
  const shoulder = [1, -158];
  const h = [4, -181];

  // Bike, held from below at the chainstay and the down tube so it rides
  // above the head.
  const gripA = [10, 1];
  const gripB = [72, -20];
  const rad = (tilt * Math.PI) / 180;
  const rot = ([x, y]) => [x * Math.cos(rad) - y * Math.sin(rad), x * Math.sin(rad) + y * Math.cos(rad)];
  const offset = sub([h[0], shoulder[1] - reach], rot(lerp(gripA, gripB, 0.5)));
  const place = (p) => add(rot(p), offset);

  // Legs: standing about hip-width apart, each straight down from its hip,
  // with the knee a touch forward on one leg so the stance looks relaxed.
  [[-15, 0], [14, 0]].forEach((foot, i) => {
    const top = add(hip, [i ? 7 : -7, 0]);
    const relaxed = i === (o.bentLeg ?? 1) ? 3 : 1;
    const knee = add(lerp(top, foot, 0.5), [relaxed, 0]);
    out.push(limb(rng, [top, knee, foot], [9 * build, 6.5, 4], 0.5));
    out.push(shoe(rng, foot));
  });
  // Pelvis: one smooth shape from the waist into both thighs, so the legs
  // and the body read as one piece instead of three rounded ends meeting.
  out.push(shape(rng, [
    add(hip, [-11 * build, -16]),
    add(hip, [11 * build, -16]),
    add(hip, [15 * build, 2]),
    add(hip, [14 * build, 14]),
    add(hip, [1, 12]),
    add(hip, [-14 * build, 14]),
    add(hip, [-15 * build, 2]),
  ], 0.4));
  if (o.skirt) out.push(shape(rng, [add(hip, [-13, -14]), add(hip, [13, -14]), add(hip, [24, 34]), add(hip, [-24, 34])]));

  const t = torso(rng, hip, shoulder, build * 1.08, o);
  out.push(...t.out);
  out.push(limb(rng, [shoulder, h], [5.5, 4.6], 0.3));
  out.push(...head(rng, h, o.hair));
  if (o.scarf) out.push(scarf(rng, lerp(shoulder, h, 0.45), t.back));

  const handA = place(gripA), handB = place(gripB);
  const sA = add(shoulder, [-9, 3]), sB = add(shoulder, [9, 3]);
  out.push(limb(rng, [sA, joint(sA, handA, 40, 39, 1), handA], [5.4, 4.4, 3.5], 0.4));
  out.push(limb(rng, [sB, joint(sB, handB, 40, 39, -1), handB], [5.4, 4.4, 3.5], 0.4));
  out.push(blob(rng, handA, 4.4, 4, 0, 0.3, 10), blob(rng, handB, 4.4, 4, 0, 0.3, 10));

  const b = bike(rng, { ...o, crank: o.crank ?? 100 });
  out.push(`<g transform="translate(${f(offset[0])} ${f(offset[1])}) rotate(${tilt})">${b.join("")}</g>`);
  return out;
}

// ---------------------------------------------------------------- scene
// Each entry: kind (r = riding, l = lifting), x, scale, options; `flip`
// mirrors it. The back row is smaller and lighter for depth.
const BACK = [
  { k: "r", x: 30, s: 0.7, o: { crank: 40, type: "city", hair: "long", basket: true } },
  { k: "l", x: 215, s: 0.72, o: { tilt: 14, reach: 74, hair: "short" }, flip: true },
  { k: "r", x: 300, s: 0.7, o: { crank: 200, hair: "helmet", type: "road" } },
  { k: "r", x: 505, s: 0.7, o: { crank: 120, cheer: true, hair: "beanie", flag: true } },
  { k: "l", x: 770, s: 0.7, o: { tilt: -28, reach: 82, hair: "ponytail" } },
  { k: "r", x: 870, s: 0.7, o: { crank: 300, type: "city", hair: "bun", skirt: true, fenders: true } },
  { k: "r", x: 1110, s: 0.7, o: { crank: 80, hair: "cap", backpack: true } },
  { k: "l", x: 1335, s: 0.7, o: { tilt: 20, reach: 76, hair: "curly" }, flip: true },
  { k: "r", x: 1420, s: 0.7, o: { crank: 160, hair: "short", type: "road" } },
];

const FRONT = [
  { k: "r", x: -30, s: 1, o: { crank: 250, cheer: true, hair: "curly", coat: true } },
  { k: "l", x: 205, s: 1, o: { tilt: -22, reach: 80, hair: "beanie", scarf: true, bentLeg: 0 } },
  { k: "r", x: 290, s: 0.97, o: { crank: 20, type: "city", hair: "bun", basket: true, fenders: true, skirt: true } },
  { k: "r", x: 468, s: 1.02, o: { crank: 140, type: "road", hair: "helmet", build: 0.92 } },
  { k: "l", x: 700, s: 1.04, o: { tilt: 16, reach: 78, hair: "long", skirt: true, build: 0.92 }, flip: true },
  { k: "r", x: 790, s: 1, o: { crank: 290, wave: true, hair: "ponytail", backpack: true, rack: true, flag: true } },
  { k: "r", x: 965, s: 0.98, o: { crank: 60, type: "city", hair: "cap", coat: true, fenders: true, build: 1.1 } },
  { k: "l", x: 1190, s: 1, o: { tilt: -32, reach: 84, hair: "short", build: 1.08 } },
  { k: "r", x: 1268, s: 1, o: { crank: 190, hair: "long", scarf: true, basket: true, type: "city" } },
  { k: "l", x: 1500, s: 0.98, o: { tilt: 10, reach: 76, hair: "curly", coat: true, bentLeg: 0 }, flip: true },
];

function figure({ k, x, s, o, flip }, y, seed) {
  const parts = k === "r" ? rider(seed, o) : lifter(seed, o);
  const dy = k === "r" ? -R * s : 0;
  const shift = k === "r" && flip ? 104 * s : 0;
  return `<g transform="translate(${f(x + shift)} ${f(y + dy)}) scale(${flip ? -s : s} ${s})">${parts.join("")}</g>`;
}

// The street: a hand-cut top edge over a plain block. The smoothing in
// closedPath rounds every corner, so the block keeps the bottom corners
// square and the street solid from edge to edge where it meets the footer.
function street() {
  const rng = seeded(7);
  const e = edge(rng, 1.6);
  const top = [];
  for (let x = -40; x <= W + 40; x += 12) top.push([x, GROUND + 1 + e(x)]);
  const edgeStrip = closedPath([...top, [W + 40, GROUND + 12], [-40, GROUND + 12]]);
  return `<path d="${edgeStrip}"/><rect x="-10" y="${GROUND + 4}" width="${W + 20}" height="${H - GROUND + 6}"/>`;
}

const backY = GROUND - 20;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Silhouetten von Velofahrenden, einige stemmen ihr Velo in die Luft">
<g fill="${INK}">
<g opacity="0.32">${BACK.map((fig, i) => figure(fig, backY, 100 + i)).join("\n")}</g>
${FRONT.map((fig, i) => figure(fig, GROUND, 200 + i)).join("\n")}
${street()}
</g>
</svg>
`;

const out = path.join(import.meta.dirname, "..", "public", "banner.svg");
await writeFile(out, svg);
console.log(`Wrote ${path.relative(process.cwd(), out)} (${Math.round(svg.length / 1024)} KB)`);
