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
  /** Overall width/height, any CSS length. Default 420px. */
  size?: string;
  rings?: Ring[];
  /** Full loop length in seconds. Default 2.4 */
  duration?: number;
  /** Delay between neighbouring rings in seconds. Default 0.5 */
  step?: number;
  /** Travelling highlight colour. Default #2B8EF0 */
  peakColor?: string;
  className?: string;
};

export default function FinkubyRipple({
  logoSrc,
  logoAlt = "Finkuby",
  size = "420px",
  rings = DEFAULT_RINGS,
  duration,
  step,
  peakColor,
  className,
}: Props) {
  const rootStyle = {
    "--size": size,
    ...(duration && { "--ripple-duration": `${duration}s` }),
    ...(step && { "--ripple-step": `${step}s` }),
    ...(peakColor && { "--ripple-peak": peakColor }),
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
          className={styles.ring}
          style={
            {
              "--d": `${diameter}%`,
              "--base": color,
              "--i": i,
            } as CSSProperties
          }
        />
      ))}

      <div className={styles.logo}>
        <Image src={logoSrc} alt="" fill sizes="200px" priority />
      </div>
    </div>
  );
}
