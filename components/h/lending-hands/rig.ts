/**
 * Code-drawn lending scene: two articulated SVG hands and a banknote.
 *
 * Everything is a pure function of time: `scene.render(t)` poses every joint for
 * second `t` of the sequence, so the component only has to drive a clock.
 * Coordinates live in a 2000 × 1000 "stage" (the old full-bleed hand frames were 2:1),
 * and `scene.resize()` picks the window onto that stage for the current viewport.
 *
 * Both hands share one anatomical rig (wrist at the origin, pointing along +x,
 * back of the hand on −y, thumb and palm on +y). The lender's is turned so we see
 * the back of the hand; the borrower's is turned palm-up to receive.
 */

const NS = "http://www.w3.org/2000/svg";

type Attrs = Record<string, string | number>;
type Pt = [number, number];
type Angles = [number, number, number];
/** Affine matrix [a, b, c, d, e, f], same layout as SVG `matrix()`. */
type Mat = [number, number, number, number, number, number];

function make<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attrs: Attrs,
  parent?: Element,
): SVGElementTagNameMap[K] {
  const node = document.createElementNS(NS, tag);
  for (const key in attrs) node.setAttribute(key, String(attrs[key]));
  parent?.appendChild(node);
  return node;
}

/* ───────────────────────── math ───────────────────────── */

const DEG = Math.PI / 180;
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const span = (t: number, a: number, b: number) => clamp01((t - a) / (b - a));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** Minimum-jerk profile: the bell-shaped velocity curve of a natural human reach. */
const reach = (x: number) => x * x * x * (10 + x * (-15 + 6 * x));
const easeOut = (x: number) => 1 - (1 - x) ** 3;
const easeInOut = (x: number) =>
  x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2;
/** Damped wobble that starts and ends at 0: follow-through after a move lands. */
const settle = (x: number, freq = 9, decay = 4.2) =>
  x <= 0 ? 0 : Math.exp(-decay * x) * Math.sin(freq * x);

const mul = (m: Mat, n: Mat): Mat => [
  m[0] * n[0] + m[2] * n[1],
  m[1] * n[0] + m[3] * n[1],
  m[0] * n[2] + m[2] * n[3],
  m[1] * n[2] + m[3] * n[3],
  m[0] * n[4] + m[2] * n[5] + m[4],
  m[1] * n[4] + m[3] * n[5] + m[5],
];
const apply = (m: Mat, [x, y]: Pt): Pt => [
  m[0] * x + m[2] * y + m[4],
  m[1] * x + m[3] * y + m[5],
];
const invert = (m: Mat): Mat => {
  const det = m[0] * m[3] - m[1] * m[2];
  return [
    m[3] / det,
    -m[1] / det,
    -m[2] / det,
    m[0] / det,
    (m[2] * m[5] - m[3] * m[4]) / det,
    (m[1] * m[4] - m[0] * m[5]) / det,
  ];
};
const translate = (x: number, y: number): Mat => [1, 0, 0, 1, x, y];
const rotate = (deg: number): Mat => {
  const c = Math.cos(deg * DEG);
  const s = Math.sin(deg * DEG);
  return [c, s, -s, c, 0, 0];
};
const scale = (s: number): Mat => [s, 0, 0, s, 0, 0];
const chain = (...ms: Mat[]) => ms.reduce(mul);
/** Rotate by `deg` about point `p`. */
const about = (p: Pt, deg: number) =>
  chain(translate(p[0], p[1]), rotate(deg), translate(-p[0], -p[1]));
const blend = (a: Mat, b: Mat, k: number) =>
  a.map((v, i) => lerp(v, b[i], k)) as Mat;
const fmt = (v: number) => (Math.abs(v) < 1e-4 ? "0" : String(+v.toFixed(3)));
const css = (m: Mat) => `matrix(${m.map(fmt).join(" ")})`;
const jointCss = (x: number, y: number, deg: number) =>
  `translate(${fmt(x)} ${fmt(y)}) rotate(${fmt(deg)})`;

/* ───────────────────────── palette ───────────────────────── */

/**
 * Skin ramps, nearest digit first, each [highlight, light, mid, shade, core].
 * Warm peach tones matched to the site's previous hand art.
 */
const SKIN: string[][] = [
  ["#ffe4d1", "#fdc6a4", "#f3a67f", "#df8a62", "#c66f4c"],
  ["#fcd7be", "#f7b893", "#eb9a73", "#d47e58", "#ba6646"],
  ["#f6c9ac", "#eeaa86", "#df8e68", "#c7734f", "#ab5b3f"],
  ["#eebb9c", "#e49d79", "#d1815c", "#b86847", "#9c5239"],
];

/* ───────────────────────── geometry ───────────────────────── */

/** Tapered phalanx along +x: back of the finger on −y, a fleshy pad on +y. */
function phalanx(len: number, ra: number, rb: number) {
  return [
    `M0 ${-ra}`,
    `C${len * 0.35} ${-ra * 1.03} ${len * 0.7} ${-rb * 1.05} ${len} ${-rb}`,
    `A${rb} ${rb} 0 0 1 ${len} ${rb}`,
    `C${len * 0.66} ${rb * 1.22} ${len * 0.3} ${ra * 1.2} 0 ${ra}`,
    `A${ra} ${ra} 0 0 1 0 ${-ra}Z`,
  ].join("");
}

