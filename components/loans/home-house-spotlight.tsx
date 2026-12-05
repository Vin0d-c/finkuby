import { EligibilityLink } from "@/components/eligibility-link";
import { Icon } from "@/components/ui";

/** Compact home-loan spotlight with the animated house SVG. */
export function HomeHouseSpotlight() {
  return (
    <section
      id="dream-home"
      className="relative overflow-hidden bg-[#f4f9ff] py-12 text-[#1A2B56] sm:py-14"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_40%,rgba(64,181,255,0.18),transparent_65%)]"
      />
      <div className="relative mx-auto grid max-w-[1100px] items-center gap-6 px-5 sm:px-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-10 lg:px-12">
        <div className="max-w-md">
          <h2 className="font-agrandir text-[clamp(1.55rem,3.2vw,2.35rem)] leading-[1.15] font-bold tracking-[-0.03em] text-[#1A2B56]">
            Your dream home, one step closer
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5b6b82] sm:text-[15px]">
            Match with RBI-regulated partners, compare offers, and move from
            eligibility to sanction on a digital journey.
          </p>
          <EligibilityLink
            product="home"
            className="group mt-5 inline-flex items-center gap-2 rounded-full bg-[#1A2B56] py-2 pr-2 pl-5 text-sm font-semibold text-white shadow-[0_10px_22px_rgba(26,43,86,0.22)]"
          >
            Check eligibility
            <span className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#1A2B56] transition-transform group-hover:translate-x-0.5">
              <Icon name="arrowRight" className="h-4 w-4" />
            </span>
          </EligibilityLink>
        </div>

        <div className="relative mx-auto w-full max-w-sm overflow-hidden sm:max-w-md lg:max-w-lg">
          <div className="aspect-[16/10] w-full">
            <object
              type="image/svg+xml"
              data="/animation-house.svg"
              aria-label="Animated house illustration"
              className="pointer-events-none h-full w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
