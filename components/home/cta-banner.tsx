"use client";

import BlurText from "@/components/ui/reactbits/BlurText";
import Magnet from "@/components/ui/reactbits/Magnet";
import { ApplyButton } from "@/components/apply-button";
import { CtaAura } from "@/components/home/cta-aura";
import { ArrowUpRight, Icon } from "@/components/ui";
import { ELIGIBILITY_URL } from "@/lib/site";

const badges = [
  { label: "RBI Regulated", icon: "shield" as const },
  { label: "256-bit Encryption", icon: "lock" as const },
  { label: "No Hidden Charges", icon: "check" as const },
];

export function CtaBanner() {
  return (
    <section className="bg-white px-5 pt-4 pb-10 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="relative mx-auto max-w-[1280px] overflow-hidden rounded-[1.5rem] bg-[#1A2B56] px-5 py-10 text-center shadow-[0_30px_70px_rgba(26,43,86,0.35)] ring-1 ring-[#40B5FF]/25 sm:rounded-[2rem] sm:px-12 sm:py-16 md:py-20">
        <CtaAura />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.28] [background-image:radial-gradient(circle,rgba(64,181,255,0.55)_1px,transparent_1.2px)] [background-size:15px_15px] [mask-image:radial-gradient(ellipse_at_center,transparent_30%,#000_80%)]"
        />
        <div className="relative">
          <p className="text-xs font-semibold tracking-[0.16em] text-[#40B5FF] uppercase">
            Apply in under 2 minutes • 100% Secure
          </p>
          <h2 className="font-agrandir mx-auto mt-3 max-w-3xl text-[clamp(1.55rem,4vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-white sm:mt-5">
            Empower Your Financial Future{" "}
            <span className="text-[#40B5FF]">With Finkuby</span>
          </h2>
          <BlurText
            text="Don’t let paperwork hold your dreams back. Get matched with top Indian lenders offering optimized interest rates, and secure disbursals in record time."
            className="mx-auto mt-5 hidden max-w-2xl justify-center gap-x-[0.28em] text-base leading-relaxed text-white md:flex"
            delay={40}
            stepDuration={0.4}
          />
          {/* Equal gaps centre the button; tighter on phones. */}
          <div className="mt-8 flex justify-center md:mt-[90px]">
            <Magnet padding={60} magnetStrength={3} disabled={false}>
              <ApplyButton
                href={ELIGIBILITY_URL}
                size="md"
                tint="#40B5FF"
                textColor="#ffffff"
                fallbackClassName="group inline-flex items-center gap-2 rounded-full bg-[#40B5FF] py-1.5 pr-1.5 pl-5 text-[13px] font-semibold text-white shadow-[0_10px_20px_rgba(64,181,255,0.3)] transition-colors hover:bg-[#1A2B56] md:gap-3 md:py-2 md:pr-2 md:pl-9 md:text-base md:shadow-[0_14px_28px_rgba(64,181,255,0.35)]"
              >
                Get Started Now
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1A2B56] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 md:h-10 md:w-10">
                  <ArrowUpRight className="h-4 w-4 md:h-5 md:w-5" />
                </span>
              </ApplyButton>
            </Magnet>
          </div>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-medium text-white sm:text-sm md:mt-[90px] md:gap-x-8 md:gap-y-3">
            {badges.map((badge) => (
              <li key={badge.label} className="flex items-center gap-2">
                <Icon name={badge.icon} className="h-4 w-4 text-white" />
                {badge.label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