/** Last phalanx: a slightly squared, padded fingertip. */
function fingertip(len: number, ra: number, rb: number) {
  return [
    `M0 ${-ra}`,
    `C${len * 0.4} ${-ra * 1.02} ${len * 0.78} ${-rb * 1.04} ${len} ${-rb * 0.98}`,
    `C${len + rb * 0.72} ${-rb * 0.94} ${len + rb * 1.08} ${-rb * 0.3} ${len + rb * 1.02} ${rb * 0.18}`,
    `C${len + rb * 0.94} ${rb * 0.86} ${len + rb * 0.32} ${rb * 1.16} ${len - rb * 0.3} ${rb * 1.1}`,
    `C${len * 0.55} ${rb * 1.16} ${len * 0.25} ${ra * 1.14} 0 ${ra}`,
    `A${ra} ${ra} 0 0 1 0 ${-ra}Z`,
  ].join("");
}

/** The nail sits on the back of the fingertip, seen almost edge-on. */
function nail(len: number, rb: number) {
  return [
    `M${len - rb * 0.95} ${-rb * 0.97}`,
    `C${len + rb * 0.05} ${-rb * 1.08} ${len + rb * 0.78} ${-rb * 0.92} ${len + rb * 0.92} ${-rb * 0.3}`,
    `C${len + rb * 0.62} ${-rb * 0.4} ${len - rb * 0.2} ${-rb * 0.52} ${len - rb * 0.95} ${-rb * 0.6}Z`,
  ].join("");
}

/** A streak of specular light along the lit side of a segment. */
function sheen(len: number, ra: number, rb: number, side: number) {
  const y0 = side * ra * 0.6;
  const y1 = side * rb * 0.6;
  const lift = side * 0.16;
  return `M${len * 0.14} ${y0}C${len * 0.4} ${y0 + ra * lift} ${len * 0.75} ${y1 + rb * lift} ${len * 0.9} ${y1}`;
}

/* ───────────────────────── rig ───────────────────────── */

type DigitSpec = {
  base: Pt;
  len: [number, number, number];
  rad: [number, number, number, number];
  /** 0 = nearest the viewer; further digits use darker ramps. */
  depth: number;
};

/** Forward kinematics: matrix of the fingertip segment's frame, hand-local. */
function digitFrame(d: DigitSpec, a: Angles): Mat {
  return chain(
    translate(d.base[0], d.base[1]),
    rotate(a[0]),
    translate(d.len[0], 0),
    rotate(a[1]),
    translate(d.len[1], 0),
    rotate(a[2]),
  );
}
/** Centre of the fingertip pad, hand-local. */
const padOf = (d: DigitSpec, a: Angles) =>
  apply(digitFrame(d, a), [d.len[2] * 0.62, d.rad[3] * 0.35]);

type Ids = {
  skin: string[];
  palm: string;
  sleeve: string;
};

class Digit {
  private joints: SVGGElement[] = [];
  angles: Angles = [0, 0, 0];

  constructor(
    parent: Element,
    readonly spec: DigitSpec,
    ids: Ids,
    nailFill: string,
    light: number,
    /** For the thumb: the fleshy mound at its base travels with the metacarpal. */
    mound?: string,
  ) {
    const { len, rad, depth } = spec;
    const ramp = SKIN[depth];
    const fill = `url(#${ids.skin[depth]})`;
    let host: Element = parent;
    for (let i = 0; i < 3; i++) {
      const g = make("g", {}, host);
      this.joints.push(g);
      const ra = rad[i];
      const rb = rad[i + 1];
      const last = i === 2;
      make(
        "path",
        { d: last ? fingertip(len[i], ra, rb) : phalanx(len[i], ra, rb), fill },
        g,
      );
      if (i === 0 && mound) {
        make(
          "ellipse",
          {
            cx: len[0] * 0.26,
            cy: ra * 0.12,
            rx: len[0] * 0.62,
            ry: ra * 1.18,
            fill: mound,
          },
          g,
        );
      }
      if (i > 0) {
        // Skin creases across the knuckle we just bent over.
        for (const k of [-0.15, 0.1]) {
          make(
            "path",
            {
              d: `M${ra * k} ${-ra * 0.92}Q${ra * (k + 0.28)} ${-ra * 0.55} ${ra * k} ${-ra * 0.2}`,
              fill: "none",
              stroke: ramp[4],
              "stroke-opacity": 0.28,
              "stroke-width": 1,
              "stroke-linecap": "round",
            },
            g,
          );
        }
      }
      const glow = i === 0 && mound ? 0 : depth === 0 ? 1 : 0.75 - depth * 0.12;
      make(
        "path",
        {
          d: sheen(len[i], ra, rb, -light),
          fill: "none",
          stroke: "#fff4ec",
          "stroke-opacity": 0.16 * glow,
          "stroke-width": ra * 0.62,
          "stroke-linecap": "round",
        },
        g,
      );
      make(
        "path",
        {
          d: sheen(len[i], ra, rb, -light),
          fill: "none",
          stroke: "#fff8f3",
          "stroke-opacity": 0.26 * glow,
          "stroke-width": ra * 0.2,
          "stroke-linecap": "round",
        },
        g,
      );
      if (last) {
        make("path", { d: nail(len[i], rb), fill: nailFill }, g);
        make(
          "path",
          {
            d: `M${len[i] - rb * 0.55} ${-rb * 0.86}Q${len[i] + rb * 0.25} ${-rb * 0.94} ${len[i] + rb * 0.62} ${-rb * 0.6}`,
            fill: "none",
            stroke: "#ffffff",
            "stroke-opacity": 0.75,
            "stroke-width": 1.3,
            "stroke-linecap": "round",
          },
          g,
        );
      }
      host = g;
    }
  }

