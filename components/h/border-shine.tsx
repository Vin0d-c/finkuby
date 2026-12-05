"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

/** Points on the ring the shine travels around the hero emblem. */
const RING_POINTS = 72;
const RING_SCALE = 0.515;

type Point = { x: number; y: number };

function circleGeometry(width: number, height: number) {
  const cx =
    (35 / 188) * width -
    (9381 / 235000) * height * height / width;
  const cy =
    (2607 / 9400) * height -
    (25 / 47) * width * width / height;
  const r = Math.hypot(cx, cy - (16 / 25) * height);
  return { cx, cy, r };
}

function angleOf(cx: number, cy: number, point: Point) {
  return Math.atan2(point.y - cy, point.x - cx);
}

function sweepPasses(from: number, to: number, via: number, direction: 1 | -1) {
  const tau = Math.PI * 2;
  const span =
    direction === 1 ? (to - from + tau) % tau : (from - to + tau) % tau;
  const offset =
    direction === 1 ? (via - from + tau) % tau : (from - via + tau) % tau;
  return offset <= span + 0.02;
}

function arcPoints(
  cx: number,
  cy: number,
  radius: number,
  from: number,
  to: number,
  direction: 1 | -1,
) {
  const tau = Math.PI * 2;
  const span =
    direction === 1 ? (to - from + tau) % tau : (from - to + tau) % tau;
  const count = 72;
  const points: Point[] = [];
  for (let i = 0; i <= count; i++) {
    const angle = from + direction * span * (i / count);
    points.push({
      x: cx + Math.cos(angle) * radius,
      y: cy + Math.sin(angle) * radius,
    });
  }
  return points;
}

function pillPoints(box: DOMRect, origin: DOMRect, pad: number) {
  const left = box.left - origin.left - pad;
  const top = box.top - origin.top - pad;
  const width = box.width + pad * 2;
  const height = box.height + pad * 2;
  const radius = height / 2;
  const capLeft = left + radius;
  const capRight = left + width - radius;
  const centerY = top + radius;
  const straight = Math.max(0, width - height);
  const arc = Math.PI * radius;
  const total = straight * 2 + arc * 2;
  const count = 72;
  const points: Point[] = [];

  for (let i = 0; i <= count; i++) {
    const distance = (i / count) * total;
    if (distance <= straight) {
      points.push({ x: capLeft + distance, y: top });
    } else if (distance <= straight + arc) {
      const angle = -Math.PI / 2 + (distance - straight) / radius;
      points.push({
        x: capRight + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
      });
    } else if (distance <= straight * 2 + arc) {
      points.push({
        x: capRight - (distance - straight - arc),
        y: top + height,
      });
    } else {
      const angle = Math.PI / 2 + (distance - straight * 2 - arc) / radius;
      points.push({
        x: capLeft + Math.cos(angle) * radius,
        y: centerY + Math.sin(angle) * radius,
      });
    }
  }

  return points;
}

function loopFrom(points: Point[], origin: Point) {
  const unique = points.slice(0, -1);
  let startAt = 0;
  let closest = Infinity;
  unique.forEach((point, index) => {
    const distance = (point.x - origin.x) ** 2 + (point.y - origin.y) ** 2;
    if (distance < closest) {
      closest = distance;
      startAt = index;
    }
  });
  const ordered = unique.slice(startAt).concat(unique.slice(0, startAt));
  ordered.push(ordered[0]);
  return ordered;
}

