import Image from "next/image";
import type { CSSProperties } from "react";
import "./finkuby-ripple.css";

type Ring = {
  /** diameter as a % of the component's width */
  diameter: number;
  /** the ring's original (resting) colour */
  color: string;
};

/** Innermost → outermost — from public/effect artwork. */
const DEFAULT_RINGS: Ring[] = [
  { diameter: 55.1, color: "#5AA8EB" },
  { diameter: 71.5, color: "#ABD3F3" },
  { diameter: 87.8, color: "#DEEFFB" },
];

type Props = {
  /** Path to the Finkuby logo mark, e.g. "/logo10.png" */
  logoSrc: string;
  logoAlt?: string;
  /** Overall width/height, any CSS length. Default 100%. */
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

/** Hero logo ripple from public/effect. */
export function FinkubyRipple({
  logoSrc,
  logoAlt = "Finkuby",
  size = "100%",
  rings = DEFAULT_RINGS,
  duration,
  step,
  peakColor,
  className,
}: Props) {
  const rootStyle = {
    "--size": size,
    ...(duration != null && { "--ripple-duration": `${duration}s` }),
    ...(step != null && { "--ripple-step": `${step}s` }),
    ...(peakColor && { "--ripple-peak": peakColor }),
  } as CSSProperties;

  // Paint outermost first so inner rings sit on top.
  const ordered = rings.map((r, i) => ({ ...r, i })).reverse();

  return (
    <div
      className={`finkuby-ripple ${className ?? ""}`.trim()}
      style={rootStyle}
      role="img"
      aria-label={logoAlt}
    >
      {ordered.map(({ diameter, color, i }) => (
        <span
          key={i}
          aria-hidden
          className="finkuby-ripple__ring"
          style={
            {
              "--d": `${diameter}%`,
              "--base": color,
              "--i": i,
            } as CSSProperties
          }
        />
      ))}

      <div className="finkuby-ripple__logo">
        <Image
          src={logoSrc}
          alt=""
          data-hero-mark
          width={2000}
          height={2000}
          priority
          draggable={false}
          className="finkuby-ripple__logo-img"
        />
      </div>
    </div>
  );
}