  set(a: Angles) {
    this.angles = a;
    const { base, len } = this.spec;
    this.joints[0].setAttribute("transform", jointCss(base[0], base[1], a[0]));
    this.joints[1].setAttribute("transform", jointCss(len[0], 0, a[1]));
    this.joints[2].setAttribute("transform", jointCss(len[1], 0, a[2]));
  }

  pad() {
    return padOf(this.spec, this.angles);
  }
}

/* Anatomy, hand-local: 1 cm ≈ 18 units, wrist crease at x = 0, knuckles at x ≈ 180. */
const PALM = [
  "M-24 -54",
  "C30 -64 100 -68 150 -60",
  "C177 -56 195 -41 198 -18",
  "C200 4 190 20 171 28",
  "C138 42 100 54 60 59",
  "C26 63 0 61 -24 55Z",
].join("");
const PALM_SHADE =
  "M14 46C66 46 124 38 172 26C154 46 108 58 60 62C32 64 8 61 -8 57Z";
const KNUCKLES = "M34 -56C76 -62 122 -62 156 -54";
const FINGERS: DigitSpec[] = [
  { base: [182, -2], len: [70, 41, 30], rad: [16, 14, 12.4, 11.2], depth: 0 },
  { base: [180, -20], len: [78, 47, 32], rad: [16.4, 14.4, 12.8, 11.5], depth: 1 },
  { base: [170, -37], len: [72, 44, 31], rad: [15.4, 13.6, 12, 10.8], depth: 2 },
  { base: [154, -50], len: [58, 33, 28], rad: [13.4, 11.8, 10.4, 9.4], depth: 3 },
];
const THUMB: DigitSpec = {
  base: [34, 28],
  len: [80, 54, 40],
  rad: [27, 18.6, 16, 14.4],
  depth: 0,
};

type Pose = { fingers: Angles[]; thumb: Angles };

class Hand {
  back: SVGGElement;
  front: SVGGElement;
  shadow: SVGGElement;
  fingers: Digit[];
  thumb: Digit;

  constructor(
    layers: { shadow: Element; back: Element; front: Element },
    ids: Ids,
    shared: { shadow: string; nail: string; cuff: string; knuckle: string },
    /** −1: light falls on the back of the hand (−y); +1: on the palm side. */
    light: number,
    sleeve: "suit" | "shirt",
  ) {
    this.shadow = make("g", {}, layers.shadow);
    make(
      "ellipse",
      { cx: -300, cy: 0, rx: 640, ry: 115, fill: `url(#${shared.shadow})` },
      this.shadow,
    );
    make(
      "ellipse",
      { cx: 150, cy: 6, rx: 200, ry: 100, fill: `url(#${shared.shadow})` },
      this.shadow,
    );

    this.back = make("g", {}, layers.back);
    this.front = make("g", {}, layers.front);
    const nailFill = `url(#${shared.nail})`;

    // Far fingers first so nearer ones overlap them; the palm covers their roots.
    const fingerLayer = make("g", {}, this.back);
    this.fingers = [...FINGERS]
      .reverse()
      .map((f) => new Digit(fingerLayer, f, ids, nailFill, light))
      .reverse();

    make("path", { d: PALM, fill: `url(#${ids.palm})` }, this.back);
    make(
      "path",
      { d: PALM_SHADE, fill: SKIN[1][4], "fill-opacity": light < 0 ? 0.18 : 0.06 },
      this.back,
    );
    // Tendon/knuckle highlight on the back of the hand.
    make(
      "path",
      {
        d: KNUCKLES,
        fill: "none",
        stroke: "#fff3ea",
        "stroke-opacity": light < 0 ? 0.3 : 0.1,
        "stroke-width": 12,
        "stroke-linecap": "round",
      },
      this.back,
    );
    // Soft light catching each knuckle.
    for (const [x, y, r] of [
      [184, -10, 10],
      [180, -28, 10],
      [168, -44, 9],
      [152, -55, 8],
    ]) {
      make(
        "ellipse",
        {
          cx: x,
          cy: y,
          rx: r * 1.6,
          ry: r * 1.2,
          fill: `url(#${shared.knuckle})`,
          opacity: light < 0 ? 0.9 : 0.35,
        },
        this.back,
      );
    }

    const hi = light < 0 ? -1 : 1;
    if (sleeve === "suit") {
      make(
        "path",
        {
          d: "M-76 -55C-42 -59 -14 -57 6 -51C17 -30 19 30 6 51C-14 57 -42 59 -76 55Z",
          fill: `url(#${shared.cuff})`,
        },
        this.back,
      );
      make(
        "ellipse",
        { cx: 4, cy: 0, rx: 9, ry: 50, fill: "#c3c7e6", "fill-opacity": 0.75 },
        this.back,
      );
      make(
        "path",
        {
          d: "M-1500 -98L-60 -76C-35 -73 -22 -40 -22 0C-22 40 -35 73 -60 76L-1500 98Z",
          fill: `url(#${ids.sleeve})`,
        },
        this.back,
      );
      make(
        "path",
        {
          d: "M-63 -71C-41 -67 -30 -36 -30 0C-30 36 -41 67 -63 71",
          fill: "none",
          stroke: "#6b98ff",
          "stroke-opacity": 0.5,
          "stroke-width": 3,
          "stroke-linecap": "round",
        },
        this.back,
      );
      make(
        "path",
        {
          d: `M-1500 ${hi * 84}L-150 ${hi * 66}`,
          fill: "none",
          stroke: "#86b6ff",
          "stroke-opacity": 0.32,
          "stroke-width": 9,
          "stroke-linecap": "round",
        },
        this.back,
      );
    } else {
      make(
        "path",
        {
          d: "M-1500 -86L-42 -66C-23 -64 -12 -36 -12 0C-12 36 -23 64 -42 66L-1500 86Z",
          fill: `url(#${ids.sleeve})`,
        },
        this.back,
      );
      make(
        "path",
        {
          d: "M-108 -70C-94 -40 -94 40 -108 70",
          fill: "none",
          stroke: "#a39fd6",
          "stroke-opacity": 0.6,
          "stroke-width": 2.2,
        },
        this.back,
      );
      make(
        "path",
        {
          d: `M-1500 ${hi * 74}L-64 ${hi * 56}`,
          fill: "none",
          stroke: "#ffffff",
          "stroke-opacity": 0.8,
          "stroke-width": 9,
          "stroke-linecap": "round",
        },
        this.back,
      );
    }

    // The thumb and its mound sit in front of everything else in the hand.
    this.thumb = new Digit(this.front, THUMB, ids, nailFill, light, `url(#${ids.palm})`);
  }

