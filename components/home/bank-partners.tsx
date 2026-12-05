"use client";

import Image from "next/image";
import CircularCarousel from "@/components/CircularCarousel";
import { banks } from "@/lib/site";

function BankCard({ bank }: { bank: (typeof banks)[number] }) {
  return (
    <div className="flex h-full w-full items-center gap-5 rounded-2xl bg-white px-5 ring-1 ring-[#e3eaf4]">
      <span className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl bg-[#f6f9fd] px-2">
        <Image
          src={bank.logo}
          alt={`${bank.name} logo`}
          width={84}
          height={48}
          className="h-10 w-auto max-w-full object-contain"
        />
      </span>
      <div className="min-w-0">
        <p className="truncate text-[15px] font-bold text-[#1A2B56] sm:text-base">
          {bank.name}
        </p>
        <p className="mt-1.5 flex gap-3.5 text-[13px] whitespace-nowrap text-[#5b6b82]">
          <span>
            Rate{" "}
            <span className="font-semibold text-[#1A2B56]">{bank.rate}</span>
          </span>
          <span>
            Approval{" "}
            <span className="font-semibold text-[#16a34a]">
              {bank.approval}
            </span>
          </span>
        </p>
      </div>
    </div>
  );
}

/** Phone-only: plain cards scrolling right → left (CSS, no WebGL). */
function BankMarquee() {
  const loop = [...banks, ...banks];
  return (
    <div
      className="relative overflow-hidden py-1"
      style={{
        maskImage:
          "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent, #000 6%, #000 94%, transparent)",
      }}
    >
      <div
        className="bank-marquee-track gap-3 px-1"
        style={{ ["--bank-marquee-duration" as string]: "32s" }}
      >
        {loop.map((bank, i) => (
          <div
            key={`${bank.name}-${i}`}
            className="h-[7.25rem] w-[min(18.5rem,78vw)] shrink-0"
            aria-hidden={i >= banks.length || undefined}
          >
            <BankCard bank={bank} />
          </div>
        ))}
      </div>
    </div>
  );
}

export function BankPartners({
  heading = "Our Associated Banking Partners",
}: {
  /** Solid agrandir heading — same style as Process / Offerings. */
  heading?: string;
}) {
  return (
    <section id="partners" className="relative overflow-x-clip bg-white pt-14 pb-24 sm:pt-16">
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <h2 className="font-agrandir mx-auto max-w-3xl text-center text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
          {heading}
        </h2>
      </div>

      {/* Mobile: simple RTL card strip */}
      <div className="relative mt-12 md:hidden">
        <BankMarquee />
      </div>

      {/* Desktop: orbit carousel */}
      <div className="relative mt-16 hidden h-[172px] sm:mt-20 sm:h-[196px] md:block">
        {/* Glow sits outside the carousel mask so it isn’t clipped. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-[22%] -bottom-24 z-0"
        >
          <div
            className="absolute inset-0 blur-3xl"
            style={{
              background:
                "radial-gradient(closest-side ellipse at 50% 40%, rgba(64,181,255,0.55) 0%, rgba(64,181,255,0.28) 38%, rgba(64,181,255,0.1) 68%, rgba(64,181,255,0) 100%)",
            }}
          />
          <div
            className="absolute inset-x-[10%] top-[46%] h-[55%] blur-2xl"
            style={{
              background:
                "radial-gradient(closest-side ellipse at 50% 0%, rgba(64,181,255,0.45) 0%, rgba(64,181,255,0.18) 55%, transparent 100%)",
            }}
          />
        </div>
        <div
          className="relative z-[1] h-full w-full"
          style={{
            maskImage:
              "linear-gradient(to right, transparent, #000 4%, #000 96%, transparent)",
            WebkitMaskImage:
              "linear-gradient(to right, transparent, #000 4%, #000 96%, transparent)",
          }}
        >
          <CircularCarousel
            items={[...banks, ...banks].map((bank) => ({
              node: <BankCard bank={bank} />,
              title: bank.name,
              alt: bank.name,
            }))}
            preset="orbit"
            intro="rise"
            tilt={-4}
            spread={1.02}
            arc={2.35}
            cardWidth={360}
            aspectRatio={3.05}
            gap={18}
            autoplay="drift"
            speed={8}
            pauseOnHover={false}
            draggable
            depthFade={0.35}
            fadeColor="#ffffff"
            innerShade={0}
            cornerRadius={16}
            captions={false}
            parallax={0}
          />
        </div>
      </div>
    </section>
  );
}
