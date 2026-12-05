import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "./FinkubyRipple.module.css";

type Ring = {
  /** diameter as a % of the component's width */
  diameter: number;
  /** the ring's original (resting) colour */
  color: string;
};

/** Innermost → outermost, measured from the original artwork. */
const DEFAULT_RINGS: Ring[] = [
  { diameter: 55.1, color: "#5AA8EB" },
  { diameter: 71.5, color: "#ABD3F3" },
  { diameter: 87.8, color: "#DEEFFB" },
  // Need a 4th outer ring? Add e.g. { diameter: 100, color: "#EEF6FD" }
];

type Props = {
  /** Path to the untouched Finkuby logo (navy disc + mark), e.g. "/finkuby-logo.png" */
  logoSrc: string;
  logoAlt?: string;
  /** Overall width/height, any CSS length. Default min(560px, 90vw) — 560px, shrinking to fit small screens. */
  size?: string;
  rings?: Ring[];
  /** One beat + rest, in seconds. Default 2 */
  duration?: number;
  /** Delay between neighbouring rings, in seconds. Default 0.15 */
  step?: number;
  /** Beat colour. Defaults to the innermost ring colour (#5AA8EB) */
  peakColor?: string;
  className?: string;
};

/** Finkuby logo with a heartbeat that travels outward through its rings. */
export default function FinkubyRipple({
  logoSrc,
  logoAlt = "Finkuby",
  size = "min(560px, 90vw)",
  rings = DEFAULT_RINGS,
  duration,
  step,
  peakColor,
  className,
}: Props) {
  const rootStyle = {
    "--size": size,
    ...(duration && { "--beat-duration": `${duration}s` }),
    ...(step && { "--beat-step": `${step}s` }),
    "--beat-peak": peakColor ?? rings[0].color,
  } as CSSProperties;

  // Paint outermost first so inner rings sit on top; the visible band of
  // each ring is the part not covered by the next smaller one.
  const ordered = rings.map((r, i) => ({ ...r, i })).reverse();

  return (
    <div
      className={`${styles.root} ${className ?? ""}`}
      style={rootStyle}
      role="img"
      aria-label={logoAlt}
    >
      {ordered.map(({ diameter, color, i }) => (
        <span
          key={i}
          aria-hidden
          className={`${styles.ring} ${i === 0 ? styles.origin : ""}`}
          style={
            {
              "--d": `${diameter}%`,
              "--base": color,
              "--i": i,
              // innermost ring dips to ring 2's colour before re-lighting
              ...(i === 0 && { "--dim": rings[1]?.color ?? color }),
            } as CSSProperties
          }
        />
      ))}

      <div className={styles.logo}>
        <Image src={logoSrc} alt="" fill sizes="(max-width: 640px) 35vw, 220px" priority />
      </div>
    </div>
  );
}