  pose(p: Pose) {
    p.fingers.forEach((a, i) => this.fingers[i].set(a));
    this.thumb.set(p.thumb);
  }

  place(m: Mat, shadow: number, shadowOffset: Pt) {
    const t = css(m);
    this.back.setAttribute("transform", t);
    this.front.setAttribute("transform", t);
    this.shadow.setAttribute(
      "transform",
      css(mul(translate(shadowOffset[0], shadowOffset[1]), m)),
    );
    this.shadow.setAttribute("opacity", fmt(shadow));
  }
}

/* ───────────────────────── poses ───────────────────────── */

/** Point on the index finger: segment 0–2, fraction `k` along it. */
function indexPoint(a: Angles, seg: number, k: number): Pt {
  const d = FINGERS[0];
  const ms: Mat[] = [translate(d.base[0], d.base[1]), rotate(a[0])];
  for (let i = 0; i < seg; i++) ms.push(translate(d.len[i], 0), rotate(a[i + 1]));
  return apply(chain(...ms), [d.len[seg] * k, 0]);
}

/** Bend the thumb so its pad lands on `target` (hand-local). */
function solveThumb(target: Pt): Angles {
  let best: Angles = [0, 0, 0];
  let bestErr = Infinity;
  for (let a0 = -50; a0 <= 60; a0 += 1) {
    for (let a1 = -10; a1 <= 50; a1 += 1) {
      const a: Angles = [a0, a1, a1 * 0.6];
      const p = padOf(THUMB, a);
      // Among poses that reach, prefer the straighter thumb.
      const err = Math.hypot(p[0] - target[0], p[1] - target[1]) + Math.abs(a1) * 0.03;
      if (err < bestErr) {
        bestErr = err;
        best = a;
      }
    }
  }
  return best;
}

const mixPose = (a: Pose, b: Pose, k: number): Pose => ({
  fingers: a.fingers.map(
    (f, i) => f.map((v, j) => lerp(v, b.fingers[i][j], k)) as Angles,
  ),
  thumb: a.thumb.map((v, j) => lerp(v, b.thumb[j], k)) as Angles,
});
const nudge = (a: Angles, d: Angles) => a.map((v, i) => v + d[i]) as Angles;

function buildPoses() {
  // Lender: a key grip. The fingers curl into a loose fist, each a little more than
  // the last, and the thumb pad presses the note onto the side of the index finger.
  const gripFingers: Angles[] = [
    [46, 70, 36],
    [56, 78, 40],
    [63, 84, 42],
    [70, 86, 42],
  ];
  const lenderGrip: Pose = {
    fingers: gripFingers,
    thumb: solveThumb(indexPoint(gripFingers[0], 1, 0.4)),
  };
  // Letting go: the fist relaxes and the thumb lifts away.
  const lenderRelease: Pose = {
    fingers: [
      [38, 60, 32],
      [50, 72, 38],
      [58, 80, 40],
      [65, 82, 40],
    ],
    thumb: nudge(lenderGrip.thumb, [9, 7, 4]),
  };

  // Borrower: a tip-to-tip pinch, opened wide in anticipation first.
  const pinchFingers: Angles[] = [
    [26, 40, 22],
    [34, 52, 30],
    [42, 62, 34],
    [50, 68, 36],
  ];
  const borrowerPinch: Pose = {
    fingers: pinchFingers,
    thumb: solveThumb(padOf(FINGERS[0], pinchFingers[0])),
  };
  const borrowerOpen: Pose = {
    fingers: [
      [4, 8, 6],
      [10, 16, 10],
      [16, 24, 14],
      [22, 30, 16],
    ],
    thumb: nudge(borrowerPinch.thumb, [26, -8, -6]),
  };
  const borrowerReady: Pose = {
    fingers: [
      [12, 22, 12],
      [20, 34, 20],
      [28, 44, 26],
      [36, 52, 28],
    ],
    thumb: nudge(borrowerPinch.thumb, [20, -4, -4]),
  };
  return { lenderGrip, lenderRelease, borrowerOpen, borrowerReady, borrowerPinch };
}


