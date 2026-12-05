import Image from "next/image";
import { EligibilityLink } from "@/components/eligibility-link";
import { Icon } from "@/components/ui";
import type { CalculatorProductKey } from "@/lib/site";

const steps = [
  {
    image: "/pros1.png",
    alt: "Choose, check, and connect",
    body: "Choose your loan. Check eligibility. Connect securely. Get your loan journey started in seconds",
  },
  {
    image: "/pros2.png",
    alt: "Finkuby matches you with banks",
    body: "Finkuby connects you with banks, compares offers, maximizes loan eligibility, and simplifies applications and document submission.",
  },
  {
    image: "/pros3.png",
    alt: "Approval and disbursal",
    body: "Get approved instantly and receive funds directly into your bank account.",
  },
] as const;

/** Three-column process strip for product landing pages. */
export function LoanProcess({
  product,
}: {
  product?: CalculatorProductKey;
} = {}) {
  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-white py-16 text-[#1A2B56] sm:py-20 md:py-24"
    >
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-agrandir text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
            Your Loan Journey, Simplified
          </h2>
          <p className="mt-3 text-sm font-medium tracking-[0.04em] text-[#40B5FF] sm:mt-4 sm:text-[15px]">
            100% Digital process
          </p>
        </div>

        <div className="mt-14 grid gap-12 sm:mt-16 sm:gap-10 md:grid-cols-3 md:gap-8 lg:mt-20 lg:gap-12">
          {steps.map((step, index) => (
            <article
              key={step.image}
              className="mx-auto flex max-w-sm flex-col items-center text-center md:max-w-none"
            >
              <div className="relative aspect-square w-[min(100%,13.5rem)] sm:w-[15.5rem]">
                <Image
                  src={step.image}
                  alt={step.alt}
                  fill
                  sizes="248px"
                  className="object-contain"
                />
              </div>
              <p className="mt-6 font-agrandir text-2xl font-bold tracking-tight text-[#1A2B56] sm:mt-8 sm:text-[1.75rem]">
                {index + 1}
              </p>
              <p className="mt-3 max-w-[18rem] text-[15px] leading-relaxed text-[#5b6b82] sm:mt-4 sm:text-base lg:max-w-[20rem]">
                {step.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center sm:mt-14">
          <EligibilityLink
            product={product}
            className="group inline-flex items-center gap-3 rounded-full bg-[#1A2B56] py-2.5 pr-2.5 pl-7 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(26,43,86,0.28)] sm:text-base"
          >
            Apply Now
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#1A2B56] transition-transform group-hover:translate-x-0.5">
              <Icon name="arrowRight" className="h-4 w-4" />
            </span>
          </EligibilityLink>
        </div>
      </div>
    </section>
  );
}
