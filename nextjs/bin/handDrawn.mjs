// Turns a clean icon into a hand-drawn looking one.
//
// Every outline is flattened into points, resampled evenly and pushed sideways
// by a smooth wobble, the way a hand never quite follows a ruler. Lines drawn
// with a stroke are inked twice, overshoot their ends a little, and closed
// shapes such as wheels are drawn as a loop that does not meet itself exactly.
// Filled shapes only wobble, so their holes and cut-outs stay where they are.
//
// The randomness is seeded by the icon id, so `pnpm icons` gives the same
// drawing every time.

// ---------------------------------------------------------------- randomness

function seededRandom(text) {
  let h = 2166136261;
  for (const char of text) h = Math.imul(h ^ char.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- path parsing

const PARAMS = { M: 2, L: 2, H: 1, V: 1, C: 6, S: 4, Q: 4, T: 2, A: 7, Z: 0 };

function tokenize(d) {
  const commands = [];
  let i = 0;
  const skip = () => {
    while (i < d.length && /[\s,]/.test(d[i])) i++;
  };
  const number = () => {
    skip();
    const match = /^[-+]?(?:\d*\.\d+|\d+\.?)(?:[eE][-+]?\d+)?/.exec(d.slice(i));
    if (!match) throw new Error(`Bad number in path at ${i}: ${d.slice(i, i + 10)}`);
    i += match[0].length;
    return Number(match[0]);
  };
  const flag = () => {
    skip();
    const char = d[i++];
    if (char !== "0" && char !== "1") throw new Error(`Bad arc flag in path at ${i}`);
    return Number(char);
  };

  let command = null;
  for (skip(); i < d.length; skip()) {
    if (/[a-zA-Z]/.test(d[i])) command = d[i++];
    else if (!command) throw new Error(`Path must start with a command: ${d}`);
    const upper = command.toUpperCase();
    if (!(upper in PARAMS)) throw new Error(`Unknown path command ${command}`);
    const args =
      upper === "A"
        ? [number(), number(), number(), flag(), flag(), number(), number()]
        : Array.from({ length: PARAMS[upper] }, number);
    commands.push([command, args]);
    if (upper === "Z") command = null;
    // Extra coordinate pairs after a moveto are linetos.
    else if (upper === "M") command = command === "M" ? "L" : "l";
  }
  return commands;
}

// Returns the outline as subpaths of densely spaced points.
function flatten(d) {
  const subpaths = [];
  let current = null;
  let x = 0, y = 0, startX = 0, startY = 0;
  let lastControl = null; // for S and T
  let lastType = "";

  const begin = () => {
    if (!current) {
      current = { points: [[x, y]], closed: false };
      subpaths.push(current);
    }
  };
  const lineTo = (nx, ny) => {
    begin();
    current.points.push([nx, ny]);
    x = nx;
    y = ny;
  };
  const curve = (p0, p1, p2, p3) => {
    const steps = 16;
    for (let s = 1; s <= steps; s++) {
      const t = s / steps, u = 1 - t;
      lineTo(
        u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
      );
    }
  };
  const quad = (p0, p1, p2) =>
    curve(
      p0,
      [p0[0] + (2 / 3) * (p1[0] - p0[0]), p0[1] + (2 / 3) * (p1[1] - p0[1])],
      [p2[0] + (2 / 3) * (p1[0] - p2[0]), p2[1] + (2 / 3) * (p1[1] - p2[1])],
      p2,
    );
  // SVG arc, converted from endpoint to centre form (SVG spec, appendix B.2.4).
  const arc = (rx, ry, angle, large, sweep, ex, ey) => {
    if (rx === 0 || ry === 0) return lineTo(ex, ey);
    rx = Math.abs(rx);
    ry = Math.abs(ry);
    const phi = (angle * Math.PI) / 180;
    const cos = Math.cos(phi), sin = Math.sin(phi);
    const dx = (x - ex) / 2, dy = (y - ey) / 2;
    const x1 = cos * dx + sin * dy, y1 = -sin * dx + cos * dy;
    const scale = (x1 * x1) / (rx * rx) + (y1 * y1) / (ry * ry);
    if (scale > 1) {
      rx *= Math.sqrt(scale);
      ry *= Math.sqrt(scale);
    }
    const num = rx * rx * ry * ry - rx * rx * y1 * y1 - ry * ry * x1 * x1;
    const den = rx * rx * y1 * y1 + ry * ry * x1 * x1;
    const factor = (large === sweep ? -1 : 1) * Math.sqrt(Math.max(0, num / den));
    const cx1 = (factor * rx * y1) / ry, cy1 = (-factor * ry * x1) / rx;
    const cx = cos * cx1 - sin * cy1 + (x + ex) / 2;
    const cy = sin * cx1 + cos * cy1 + (y + ey) / 2;
    const vectorAngle = (ux, uy, vx, vy) =>
      Math.atan2(ux * vy - uy * vx, ux * vx + uy * vy);
    const start = vectorAngle(1, 0, (x1 - cx1) / rx, (y1 - cy1) / ry);
    let delta = vectorAngle((x1 - cx1) / rx, (y1 - cy1) / ry, (-x1 - cx1) / rx, (-y1 - cy1) / ry);
    if (!sweep && delta > 0) delta -= 2 * Math.PI;
    if (sweep && delta < 0) delta += 2 * Math.PI;
    const steps = Math.max(4, Math.ceil(Math.abs(delta) / (Math.PI / 24)));
    for (let s = 1; s <= steps; s++) {
      const a = start + (delta * s) / steps;
      const px = rx * Math.cos(a), py = ry * Math.sin(a);
      if (s === steps) lineTo(ex, ey);
      else lineTo(cos * px - sin * py + cx, sin * px + cos * py + cy);
    }
  };

  for (const [command, args] of tokenize(d)) {
    const upper = command.toUpperCase();
    const rel = command !== upper;
    const ox = rel ? x : 0, oy = rel ? y : 0;
    let control = null;
    switch (upper) {
      case "M":
        x = startX = args[0] + ox;
        y = startY = args[1] + oy;
        current = null;
        begin();
        break;
      case "L":
        lineTo(args[0] + ox, args[1] + oy);
        break;
      case "H":
        lineTo(args[0] + ox, y);
        break;
      case "V":
        lineTo(x, args[0] + oy);
        break;
      case "C": {
        const p1 = [args[0] + ox, args[1] + oy], p2 = [args[2] + ox, args[3] + oy];
        curve([x, y], p1, p2, [args[4] + ox, args[5] + oy]);
        control = p2;
        break;
      }
      case "S": {
        const p1 = lastType === "C" && lastControl ? [2 * x - lastControl[0], 2 * y - lastControl[1]] : [x, y];
        const p2 = [args[0] + ox, args[1] + oy];
        curve([x, y], p1, p2, [args[2] + ox, args[3] + oy]);
        control = p2;
        break;
      }
      case "Q": {
        const p1 = [args[0] + ox, args[1] + oy];
        quad([x, y], p1, [args[2] + ox, args[3] + oy]);
        control = p1;
        break;
      }
      case "T": {
        const p1 = lastType === "Q" && lastControl ? [2 * x - lastControl[0], 2 * y - lastControl[1]] : [x, y];
        quad([x, y], p1, [args[0] + ox, args[1] + oy]);
        control = p1;
        break;
      }
      case "A":
        arc(args[0], args[1], args[2], args[3], args[4], args[5] + ox, args[6] + oy);
        break;
      case "Z":
        begin();
        current.points.push([startX, startY]);
        current.closed = true;
        x = startX;
        y = startY;
        current = null;
        break;
    }
    lastControl = control;
    lastType = upper === "S" ? "C" : upper === "T" ? "Q" : upper;
  }
  return subpaths.filter((sub) => sub.points.length > 1);
}

// ---------------------------------------------------------------- the wobble

function resample(points, spacing) {
  const lengths = [0];
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1], [bx, by] = points[i];
    lengths.push(lengths[i - 1] + Math.hypot(bx - ax, by - ay));
  }
  const total = lengths.at(-1);
  const count = Math.max(2, Math.ceil(total / spacing) + 1);
  const result = [];
  let segment = 1;
  for (let n = 0; n < count; n++) {
    const target = (total * n) / (count - 1);
    while (segment < points.length - 1 && lengths[segment] < target) segment++;
    const a = points[segment - 1], b = points[segment];
    const span = lengths[segment] - lengths[segment - 1] || 1;
    const t = Math.min(1, Math.max(0, (target - lengths[segment - 1]) / span));
    result.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return { points: result, length: total };
}

// Smooth noise along the line: a sum of two slow sine waves. For closed shapes
// the waves fit a whole number of times around, so the start and end agree.
function wobble(random, length, size, closed) {
  const waves = [0.55, 0.25].map((share) => {
    let wavelength = size * (0.25 + random() * 0.35) * (share > 0.5 ? 1 : 0.5);
    if (closed) wavelength = length / Math.max(1, Math.round(length / wavelength));
    return { share, wavelength, phase: random() * Math.PI * 2 };
  });
  return (s) =>
    waves.reduce(
      (sum, wave) => sum + wave.share * Math.sin((2 * Math.PI * s) / wave.wavelength + wave.phase),
      0,
    );
}

function normals(points, closed) {
  return points.map((_, i) => {
    const last = points.length - 1;
    const prev = points[i > 0 ? i - 1 : closed ? last - 1 : 0];
    const next = points[i < last ? i + 1 : closed ? 1 : last];
    const tx = next[0] - prev[0], ty = next[1] - prev[1];
    const len = Math.hypot(tx, ty) || 1;
    return [-ty / len, tx / len];
  });
}

function isClosed({ points, closed }, size) {
  const [ax, ay] = points[0], [bx, by] = points.at(-1);
  return closed || Math.hypot(bx - ax, by - ay) < size * 0.002;
}

// A filled outline: wobble it, keep it closed so holes stay holes.
function sketchFill(sub, ctx) {
  const closed = isClosed(sub, ctx.size);
  const { points, length } = resample(sub.points, ctx.spacing);
  const noise = wobble(ctx.random, length, ctx.size, closed);
  const amplitude = ctx.amplitude * 0.8;
  const n = normals(points, closed);
  const step = length / (points.length - 1);
  const moved = points.map(([px, py], i) => {
    const offset = noise(i * step) * amplitude;
    return [px + n[i][0] * offset, py + n[i][1] * offset];
  });
  if (closed) moved.pop();
  return { points: moved, closed: true };
}

// A stroked line: wobble it and let it overshoot its ends a little. A closed
// shape is drawn as one loop that runs past its start and lands slightly off.
function sketchStroke(sub, ctx) {
  const { random, size, amplitude } = ctx;
  // Dots and tiny ticks stay as they are; a wobble would only smear them.
  if (resample(sub.points, ctx.spacing).length < size * 0.04)
    return { points: sub.points, closed: false };
  const closed = isClosed(sub, size);
  let source = sub.points;
  if (closed) {
    // Start somewhere random on the loop and go round once and a bit.
    const ring = source.slice(0, -1);
    const start = Math.floor(random() * ring.length);
    const ordered = [...ring.slice(start), ...ring.slice(0, start)];
    const extra = Math.ceil(ring.length * (0.06 + random() * 0.08));
    source = [...ordered, ...ordered.slice(0, extra + 1)];
  }
  const { points, length } = resample(source, ctx.spacing);
  const noise = wobble(random, length, size, false);
  const n = normals(points, false);
  const step = length / (points.length - 1);
  // A loop drifts outwards as it goes round so its two ends do not coincide.
  const drift = closed ? (random() < 0.5 ? -1 : 1) * amplitude * (0.9 + random() * 0.6) : 0;
  const moved = points.map(([px, py], i) => {
    const t = i / (points.length - 1);
    const offset = noise(i * step) * amplitude + drift * t;
    return [px + n[i][0] * offset, py + n[i][1] * offset];
  });
  if (!closed && moved.length > 1) {
    const overshoot = (end, inner) => {
      const [ex, ey] = moved[end], [ix, iy] = moved[inner];
      const len = Math.hypot(ex - ix, ey - iy) || 1;
      const reach = size * (0.004 + random() * 0.012);
      moved[end] = [ex + ((ex - ix) / len) * reach, ey + ((ey - iy) / len) * reach];
    };
    overshoot(0, 1);
    overshoot(moved.length - 1, moved.length - 2);
  }
  return { points: moved, closed: false };
}

// ---------------------------------------------------------------- output

function writePath(subpaths, decimals) {
  const factor = 10 ** decimals;
  const round = (v) => Math.round(v * factor);
  const format = (v) => {
    const fixed = (v / factor).toFixed(decimals);
    const text = decimals ? fixed.replace(/\.?0+$/, "") || "0" : fixed;
    return text.replace(/^(-?)0\./, "$1.");
  };
  let out = "";
  const append = (command, values) => {
    let chunk = command;
    let previous = "";
    for (const v of values) {
      const text = format(v);
      // No separator needed before a minus sign, or before ".5" when the
      // previous number already has a decimal point.
      const glued = !previous || text.startsWith("-") || (text.startsWith(".") && previous.includes("."));
      chunk += (glued ? "" : " ") + text;
      previous = text;
    }
    out += chunk;
  };
  for (const { points, closed } of subpaths) {
    let [px, py] = points[0].map(round);
    append("M", [px, py]);
    const deltas = [];
    for (const point of points.slice(1)) {
      const [qx, qy] = point.map(round);
      if (qx === px && qy === py) continue;
      deltas.push(qx - px, qy - py);
      px = qx;
      py = qy;
    }
    // A dot (like a wheel hub) is a zero-length line drawn with round caps.
    append("l", deltas.length ? deltas : [0, 0]);
    if (closed) out += "z";
  }
  return out;
}

// ---------------------------------------------------------------- SVG markup

function parseAttributes(text) {
  return Object.fromEntries([...text.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
}

function writeAttributes(attributes) {
  return Object.entries(attributes)
    .map(([key, value]) => ` ${key}="${value}"`)
    .join("");
}

function shapeToPath(tag, a) {
  const n = (key, fallback = 0) => (a[key] === undefined ? fallback : Number(a[key]));
  if (tag === "path") return a.d;
  if (tag === "circle" || tag === "ellipse") {
    const cx = n("cx"), cy = n("cy");
    const rx = tag === "circle" ? n("r") : n("rx"), ry = tag === "circle" ? n("r") : n("ry");
    return `M${cx - rx} ${cy}a${rx} ${ry} 0 1 0 ${2 * rx} 0a${rx} ${ry} 0 1 0 ${-2 * rx} 0z`;
  }
  if (tag === "rect") {
    const x = n("x"), y = n("y"), w = n("width"), h = n("height");
    const r = Math.min(n("rx", n("ry")), w / 2, h / 2);
    if (!r) return `M${x} ${y}h${w}v${h}h${-w}z`;
    return (
      `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}` +
      `h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}z`
    );
  }
  if (tag === "line") return `M${n("x1")} ${n("y1")}L${n("x2")} ${n("y2")}`;
  if (tag === "polyline" || tag === "polygon")
    return `M${a.points}${tag === "polygon" ? "z" : ""}`;
  return null;
}

const SHAPES = new Set(["path", "circle", "ellipse", "rect", "line", "polyline", "polygon"]);
const GEOMETRY = ["d", "cx", "cy", "r", "rx", "ry", "x", "y", "width", "height", "x1", "y1", "x2", "y2", "points"];

export function handDraw(id, viewBox, body) {
  const [, , width, height] = viewBox.split(/\s+/).map(Number);
  const size = Math.max(width, height);
  const ctx = {
    random: seededRandom(id),
    size,
    amplitude: size * 0.014,
    spacing: size / 55,
  };
  const decimals = Math.max(0, Math.ceil(-Math.log10(size / 200)));

  // Paint attributes inherited from enclosing <g> elements.
  const inherited = [{}];

  return body.replace(/<(\/?)(\w+)([^>]*?)(\/?)>/g, (tag, closing, name, rest, selfClosing) => {
    if (name === "g") {
      if (closing) inherited.pop();
      else if (!selfClosing) inherited.push({ ...inherited.at(-1), ...parseAttributes(rest) });
      return tag;
    }
    if (closing) return SHAPES.has(name) ? "" : tag;
    if (!SHAPES.has(name)) return tag;

    const own = parseAttributes(rest);
    const paint = { ...inherited.at(-1), ...own };
    const d = shapeToPath(name, own);
    const stroked = paint.stroke && paint.stroke !== "none";
    const filled = paint.fill !== "none";
    const subpaths = flatten(d);

    const attributes = Object.fromEntries(
      Object.entries(own).filter(([key]) => !GEOMETRY.includes(key)),
    );
    // Shapes are closed by their outline, not by element type.
    const element = (pathData, extra = {}) =>
      `<path${writeAttributes({ ...attributes, ...extra })} d="${pathData}"/>`;

    if (!stroked) return element(writePath(subpaths.map((s) => sketchFill(s, ctx)), decimals));

    // Ink a stroked line twice, the second pass a little thinner and fainter.
    const first = writePath(subpaths.map((s) => sketchStroke(s, ctx)), decimals);
    const second = writePath(subpaths.map((s) => sketchStroke(s, ctx)), decimals);
    const strokeWidth = Number(paint["stroke-width"] ?? 1);
    const round = { "stroke-linecap": "round", "stroke-linejoin": "round" };
    // A shape both filled and stroked keeps its fill underneath the sketch.
    const fillLayer = filled
      ? element(writePath(subpaths.map((s) => sketchFill(s, ctx)), decimals), { stroke: "none" })
      : "";
    return (
      fillLayer +
      element(first, { ...round, fill: "none" }) +
      element(second, {
        ...round,
        fill: "none",
        "stroke-width": String(+(strokeWidth * 0.55).toFixed(3)),
        "stroke-opacity": ".7",
      })
    );
  });
}