/* ───────────────────────── banknote ───────────────────────── */

const NOTE_W = 290;
const NOTE_H = 128;
/** The gripped end of the note is near its origin; it extends along +x. */
const NOTE_X0 = -34;

function noteOutline(bend: number, inset = 0) {
  const x0 = NOTE_X0 + inset;
  const x1 = NOTE_X0 + NOTE_W - inset;
  const y0 = -NOTE_H / 2 + inset;
  const y1 = NOTE_H / 2 - inset;
  const mx = (x0 + x1) / 2;
  const r = Math.max(3, 8 - inset * 0.3);
  return [
    `M${x0 + r} ${y0}`,
    `Q${mx} ${fmt(y0 + bend * 2)} ${x1 - r} ${y0}`,
    `Q${x1} ${y0} ${x1} ${y0 + r}`,
    `L${x1} ${y1 - r}`,
    `Q${x1} ${y1} ${x1 - r} ${y1}`,
    `Q${mx} ${fmt(y1 + bend * 2)} ${x0 + r} ${y1}`,
    `Q${x0} ${y1} ${x0} ${y1 - r}`,
    `L${x0} ${y0 + r}`,
    `Q${x0} ${y0} ${x0 + r} ${y0}Z`,
  ].join("");
}

class Note {
  root: SVGGElement;
  private edge: SVGPathElement;
  private body: SVGPathElement;
  private face: SVGPathElement;
  private frame: SVGPathElement;
  private clip: SVGPathElement;
  private sheenBar: SVGRectElement;

  constructor(parent: Element, defs: Element, uid: string) {
    this.root = make("g", {}, parent);
    const clipId = `${uid}-note-clip`;
    const clip = make("clipPath", { id: clipId }, defs);
    this.clip = make("path", {}, clip);

    this.edge = make("path", { fill: "#2a9a3b", transform: "translate(3 6)" }, this.root);
    this.body = make("path", { fill: `url(#${uid}-note)` }, this.root);
    this.face = make("path", { fill: `url(#${uid}-note-face)` }, this.root);
    this.frame = make(
      "path",
      {
        fill: "none",
        stroke: "#4cc552",
        "stroke-width": 2.2,
        "stroke-dasharray": "1 5",
        "stroke-linecap": "round",
      },
      this.root,
    );
    const cx = NOTE_X0 + NOTE_W / 2;
    const motif = make("g", {}, this.root);
    make("circle", { cx, cy: 0, r: 38, fill: "#45c24c" }, motif);
    make(
      "circle",
      {
        cx,
        cy: 0,
        r: 30,
        fill: "none",
        stroke: "#93ea77",
        "stroke-opacity": 0.55,
        "stroke-width": 1.4,
      },
      motif,
    );
    // ₹
    make(
      "path",
      {
        d: `M${cx - 13} -17H${cx + 13}M${cx - 13} -7H${cx + 13}M${cx - 9} -17C${cx + 12} -17 ${cx + 12} 4 ${cx - 9} 4L${cx + 11} 20`,
        fill: "none",
        stroke: "#cbfba2",
        "stroke-width": 5.2,
        "stroke-linecap": "round",
        "stroke-linejoin": "round",
      },
      motif,
    );
    for (const dx of [-92, 92]) {
      make("circle", { cx: cx + dx, cy: 0, r: 11, fill: "#4cc552" }, motif);
    }
    this.sheenBar = make(
      "rect",
      { x: -40, y: -130, width: 80, height: 260, fill: `url(#${uid}-sheen)` },
      make("g", { "clip-path": `url(#${clipId})` }, this.root),
    );
  }

  render(m: Mat, bend: number, sheen: number) {
    this.root.setAttribute("transform", css(m));
    const outline = noteOutline(bend);
    this.edge.setAttribute("d", outline);
    this.body.setAttribute("d", outline);
    this.clip.setAttribute("d", outline);
    this.face.setAttribute("d", noteOutline(bend * 0.9, 13));
    this.frame.setAttribute("d", noteOutline(bend * 0.85, 19));
    const x = lerp(NOTE_X0 - 80, NOTE_X0 + NOTE_W + 80, sheen);
    this.sheenBar.setAttribute("transform", `translate(${fmt(x)} 0) rotate(20)`);
    this.sheenBar.setAttribute("opacity", sheen > 0 && sheen < 1 ? "1" : "0");
  }
}

/* ───────────────────────── scene ───────────────────────── */

export const STAGE_W = 2000;
export const STAGE_H = 1000;
/** Length of the intro in seconds; afterwards the scene only breathes. */
export const INTRO = 4.8;

type Layout = {
  viewBox: [number, number, number, number];
  lenderWrist: Pt;
  lenderAngle: number;
  borrowerAngle: number;
  noteAngle: number;
  size: number;
};

