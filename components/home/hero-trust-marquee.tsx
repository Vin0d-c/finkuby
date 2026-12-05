import { Icon, type IconName } from "@/components/ui";

const ITEMS: { word: string; icon: IconName }[] = [
  { word: "Paperless", icon: "scan" },
  { word: "Instant", icon: "spark" },
  { word: "RBI regulated", icon: "shield" },
];

function Segment({ light }: { light?: boolean }) {
  const dot = light ? "bg-white/45" : "bg-[#1A2B56]/45";
  const icon = light ? "text-white/70" : "text-[#1A2B56]/70";
  return (
    <span className="inline-flex items-center gap-x-3 pr-3">
      {ITEMS.map((item, i) => (
        <span key={item.word} className="inline-flex items-center gap-x-3">
          {i > 0 ? (
            <span aria-hidden className={`h-1 w-1 shrink-0 rounded-full ${dot}`} />
          ) : null}
          <span className="inline-flex items-center gap-1.5">
            <Icon name={item.icon} className={`h-3.5 w-3.5 shrink-0 ${icon}`} />
            <span>{item.word}</span>
          </span>
        </span>
      ))}
      <span aria-hidden className={`h-1 w-1 shrink-0 rounded-full ${dot}`} />
    </span>
  );
}

/** Compact left-rolling trust line for the hero CTA column. */
export function HeroTrustMarquee({ light = false }: { light?: boolean }) {
  return (
    <div
      aria-label="Paperless, Instant, RBI regulated"
      className={`hero-trust-marquee mt-5 max-w-[16rem] overflow-hidden text-[13px] leading-snug font-medium uppercase max-md:mt-2 max-md:max-w-[min(20rem,92vw)] sm:max-w-[18rem] sm:text-[15px] sm:leading-relaxed ${
        light ? "text-white/80" : "text-[#1A2B56]/80"
      }`}
    >
      <div className="hero-trust-marquee-track">
        <Segment light={light} />
        <span aria-hidden className="inline-flex">
          <Segment light={light} />
        </span>
      </div>
    </div>
  );
}
