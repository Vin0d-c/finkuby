import Image from "next/image";
import { EligibilityLink } from "@/components/eligibility-link";
import { Icon } from "@/components/ui";

type Offer = {
  bank: string;
  logo?: string;
  rate: string;
  emi: string;
  fee: string;
  maxAmount: string;
  badge?: "lowest" | "best";
};

const offers: Offer[] = [
  {
    bank: "IDFC First Bank",
    rate: "9.00%",
    emi: "₹10,379",
    fee: "Up to 1.50%",
    maxAmount: "₹3,00,00,000",
    badge: "lowest",
  },
  {
    bank: "SBI",
    logo: "/banks/sbi.svg",
    rate: "9.50%",
    emi: "₹10,502",
    fee: "0.50%",
    maxAmount: "₹5,00,00,000",
    badge: "best",
  },
  {
    bank: "ICICI Bank",
    logo: "/banks/icici.svg",
    rate: "10.00%",
    emi: "₹10,626",
    fee: "0.50% + tax",
    maxAmount: "₹5,00,00,000",
  },
  {
    bank: "HDFC Bank",
    logo: "/banks/hdfc.svg",
    rate: "10.50%",
    emi: "₹10,751",
    fee: "Up to 1.00%",
    maxAmount: "₹10,00,00,000",
  },
  {
    bank: "Axis Bank",
    logo: "/banks/axis.svg",
    rate: "10.75%",
    emi: "₹10,815",
    fee: "Up to 1.00%",
    maxAmount: "₹5,00,00,000",
  },
  {
    bank: "Kotak Mahindra",
    logo: "/banks/kotak.svg",
    rate: "11.00%",
    emi: "₹10,878",
    fee: "Up to 1.00%",
    maxAmount: "₹5,00,00,000",
  },
];

function BankMark({ bank, logo }: { bank: string; logo?: string }) {
  if (logo) {
    return (
      <span className="relative grid h-10 w-10 shrink-0 place-items-center overflow-hidden rounded-lg border border-[#e4eef8] bg-white">
        <Image
          src={logo}
          alt=""
          width={32}
          height={32}
          className="h-7 w-7 object-contain"
        />
      </span>
    );
  }
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#e8f5ff] text-[11px] font-bold tracking-tight text-[#1A6FB5]">
      {bank
        .split(" ")
        .slice(0, 2)
        .map((w) => w[0])
        .join("")}
    </span>
  );
}

/** Compare LAP partner offers — Finkuby-styled table for the property page. */
export function PropertyLoanOffers() {
  return (
    <section
      id="lap-offers"
      className="relative overflow-hidden bg-white py-16 text-[#1A2B56] sm:py-20 md:py-24"
    >
      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-agrandir text-[clamp(1.75rem,3.8vw,2.85rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
            Compare Loan Against Property Offers
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5b6b82]">
            Find the best rates from top banks and NBFCs
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[1.35rem] border border-[#d9e6f4] bg-white shadow-[0_12px_36px_rgba(26,43,86,0.06)] sm:mt-12">
          <div className="border-b border-[#e4eef8] bg-[#f7fbff] px-5 py-4 sm:px-6">
            <p className="text-sm font-bold text-[#1A2B56]">
              Compare Loan Against Property Offers
            </p>
            <p className="mt-0.5 text-xs text-[#8b95a6]">
              Based on ₹5.0L for 60 months
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[52rem] border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#e4eef8] text-left text-[11px] font-semibold tracking-[0.06em] text-[#8b95a6] uppercase">
                  <th className="px-5 py-3.5 font-semibold sm:px-6">
                    Bank / NBFC
                  </th>
                  <th className="px-4 py-3.5 text-center font-semibold">
                    Interest Rate
                  </th>
                  <th className="px-4 py-3.5 text-center font-semibold">EMI</th>
                  <th className="px-4 py-3.5 text-center font-semibold">
                    Processing Fee
                  </th>
                  <th className="px-4 py-3.5 text-center font-semibold">
                    Max Amount
                  </th>
                  <th className="px-5 py-3.5 text-center font-semibold sm:px-6">
                    Action
                  </th>
                </tr>
              </thead>
              <tbody>
                {offers.map((row) => (
                  <tr
                    key={row.bank}
                    className="border-t border-[#eef3f9] transition-colors hover:bg-[#f7fbff]"
                  >
                    <td className="px-5 py-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        <BankMark bank={row.bank} logo={row.logo} />
                        <div className="min-w-0">
                          <p className="font-semibold text-[#1A2B56]">
                            {row.bank}
                          </p>
                          {row.badge === "lowest" ? (
                            <span className="mt-1 inline-flex rounded-full bg-[#e8f8ee] px-2 py-0.5 text-[10px] font-semibold text-[#15803d]">
                              Lowest Rates
                            </span>
                          ) : null}
                          {row.badge === "best" ? (
                            <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1A6FB5]">
                              <Icon name="star" className="h-3 w-3" />
                              Best Offer
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="text-base font-bold text-[#40B5FF]">
                        {row.rate}
                      </span>
                      <span className="ml-1 text-xs text-[#8b95a6]">p.a.</span>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="font-bold text-[#1A2B56]">{row.emi}</span>
                      <span className="ml-1 text-xs text-[#8b95a6]">
                        /month
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center text-[#5b6b82]">
                      {row.fee}
                    </td>
                    <td className="px-4 py-4 text-center font-semibold text-[#1A2B56]">
                      {row.maxAmount}
                    </td>
                    <td className="px-5 py-4 text-center sm:px-6">
                      <EligibilityLink
                        product="lap"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#40B5FF] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1A6FB5]"
                      >
                        Apply
                        <Icon name="arrowRight" className="h-3.5 w-3.5" />
                      </EligibilityLink>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-5 text-center text-sm text-[#8b95a6]">
          Rates are indicative and subject to change based on your profile and
          property valuation.
        </p>
      </div>
    </section>
  );
}