function toPath(points: Point[], close: boolean) {
  const [first, ...rest] = points;
  let d = `M ${first.x.toFixed(2)} ${first.y.toFixed(2)}`;
  for (const point of rest) {
    d += ` L ${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
  }
  return close ? `${d} Z` : d;
}

/** Ellipse hugging the emblem, as points in page coordinates. Starts at the top, runs clockwise. */
function emblemRing(box: DOMRect, origin: DOMRect) {
  const cx = box.left - origin.left + box.width / 2;
  const cy = box.top - origin.top + box.height / 2;
  // Just outside the image edge (0.5 = the edge), scaled to the rendered box.
  const rx = RING_SCALE * box.width;
  const ry = RING_SCALE * box.height;
  return Array.from({ length: RING_POINTS }, (_, index) => {
    const angle = -Math.PI / 2 + (index / RING_POINTS) * Math.PI * 2;
    return { x: cx + Math.cos(angle) * rx, y: cy + Math.sin(angle) * ry };
  });
}

const strokeProps = {
  fill: "none",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  strokeDasharray: "0 1",
};

function prepare(path: SVGPathElement, shine: number) {
  const length = path.getTotalLength();
  path.style.strokeDasharray = `${shine} ${length + shine}`;
  path.style.strokeDashoffset = String(shine);
  return length;
}

export function BorderShine() {
  const rootRef = useRef<HTMLDivElement>(null);
  const arcGlowRef = useRef<SVGPathElement>(null);
  const arcCoreRef = useRef<SVGPathElement>(null);
  const logoGlowRef = useRef<SVGPathElement>(null);
  const logoCoreRef = useRef<SVGPathElement>(null);
  const buttonGlowRef = useRef<SVGPathElement>(null);
  const buttonCoreRef = useRef<SVGPathElement>(null);
  const headGlowRef = useRef<SVGCircleElement>(null);
  const headCoreRef = useRef<SVGCircleElement>(null);

  useLayoutEffect(() => {
    // Purely decorative: with reduced motion the shine is simply not drawn.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = rootRef.current;
    const arcGlow = arcGlowRef.current;
    const arcCore = arcCoreRef.current;
    const logoGlow = logoGlowRef.current;
    const logoCore = logoCoreRef.current;
    const buttonGlow = buttonGlowRef.current;
    const buttonCore = buttonCoreRef.current;
    const headGlow = headGlowRef.current;
    const headCore = headCoreRef.current;
    if (
      !root ||
      !arcGlow ||
      !arcCore ||
      !logoGlow ||
      !logoCore ||
      !buttonGlow ||
      !buttonCore ||
      !headGlow ||
      !headCore
    ) {
      return;
    }

    const width = root.clientWidth;
    const height = root.clientHeight;
    const mark = document.querySelector<HTMLImageElement>("[data-hero-mark]");
    const apply = document.querySelector<HTMLAnchorElement>("[data-apply-cta]");
    if (width === 0 || height === 0 || !mark || !apply) return;

    const { cx, cy, r } = circleGeometry(width, height);
    const right = { x: width, y: height * 0.05 };
    const mid = { x: width * 0.5, y: height * 0.58 };
    const rightAngle = angleOf(cx, cy, right);
    const midAngle = angleOf(cx, cy, mid);
    const logoBox = mark.getBoundingClientRect();
    const rootBox = root.getBoundingClientRect();
    const logoCenter = {
      x: logoBox.left - rootBox.left + logoBox.width / 2,
      y: logoBox.top - rootBox.top + logoBox.height / 2,
    };
    const logoAngle = angleOf(cx, cy, logoCenter);
    const direction: 1 | -1 = sweepPasses(
      rightAngle,
      logoAngle,
      midAngle,
      1,
    )
      ? 1
      : -1;

    // The coin now sits on the curve, so end the arc where it meets the coin's ring
    // instead of running on through the emblem.
    const fullArc = arcPoints(cx, cy, r + 6, rightAngle, logoAngle, direction);
    const inside = (point: Point) =>
      ((point.x - logoCenter.x) / (RING_SCALE * logoBox.width)) ** 2 +
        ((point.y - logoCenter.y) / (RING_SCALE * logoBox.height)) ** 2 <
      1;
    const hit = fullArc.findIndex(inside);
    const arcDots = hit > 0 ? fullArc.slice(0, hit + 1) : fullArc;
    const arcPath = toPath(arcDots, false);
    arcGlow.setAttribute("d", arcPath);
    arcCore.setAttribute("d", arcPath);

    const ring = emblemRing(logoBox, rootBox);
    const arrival = arcDots[arcDots.length - 1];
    let startAt = 0;
    let closest = Infinity;
    ring.forEach((point, index) => {
      const distance = (point.x - arrival.x) ** 2 + (point.y - arrival.y) ** 2;
      if (distance < closest) {
        closest = distance;
        startAt = index;
      }
    });
    const ordered = ring.slice(startAt).concat(ring.slice(0, startAt));
    ordered.push(ordered[0]);
    const logoPath = toPath(ordered, false);
    logoGlow.setAttribute("d", logoPath);
    logoCore.setAttribute("d", logoPath);

    const around = loopFrom(
      pillPoints(apply.getBoundingClientRect(), rootBox, 6),
      ordered[0],
    );
    const buttonPath = toPath([ordered[0], ...around], false);
    buttonGlow.setAttribute("d", buttonPath);
    buttonCore.setAttribute("d", buttonPath);

    const arcTrail = 128;
    const arcHead = 42;
    const logoTrail = 58;
    const logoHead = 26;
    const buttonTrail = 40;
    const buttonHead = 14;
    const arcLength = prepare(arcGlow, arcTrail);
    prepare(arcCore, arcHead);
    const logoLength = prepare(logoGlow, logoTrail);
    prepare(logoCore, logoHead);
    const buttonLength = prepare(buttonGlow, buttonTrail);
    prepare(buttonCore, buttonHead);

    const placeHead = (
      path: SVGPathElement,
      offset: number,
      trail: number,
      scale: number,
    ) => {
      const at = -offset + trail;
      const length = path.getTotalLength();
      if (at < 0 || at > length) {
        headGlow.setAttribute("opacity", "0");
        headCore.setAttribute("opacity", "0");
        return;
      }
      const point = path.getPointAtLength(at);
      headGlow.setAttribute("cx", point.x.toFixed(2));
      headGlow.setAttribute("cy", point.y.toFixed(2));
      headGlow.setAttribute("r", (18 * scale).toFixed(2));
      headGlow.setAttribute("opacity", "0.95");
      headCore.setAttribute("cx", point.x.toFixed(2));
      headCore.setAttribute("cy", point.y.toFixed(2));
      headCore.setAttribute("r", (4.2 * scale).toFixed(2));
      headCore.setAttribute("opacity", "1");
    };

    const arcRun = { offset: arcTrail };
    const logoRun = { offset: logoTrail };
    const buttonRun = { offset: buttonTrail };
    const arcTravel = arcLength + arcTrail;
    const arcDuration = 2.6;
    const handoffAt = arcDuration * (arcLength / arcTravel);
    const logoDuration = arcDuration * (logoLength / arcTravel);
    const buttonDuration = arcDuration * (buttonLength / arcTravel);

    const context = gsap.context(() => {
      gsap
        .timeline({ delay: 0.6 })
        .to(arcRun, {
          offset: -arcLength,
          duration: arcDuration,
          ease: "none",
          onUpdate: () => {
            arcGlow.style.strokeDashoffset = String(arcRun.offset);
            arcCore.style.strokeDashoffset = String(
              arcRun.offset - (arcTrail - arcHead),
            );
            const lead = -arcRun.offset + arcTrail;
            if (lead <= arcLength) {
              placeHead(
                arcCore,
                arcRun.offset - (arcTrail - arcHead),
                arcHead,
                1,
              );
            }
          },
          onComplete: () => {
            arcGlow.style.opacity = "0";
            arcCore.style.opacity = "0";
          },
        })
        .to(
          logoRun,
          {
            offset: logoTrail - logoLength,
            duration: logoDuration,
            ease: "none",
            onUpdate: () => {
              logoGlow.style.strokeDashoffset = String(logoRun.offset);
              logoCore.style.strokeDashoffset = String(
                logoRun.offset - (logoTrail - logoHead),
              );
              placeHead(
                logoCore,
                logoRun.offset - (logoTrail - logoHead),
                logoHead,
                0.62,
              );
            },
          },
          handoffAt,
        )
        .to(
          buttonRun,
          {
            offset: buttonTrail - buttonLength,
            duration: buttonDuration,
            ease: "none",
            onStart: () => {
              logoGlow.style.opacity = "0";
              logoCore.style.opacity = "0";
            },
            onUpdate: () => {
              buttonGlow.style.strokeDashoffset = String(buttonRun.offset);
              buttonCore.style.strokeDashoffset = String(
                buttonRun.offset - (buttonTrail - buttonHead),
              );
              placeHead(
                buttonCore,
                buttonRun.offset - (buttonTrail - buttonHead),
                buttonHead,
                0.5,
              );
            },
            onComplete: () => {
              gsap.to([buttonGlow, buttonCore, headGlow, headCore], {
                opacity: 0,
                duration: 0.25,
                ease: "power1.out",
              });
            },
          },
          handoffAt + logoDuration,
        );
    }, root);

    return () => {
      context.revert();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-0"
    >
      <svg className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <filter id="border-shine-glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
          <filter id="border-shine-head" x="-80%" y="-80%" width="260%" height="260%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        <path
          ref={arcGlowRef}
          stroke="#c5ecff"
          strokeWidth="9"
          opacity="0.55"
          filter="url(#border-shine-glow)"
          {...strokeProps}
        />
        <path
          ref={arcCoreRef}
          stroke="#ffffff"
          strokeWidth="4"
          {...strokeProps}
        />
        <path
          ref={logoGlowRef}
          stroke="#c5ecff"
          strokeWidth="6"
          opacity="0.6"
          filter="url(#border-shine-glow)"
          {...strokeProps}
        />
        <path
          ref={logoCoreRef}
          stroke="#ffffff"
          strokeWidth="2.6"
          {...strokeProps}
        />
        <path
          ref={buttonGlowRef}
          stroke="#c5ecff"
          strokeWidth="6"
          opacity="0.45"
          filter="url(#border-shine-glow)"
          {...strokeProps}
        />
        <path
          ref={buttonCoreRef}
          stroke="#ffffff"
          strokeWidth="2.2"
          {...strokeProps}
        />
        <circle
          ref={headGlowRef}
          fill="#eaf8ff"
          opacity="0"
          filter="url(#border-shine-head)"
        />
        <circle ref={headCoreRef} fill="#ffffff" opacity="0" />
      </svg>
    </div>
  );
}