function layoutFor(width: number, height: number): Layout {
  const aspect = width / Math.max(1, height);
  if (aspect >= 0.85) {
    // Landscape: fit the stage's height and anchor it to the right edge, like the old
    // `object-position: right` frames; wider screens simply reveal more empty stage.
    const vw = STAGE_H * aspect;
    const x0 = STAGE_W - vw;
    // Squarer screens give the copy more of the width: shrink and shift the scene right.
    const fit = Math.min(1, Math.max(0.72, aspect / 1.6));
    return {
      viewBox: [x0, 0, vw, STAGE_H],
      lenderWrist: [Math.max(960, x0 + vw * 0.36), 200 + (1 - fit) * 90],
      lenderAngle: 24,
      borrowerAngle: 226,
      noteAngle: -12,
      size: 1.22 * fit,
    };
  }
  // Portrait: the headline owns the left column and the logo coin sits low on the
  // left, so the hand-off happens in the right column, the lender reaching straight down.
  const phone = aspect < 0.6;
  const vw = 1000;
  const vh = vw / aspect;
  const x0 = STAGE_W - vw;
  const y0 = STAGE_H - vh;
  return {
    viewBox: [x0, y0, vw, vh],
    lenderWrist: [x0 + vw * (phone ? 0.7 : 0.7), y0 + vh * (phone ? 0.25 : 0.29)],
    lenderAngle: 100,
    borrowerAngle: 236,
    noteAngle: -8,
    size: phone ? 1.16 : 0.92,
  };
}

export type LendingScene = {
  render(t: number): void;
  resize(width: number, height: number): void;
};

