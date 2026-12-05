import Image from "next/image";
import { EligibilityLink } from "@/components/eligibility-link";
import { ArrowUpRight } from "@/components/ui";
import type { CalculatorProductKey } from "@/lib/site";

const others = [
  "Visit multiple websites to compare offers",
  "Limited loan options",
  "Lengthy approval processes",
  "Excessive paperwork",
  "Complicated application procedures",
  "Unclear data privacy practices",
  "Confusing terms and conditions",
  "Limited customer assistance",
  "Unclear or unsuitable recommendations",
] as const;

const finkuby = [
  "Compare multiple loan offers",
  "Explore higher loan eligibility",
  "Faster application process",
  "100% digital journey",
  "Simple application steps",
  "Secure data handling",
  "Transparent loan information",
  "Dedicated customer support",
  "Suitable lender recommendations",
  "Check CIBIL Free",
] as const;

function CrossIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={className} fill="none">
      <circle
        cx="10"
        cy="10"
        r="9"
        className="fill-[#fde8e8] stroke-[#e7a0a0]"
        strokeWidth="1"
      />
      <path
        d="M7 7l6 6M13 7l-6 6"
        className="stroke-[#c45b5b]"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function CheckIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={className} fill="none">
      <circle
        cx="10"
        cy="10"
        r="9"
        className="fill-[#d9f5e5] stroke-[#7dcea0]"
        strokeWidth="1"
      />
      <path
        d="M6.2 10.2 8.8 12.8 13.8 7.5"
        className="stroke-[#1f9d5a]"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Comparison cards left + p2 illustration right — landing navy/sky language. */
export function WhyChooseFinkuby({
  product,
}: {
  product?: CalculatorProductKey;
} = {}) {
  return (
    <section
      id="why-finkuby"
      className="relative overflow-hidden bg-white py-16 text-[#1A2B56] sm:py-20 md:py-24"
    >
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-agrandir text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
            Why Choose Finkuby?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5b6b82] sm:text-[17px]">
            Less hassle, more transparency, and a smarter way to find the right
            loan.
          </p>
        </div>

        <div className="mt-12 grid items-start gap-8 sm:mt-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1.2fr)_minmax(12rem,18rem)] lg:gap-8 xl:gap-10">
          <article className="rounded-2xl border border-[#e3eaf4] bg-[#eef1f5] p-6 shadow-[0_10px_28px_rgba(26,43,86,0.04)] sm:p-7 md:p-8 lg:-translate-x-8 xl:-translate-x-12">
            <header className="border-b border-[#d5dde8] pb-4">
              <h3 className="text-lg font-bold tracking-tight text-[#5b6b82] sm:text-xl">
                Other Loan Websites
              </h3>
              <p className="mt-2 text-xs font-semibold tracking-[0.14em] text-[#8b95a6] uppercase">
                Common challenges
              </p>
            </header>
            <ul className="mt-5 space-y-3">
              {others.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CrossIcon className="mt-0.5 h-5 w-5 shrink-0" />
                  <span className="text-sm leading-snug text-[#5b6b82] sm:text-[15px]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </article>

          <article className="relative overflow-hidden rounded-2xl bg-[#1A2B56] p-6 text-white shadow-[0_20px_48px_rgba(26,43,86,0.28)] ring-1 ring-[#40B5FF]/30 sm:p-7 md:p-8 lg:-translate-x-8 xl:-translate-x-12">
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_70%_at_85%_-10%,rgba(64,181,255,0.35),transparent_55%),radial-gradient(70%_60%_at_0%_100%,rgba(32,201,208,0.16),transparent_50%)]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-[0.22] [background-image:radial-gradient(circle,rgba(64,181,255,0.5)_1px,transparent_1.2px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse_at_center,transparent_25%,#000_78%)]"
            />
            <div className="relative">
              <header className="rounded-xl border border-[#40B5FF]/30 bg-[#40B5FF]/10 px-4 py-3.5">
                <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">
                  Finkuby
                </h3>
                <p className="mt-1.5 text-xs font-semibold tracking-[0.14em] text-[#7EC8FF] uppercase">
                  Smarter choice
                </p>
              </header>
              <ul className="mt-5 space-y-3">
                {finkuby.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0" />
                    <span className="text-sm leading-snug text-[#d7e3f4] sm:text-[15px]">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-7">
                <EligibilityLink
                  product={product}
                  className="group inline-flex items-center gap-3 rounded-full bg-white py-2 pr-2 pl-6 text-sm font-semibold text-[#1A2B56] shadow-[0_10px_24px_rgba(0,0,0,0.18)] transition-colors hover:bg-[#e7f3ff] sm:text-[15px]"
                >
                  Apply Now
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1A2B56] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-10 sm:w-10">
                    <ArrowUpRight className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                </EligibilityLink>
              </div>
            </div>
          </article>

          <aside className="mx-auto flex w-full max-w-sm flex-col items-center text-center lg:mx-0 lg:max-w-none lg:translate-x-6 lg:pt-6 xl:translate-x-10">
            <div className="relative aspect-square w-full max-w-[18rem] lg:max-w-none">
              <Image
                src="/p2.png"
                alt=""
                fill
                sizes="(max-width: 1024px) 320px, 352px"
                className="object-contain"
              />
            </div>
            <h3 className="mt-5 text-xl font-bold tracking-tight text-[#1A2B56] sm:text-[1.35rem]">
              Your Search Ends Here.
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#5b6b82] sm:text-base">
              Choose Finkuby to compare offers, discover the right loan, and
              move forward with confidence.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
