import Image from "next/image";
import { EligibilityLink } from "@/components/eligibility-link";
import { Icon } from "@/components/ui";

const panels = [
  {
    image: "/p1.png",
    title: "Lost in Too Many Choices?",
    body: "Exploring multiple websites, comparing lenders, and struggling to find the right loan.",
  },
  {
    image: "/p2.png",
    title: "Your Search Ends Here.",
    body: "Choose Finkuby to compare offers, discover the right loan, and move forward with confidence.",
  },
] as const;

/** Before/after path panel for personal loan — site navy/sky language. */
export function PersonalPath() {
  return (
    <section
      id="smart-destination"
      className="relative overflow-hidden bg-white py-16 text-[#1A2B56] sm:py-20 md:py-24"
    >
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="font-agrandir text-[clamp(1.25rem,3.2vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
            One smart destination.{" "}
            <span className="whitespace-nowrap">
              Countless financial possibilities.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5b6b82]">
            Stop navigating endless websites and confusing loan options. Find
            your way to the right loan with Finkuby.
          </p>
        </div>

        <div className="mt-12 grid gap-10 sm:mt-14 sm:grid-cols-2 sm:gap-8 lg:gap-12">
          {panels.map((panel) => (
            <article
              key={panel.image}
              className="mx-auto flex w-full max-w-md flex-col items-center text-center sm:max-w-none"
            >
              <div className="relative aspect-square w-full max-w-[22rem]">
                <Image
                  src={panel.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 90vw, 352px"
                  className="object-contain"
                />
              </div>
              <h3 className="mt-6 text-xl font-bold tracking-tight text-[#1A2B56] sm:text-[1.35rem]">
                {panel.title}
              </h3>
              <p className="mt-2 max-w-sm text-base leading-relaxed text-[#5b6b82]">
                {panel.body}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 flex justify-center sm:mt-14">
          <EligibilityLink
            product="personal"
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
