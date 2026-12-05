"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { EligibilityLink } from "@/components/eligibility-link";
import { EligibilityQuickForm } from "@/components/eligibility/eligibility-quick-form";
import { ArrowUpRight } from "@/components/ui";
import type { CalculatorProductKey } from "@/lib/site";

const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

type TrustItem = { value: string; label: string };

type Props = {
  product: CalculatorProductKey;
  title: ReactNode;
  description: ReactNode;
  trust: readonly TrustItem[];
  imageSrc: string;
  imageAlt: string;
  imageClassName?: string;
};

const checkCtaClass =
  "group items-center gap-3 rounded-full bg-[#1A2B56] py-2 pr-2 pl-6 text-[0.95rem] font-semibold text-white shadow-[0_14px_28px_rgba(26,43,86,0.28)] sm:pl-7 sm:text-base";

function CheckEligibilityGlyph() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1A2B56] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-10 sm:w-10">
      <ArrowUpRight className="h-5 w-5" />
    </span>
  );
}

/** Shared loan-page hero: Check Eligibility swaps the illustration for the same form as personal. */
export function LoanHeroPanel({
  product,
  title,
  description,
  trust,
  imageSrc,
  imageAlt,
  imageClassName = "max-w-lg lg:max-w-xl",
}: Props) {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <>
      <div className="flex max-w-2xl flex-col justify-center lg:-translate-x-4 xl:-translate-x-6">
        <h1 className="text-[clamp(2.05rem,7.2vw,4rem)] leading-[1.06] font-black tracking-[-0.035em] text-[#1A2B56] [&_span]:text-white [&_span]:[text-shadow:0_1px_14px_rgba(26,43,86,0.22)]">
          {title}
        </h1>
        <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-[#1A2B56]/80 sm:mt-8 sm:text-base lg:text-lg">
          {description}
        </p>
        <div className="mt-7 flex flex-col items-start gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <EligibilityLink
            product={product}
            className={`${checkCtaClass} inline-flex md:hidden`}
          >
            Apply instantly
            <CheckEligibilityGlyph />
          </EligibilityLink>
          <button
            type="button"
            onClick={() => setFormOpen(true)}
            className={`${checkCtaClass} hidden md:inline-flex`}
          >
            Apply instantly
            <CheckEligibilityGlyph />
          </button>
          <Link
            href="#calculator"
            className="inline-flex items-center rounded-full px-1 py-1 text-sm font-semibold text-[#1A2B56]/75 underline decoration-dotted decoration-2 underline-offset-[6px] transition-colors hover:text-[#1A2B56] sm:px-5 sm:py-3"
          >
            Calculate EMI
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-3 text-[0.8rem] leading-snug text-[#1A2B56]/70 sm:mt-12 sm:gap-x-6 sm:gap-y-2 sm:text-sm">
          {trust.map((item) => (
            <li key={item.label} className="inline-flex min-w-0 items-baseline gap-1.5">
              <span className="shrink-0 font-semibold text-[#1A2B56]">
                {item.value}
              </span>
              <span className="min-w-0">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Fixed form width; illustration scale stays on the image only (desktop). */}
      <div className="relative mx-auto mt-2 w-full max-w-[20rem] sm:mt-0 sm:max-w-md lg:mx-0 lg:max-w-lg lg:justify-self-end">
        <div
          className={`transition-all duration-500 ${
            formOpen
              ? "pointer-events-none absolute inset-0 translate-y-4 scale-[0.96] opacity-0 max-md:relative max-md:translate-y-0 max-md:scale-100 max-md:opacity-100"
              : "relative translate-y-0 scale-100 opacity-100"
          }`}
          style={{ transitionTimingFunction: ease }}
          aria-hidden={formOpen}
        >
          <div
            className={`mx-auto w-full max-lg:scale-100 ${imageClassName}`}
          >
            <Image
              src={imageSrc}
              alt={imageAlt}
              width={1200}
              height={1200}
              priority
              className="mx-auto h-auto max-h-[280px] w-full object-contain sm:max-h-[360px] lg:max-h-none"
            />
          </div>
        </div>

        <div
          className={`hidden transition-all duration-500 md:block ${
            formOpen
              ? "relative translate-y-0 opacity-100"
              : "pointer-events-none absolute inset-x-0 top-0 -translate-y-8 opacity-0"
          }`}
          style={{ transitionTimingFunction: ease }}
          aria-hidden={!formOpen}
        >
          <EligibilityQuickForm
            key={product}
            defaultLoanType={product}
            onClose={() => setFormOpen(false)}
            title="Apply Instantly"
          />
        </div>
      </div>
    </>
  );
}