export function createLendingScene(svg: SVGSVGElement, uid: string): LendingScene {
  const id = (name: string) => `${uid}-${name}`;

  svg.replaceChildren();
  const defs = make("defs", {}, svg);
  type Stop = [number, string, number?];
  const gradient = (
    kind: "linearGradient" | "radialGradient",
    name: string,
    stops: Stop[],
    attrs: Attrs,
  ) => {
    const g = make(kind, { id: name, ...attrs }, defs);
    for (const [o, c, a] of stops) {
      make("stop", { offset: o, "stop-color": c, "stop-opacity": a ?? 1 }, g);
    }
  };
  /** Vertical (in the shape's own frame) gradient, lit from −y or +y. */
  const across = (name: string, stops: Stop[], light: number) =>
    gradient("linearGradient", name, stops, {
      x1: 0,
      x2: 0,
      y1: light < 0 ? 0 : 1,
      y2: light < 0 ? 1 : 0,
    });

  const handIds = (tag: string, light: number, sleeve: Stop[]): Ids => {
    const ids: Ids = {
      skin: SKIN.map((_, i) => id(`${tag}-skin${i}`)),
      palm: id(`${tag}-palm`),
      sleeve: id(`${tag}-sleeve`),
    };
    SKIN.forEach((ramp, i) =>
      across(
        ids.skin[i],
        [
          [0, ramp[1]],
          [0.18, ramp[0]],
          [0.52, ramp[2]],
          [0.84, ramp[3]],
          [1, ramp[4]],
        ],
        light,
      ),
    );
    gradient(
      "radialGradient",
      ids.palm,
      [
        [0, "#ffe2cd"],
        [0.4, "#fabb95"],
        [0.8, "#ea9b74"],
        [1, "#d2815c"],
      ],
      { cx: 0.48, cy: light < 0 ? 0.28 : 0.72, r: 0.8 },
    );
    across(ids.sleeve, sleeve, light);
    return ids;
  };

  const lenderIds = handIds(
    "l",
    -1,
    [
      [0, "#4a8ff2"],
      [0.2, "#2a5fcf"],
      [0.58, "#183c9c"],
      [0.9, "#132870"],
      [1, "#2b30b0"],
    ],
  );
  const borrowerIds = handIds(
    "b",
    1,
    [
      [0, "#ffffff"],
      [0.32, "#efeefb"],
      [0.76, "#d4d1f1"],
      [1, "#b2ade0"],
    ],
  );
  const shared = {
    shadow: id("shadow"),
    nail: id("nail"),
    cuff: id("cuff"),
    knuckle: id("knuckle"),
  };
  gradient(
    "radialGradient",
    shared.knuckle,
    [
      [0, "#fff3ea", 0.5],
      [1, "#fff3ea", 0],
    ],
    {},
  );
  gradient(
    "radialGradient",
    shared.shadow,
    [
      [0, "#0b1e4f", 0.24],
      [0.55, "#0b1e4f", 0.09],
      [1, "#0b1e4f", 0],
    ],
    {},
  );
  gradient(
    "linearGradient",
    shared.nail,
    [
      [0, "#fff3ec"],
      [1, "#f1bfaa"],
    ],
    { x1: 0, y1: 0, x2: 0, y2: 1 },
  );
  gradient(
    "linearGradient",
    shared.cuff,
    [
      [0, "#ffffff"],
      [0.45, "#eef0fb"],
      [1, "#bcc0e7"],
    ],
    { x1: 0, y1: 0, x2: 0, y2: 1 },
  );
  gradient(
    "linearGradient",
    id("note"),
    [
      [0, "#6bdc5d"],
      [1, "#3bb846"],
    ],
    { x1: 0, y1: 0, x2: 1, y2: 1 },
  );
  gradient(
    "linearGradient",
    id("note-face"),
    [
      [0, "#c6fa9c"],
      [0.5, "#a8f07f"],
      [1, "#88e267"],
    ],
    { x1: 0, y1: 0, x2: 1, y2: 1 },
  );
  gradient(
    "linearGradient",
    id("sheen"),
    [
      [0, "#ffffff", 0],
      [0.5, "#ffffff", 0.6],
      [1, "#ffffff", 0],
    ],
    { x1: 0, y1: 0, x2: 1, y2: 0 },
  );
  gradient(
    "radialGradient",
    id("bloom"),
    [
      [0, "#ffffff", 0.9],
      [0.16, "#cdeeff", 0.6],
      [0.5, "#64b8ff", 0.18],
      [1, "#3a8dff", 0],
    ],
    {},
  );
  gradient(
    "radialGradient",
    id("press"),
    [
      [0, "#4a2412", 0.32],
      [1, "#4a2412", 0],
    ],
    {},
  );

  // Paint order: the note slips between the borrower's fingers and thumb, and sits
  // behind the whole lender hand, so each grip reads as holding it.
  const camera = make("g", {}, svg);
  const shadows = make("g", {}, camera);
  const borrowerBack = make("g", {}, camera);
  const noteLayer = make("g", {}, camera);
  const lenderBack = make("g", {}, camera);
  const lenderFront = make("g", {}, camera);
  const borrowerFront = make("g", {}, camera);
  const fx = make("g", {}, camera);

  const borrower = new Hand(
    { shadow: shadows, back: borrowerBack, front: borrowerFront },
    borrowerIds,
    shared,
    1,
    "shirt",
  );
  const lender = new Hand(
    { shadow: shadows, back: lenderBack, front: lenderFront },
    lenderIds,
    shared,
    -1,
    "suit",
  );
  const note = new Note(noteLayer, defs, uid);
  const pressL = make("ellipse", { rx: 22, ry: 13, fill: `url(#${id("press")})` }, noteLayer);
  const pressB = make("ellipse", { rx: 22, ry: 13, fill: `url(#${id("press")})` }, noteLayer);

  const bloom = make("circle", { r: 1, fill: `url(#${id("bloom")})` }, fx);
  const rings = [0, 0.14].map((delay, i) => ({
    delay,
    el: make(
      "circle",
      {
        r: 1,
        fill: "none",
        stroke: i ? "#ffffff" : "#9fd6ff",
        "stroke-width": i ? 1 : 1.6,
      },
      fx,
    ),
  }));

  const poses = buildPoses();
  const lenderGrip = padOf(THUMB, poses.lenderGrip.thumb);
  const borrowerGrip = padOf(THUMB, poses.borrowerPinch.thumb);
  /** Where the borrower pinches, in note coordinates (near the far end). */
  const FAR_END: Pt = [NOTE_X0 + NOTE_W - 24, 10];
  /** Where the lender holds the note: thumb on the near corner. */
  const noteInGrip = (angle: number) =>
    chain(translate(lenderGrip[0], lenderGrip[1]), rotate(angle), translate(-4, -18));

  let layout = layoutFor(STAGE_W, STAGE_H);

  const HANDOFF = 3.2;
  const flutterAt = (t: number) =>
    Math.sin(t * 2.3) * 2.2 + Math.sin(t * 3.7 + 0.6) * 1 + 5 * settle(t - 2.3, 8, 3);

  function render(t: number) {
    const L = layout;
    const s = L.size;
    const idle = clamp01((t - 3.8) / 1.2);
    const breathe = Math.sin((t - 3.8) * 1.1) * idle;
    const breathe2 = Math.sin((t - 3.8) * 0.85 + 1.3) * idle;

    /* Lender: a natural reach from above, a small overshoot in the wrist, then release. */
    const inL = reach(span(t, 0, 2.5));
    const releaseK = easeInOut(span(t, 3.3, 3.9));
    const retreatK = easeInOut(span(t, 3.35, 4.6));
    const lAngleAt = (time: number, k: number, retreat: number, b: number) =>
      L.lenderAngle - 10 * (1 - k) + 2.4 * settle(time - 2.1, 7, 3.4) - 4 * retreat + 0.8 * b;
    const lDir: Pt = [Math.cos(L.lenderAngle * DEG), Math.sin(L.lenderAngle * DEG)];
    // The hand arrives from higher up than the arm points, as a reach from the
    // shoulder does, which keeps it from sweeping across the copy and the nav.
    const entry = (L.lenderAngle + 34 * (1 - inL)) * DEG + 30 * DEG;
    const lIn = 820 * (1 - inL);
    const lReach = -38 * retreatK + 5 * breathe;
    const lM = chain(
      translate(
        L.lenderWrist[0] - Math.cos(entry) * lIn + lDir[0] * lReach,
        L.lenderWrist[1] - Math.sin(entry) * lIn + lDir[1] * lReach - 6 * breathe2,
      ),
      rotate(lAngleAt(t, inL, retreatK, breathe)),
      scale(s),
    );
    // Secondary motion: the grip tightens a touch as the arm decelerates.
    const squeeze = 0.35 * settle(t - 1.9, 6, 3);
    lender.pose(
      mixPose(
        mixPose(poses.lenderGrip, poses.lenderRelease, -squeeze),
        poses.lenderRelease,
        releaseK,
      ),
    );
    lender.place(lM, 0.9 * easeOut(span(t, 0.2, 2.2)), [-30, 46]);

    /* Note, while the lender holds it. */
    const flutter = flutterAt(t);
    const lenderNote = mul(lM, noteInGrip(L.noteAngle + flutter * 0.22));

    /* Borrower: solve the wrist so the closed pinch lands on the note's far end. */
    const lRest = chain(
      translate(L.lenderWrist[0], L.lenderWrist[1]),
      rotate(lAngleAt(HANDOFF, 1, 0, 0)),
      scale(s),
    );
    const noteRest = mul(lRest, noteInGrip(L.noteAngle + flutterAt(HANDOFF) * 0.22));
    const contact = apply(noteRest, FAR_END);
    const bBase = chain(rotate(L.borrowerAngle), scale(s));
    const gripOffset = apply(bBase, borrowerGrip);
    const bWrist: Pt = [contact[0] - gripOffset[0], contact[1] - gripOffset[1]];
    const bDir: Pt = [Math.cos(L.borrowerAngle * DEG), Math.sin(L.borrowerAngle * DEG)];

    const borrowerAt = (time: number, b: number, b2: number) => {
      const k = reach(span(time, 0.3, 2.85));
      const pinch = easeInOut(span(time, 2.65, HANDOFF));
      const back = easeInOut(span(time, 3.35, 4.6));
      const along = -760 * (1 - k) + 10 * pinch * (1 - back) - 60 * back - 4 * b2;
      const turn = 9 * (1 - k) - 1.8 * settle(time - 2.4, 7, 3.2) + 6 * back - 0.7 * b;
      return chain(
        translate(bDir[0] * along, bDir[1] * along + 5 * b),
        about(contact, turn),
        translate(bWrist[0], bWrist[1]),
        bBase,
      );
    };
    const bM = borrowerAt(t, breathe, breathe2);
    const pinchK = easeInOut(span(t, 2.65, HANDOFF));
    const openK = easeInOut(span(t, 1.2, 2.5));
    borrower.pose(
      mixPose(
        mixPose(poses.borrowerOpen, poses.borrowerReady, openK),
        poses.borrowerPinch,
        pinchK,
      ),
    );
    borrower.place(bM, 0.9 * easeOut(span(t, 0.5, 2.4)), [-30, 46]);

    /* Hand-off: once the pinch closes, the note travels with the borrower. */
    let noteM = lenderNote;
    if (t > HANDOFF) {
      const lAt = chain(
        translate(L.lenderWrist[0], L.lenderWrist[1]),
        rotate(lAngleAt(HANDOFF, 1, 0, 0)),
        scale(s),
      );
      const noteAt = mul(lAt, noteInGrip(L.noteAngle + flutterAt(HANDOFF) * 0.22));
      const held = mul(bM, mul(invert(borrowerAt(HANDOFF, 0, 0)), noteAt));
      const k = easeInOut(span(t, HANDOFF, HANDOFF + 0.3));
      noteM = k >= 1 ? held : blend(lenderNote, held, k);
    }
    const bend = flutter * (1 - 0.55 * pinchK) + 1.2 * breathe;
    note.render(noteM, bend, span(t, 3.1, 4.0));

    // Soft contact shadows where each thumb presses the note.
    const press = (el: SVGEllipseElement, hand: Hand, m: Mat, k: number) => {
      const p = apply(m, hand.thumb.pad());
      el.setAttribute("cx", fmt(p[0] + 2));
      el.setAttribute("cy", fmt(p[1] + 8));
      el.setAttribute("opacity", fmt(k));
    };
    press(pressL, lender, lM, 1 - releaseK);
    press(pressB, borrower, bM, pinchK);

    /* Contact: a soft light that washes out to the edges of the stage. */
    const glow = span(t, 3.05, 4.8);
    const big = Math.hypot(STAGE_W, STAGE_H);
    bloom.setAttribute("cx", fmt(contact[0]));
    bloom.setAttribute("cy", fmt(contact[1]));
    bloom.setAttribute("r", fmt(30 + easeOut(glow) * big * 0.85));
    bloom.setAttribute(
      "opacity",
      fmt(glow <= 0 ? 0 : Math.sin(Math.min(1, glow * 1.8) * Math.PI * 0.5) * 0.5 * (1 - glow) ** 1.2),
    );
    for (const ring of rings) {
      const k = span(glow, ring.delay, 1);
      ring.el.setAttribute("cx", fmt(contact[0]));
      ring.el.setAttribute("cy", fmt(contact[1]));
      ring.el.setAttribute("r", fmt(Math.max(1, easeOut(k) * big)));
      ring.el.setAttribute("opacity", fmt(k > 0 ? 0.5 * (1 - k) ** 1.6 : 0));
    }

    /* Camera: drifts in as the hands meet, so the moment fills the frame. */
    const zoom =
      0.95 +
      0.05 * easeOut(span(t, 0, 2.8)) +
      0.045 * easeInOut(span(t, 2.8, 4.8)) +
      0.004 * breathe;
    camera.setAttribute(
      "transform",
      css(chain(translate(contact[0], contact[1]), scale(zoom), translate(-contact[0], -contact[1]))),
    );
  }

  return {
    render,
    resize(width, height) {
      layout = layoutFor(width, height);
      svg.setAttribute("viewBox", layout.viewBox.map(fmt).join(" "));
    },
  };
}
