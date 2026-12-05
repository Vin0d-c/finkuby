import type { Metadata } from "next";
import Image from "next/image";
import { CalculatorLink } from "@/components/calculator-link";
import { HeroHeadline } from "@/components/h/hero-headline";
import { PitchBlue } from "@/components/h/pitch-blue";
import { SiteHeader } from "@/components/h/site-header";
import { HeroLiquid } from "@/components/h/hero-liquid";
import { WebglOnView } from "@/components/webgl-slots";
import BlurText from "@/components/ui/reactbits/BlurText";

export const metadata: Metadata = {
  title: "Finkuby Hero | Loans made simple",
  description:
    "Hero clone from the hand-transfer variant — loans made simple.",
  alternates: { canonical: "/h" },
};

export default function HeroClonePage() {
  return (
    <main>
      <section
        id="top"
        aria-label="Loans made simple"
        className="relative h-svh min-h-[600px] overflow-hidden bg-white text-white"
      >
        <PitchBlue />
        <WebglOnView
          className="pointer-events-none absolute inset-0 z-[1]"
          priority={4}
        >
          <div className="absolute inset-0" style={{ containerType: "size" }}>
            <div
              className="absolute inset-0"
              style={{
                ["--pitch-w" as string]: "100cqw",
                ["--pitch-h" as string]: "100cqh",
                ["--pitch-cx" as string]:
                  "calc(35 / 188 * var(--pitch-w) - 9381 / 235000 * var(--pitch-h) * var(--pitch-h) / var(--pitch-w))",
                ["--pitch-cy" as string]:
                  "calc(2607 / 9400 * var(--pitch-h) - 25 / 47 * var(--pitch-w) * var(--pitch-w) / var(--pitch-h))",
                ["--pitch-r" as string]:
                  "hypot(var(--pitch-cx), var(--pitch-cy) - 16 / 25 * var(--pitch-h))",
                clipPath:
                  "circle(var(--pitch-r) at var(--pitch-cx) var(--pitch-cy))",
              }}
            >
              <HeroLiquid />
            </div>
          </div>
        </WebglOnView>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[62%]"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.26) 32%, rgba(0,0,0,0.08) 68%, rgba(0,0,0,0) 100%)",
          }}
        />

        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-30 overflow-hidden"
        >
          {/* Landscape asset tilted so robot sits upper-center and human bottom-right. */}
          <Image
            src="/rob.png"
            alt=""
            width={2140}
            height={735}
            priority
            draggable={false}
            className="absolute top-[41%] left-[73%] w-[min(92vw,72rem)] max-w-none origin-center -translate-x-1/2 -translate-y-1/2 rotate-[35.4deg] select-none mix-blend-screen max-md:left-[79%] max-md:top-[45%] max-md:w-[130vw] lg:left-[71%] lg:w-[min(86vw,76rem)]"
          />
        </div>

        <header className="absolute inset-x-0 top-0 z-20 border-b border-white/10 bg-black/20 backdrop-blur-md">
          <SiteHeader variant="hero" />
        </header>

        <div className="absolute inset-x-[5%] top-[22%] z-10 max-md:z-20 lg:inset-x-[7%] lg:top-[24%]">
          <h1 className="max-w-[min(40rem,46vw)] text-[clamp(2.65rem,5.1vw,4.85rem)] leading-[0.94] font-black tracking-[-0.035em]">
            <HeroHeadline />
          </h1>
          <div className="mt-4 max-w-[36rem] text-[clamp(0.6875rem,0.85vw,0.75rem)] leading-snug font-normal text-[#d5deea] sm:mt-5">
            {[
              "A smarter way to connect banks and borrowers.",
              "Faster approvals, transparent process,",
              "and financial growth for everyone.",
            ].map((line, i) => (
              <BlurText
                key={line}
                text={line}
                trigger="load"
                delay={70}
                stepDuration={0.45}
                className={`gap-x-[0.28em] ${i ? "mt-0" : ""}`}
              />
            ))}
          </div>
          <div className="relative mt-20 w-fit max-md:items-start sm:mt-28 lg:mt-32">
            <CalculatorLink className="inline-flex items-center justify-center rounded-md bg-[#16529c] px-8 py-3.5 text-base font-semibold whitespace-nowrap text-white shadow-[0_10px_24px_rgba(22,82,156,0.28)] transition-colors hover:bg-[#1a5fb3] max-md:px-5 max-md:py-2.5 max-md:text-[13px]">
              Apply instantly
            </CalculatorLink>
          </div>
        </div>
      </section>
    </main>
  );
}
