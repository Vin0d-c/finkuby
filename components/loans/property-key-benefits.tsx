import { Icon } from "@/components/ui";

const benefits = [
  "Higher loan amount (up to 75% of property value)",
  "Lower interest rates than personal loans",
  "Longer repayment tenure up to 15 years",
  "Can be used for any purpose",
  "Property remains in your possession",
] as const;

/** Key benefits — split title + stacked checklist for the property page. */
export function PropertyKeyBenefits() {
  return (
    <section
      id="lap-benefits"
      className="bg-white py-14 text-[#1A2B56] sm:py-16 md:py-20"
    >
      <div className="mx-auto grid max-w-[1100px] items-start gap-8 px-5 sm:px-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.35fr)] lg:gap-14 lg:px-12">
        <div>
          <h2 className="font-agrandir text-[clamp(1.55rem,3.2vw,2.35rem)] leading-[1.15] font-bold tracking-[-0.03em] text-[#1A2B56]">
            Key Benefits
          </h2>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5b6b82] sm:text-[15px]">
            Why a loan against property can unlock more value than unsecured
            options.
          </p>
        </div>

        <ul className="divide-y divide-[#e4eef8] border-y border-[#e4eef8]">
          {benefits.map((item) => (
            <li key={item} className="flex items-start gap-3.5 py-4 sm:py-4.5">
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#e8f5ff] text-[#40B5FF]">
                <Icon name="check" className="h-3.5 w-3.5" />
              </span>
              <span className="text-[15px] leading-snug font-medium text-[#1A2B56] sm:text-base">
                {item}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
