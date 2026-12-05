import { EligibilityLink } from "@/components/eligibility-link";
import { Icon, type IconName } from "@/components/ui";

type Loan = {
  name: string;
  description: string;
  icon: IconName;
  amount: string;
  tenure: string;
  rate: string;
  popular?: boolean;
};

const LOANS: Loan[] = [
  {
    name: "Working Capital Loan",
    description: "Flexible short-term funding for daily operations.",
    icon: "wallet",
    amount: "₹5L – ₹2Cr",
    tenure: "6–36 mo",
    rate: "14%",
    popular: true,
  },
  {
    name: "Term Loan",
    description: "Fund expansion, hiring or long-term growth.",
    icon: "briefcase",
    amount: "₹10L – ₹5Cr",
    tenure: "1–7 yrs",
    rate: "12%",
  },
  {
    name: "Equipment Financing",
    description: "Buy machinery and tech without large upfront cost.",
    icon: "spark",
    amount: "₹5L – ₹3Cr",
    tenure: "1–5 yrs",
    rate: "11%",
  },
  {
    name: "MSME Loan",
    description: "Government-backed schemes with subsidized rates.",
    icon: "building",
    amount: "₹50L – ₹25Cr",
    tenure: "1–10 yrs",
    rate: "9.5%",
  },
  {
    name: "Invoice Financing",
    description: "Turn unpaid invoices into working capital.",
    icon: "file",
    amount: "₹10L – ₹5Cr",
    tenure: "30–180 days",
    rate: "13%",
  },
  {
    name: "Overdraft Facility",
    description: "A credit line you pay for only when you use it.",
    icon: "card",
    amount: "₹25L – ₹5Cr",
    tenure: "Revolving",
    rate: "11%",
  },
];

/** Business loan list from public/section_bis — compact table rows. */
export function BusinessLoanProducts() {
  return (
    <section
      id="business-products"
      className="bg-white py-16 text-[#1A2B56] sm:py-20"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <div className="text-center">
          <h2 className="font-agrandir text-[clamp(1.75rem,3.6vw,2.75rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
            Business Loans
          </h2>
          <p className="mt-3 text-base text-[#5b6b82]">
            From working capital to expansion, pick the loan that fits your
            business.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-2xl border border-[#d9e6f4] sm:mt-12">
          <div className="hidden grid-cols-[1fr_140px_110px_90px_110px] gap-4 bg-[#eaf6ff] px-6 py-3 text-xs font-semibold tracking-wider text-[#1A6FB5] uppercase md:grid">
            <span>Loan</span>
            <span>Amount</span>
            <span>Tenure</span>
            <span>Rate from</span>
            <span />
          </div>

          <ul className="divide-y divide-[#e4eef8]">
            {LOANS.map((loan) => (
              <li
                key={loan.name}
                className="grid gap-4 px-5 py-5 transition-colors hover:bg-[#f7fbff] sm:px-6 md:grid-cols-[1fr_140px_110px_90px_110px] md:items-center"
              >
                <div className="flex items-center gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#e8f5ff] text-[#1A6FB5]">
                    <Icon name={loan.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="flex flex-wrap items-center gap-2 font-semibold text-[#1A2B56]">
                      {loan.name}
                      {loan.popular ? (
                        <span className="rounded-full bg-[#40B5FF] px-2 py-0.5 text-[10px] font-semibold text-white">
                          Popular
                        </span>
                      ) : null}
                    </p>
                    <p className="text-sm text-[#5b6b82]">{loan.description}</p>
                  </div>
                </div>

                <dl className="grid grid-cols-3 gap-3 text-sm md:contents">
                  <div>
                    <dt className="text-xs text-[#8b95a6] md:hidden">Amount</dt>
                    <dd className="font-semibold text-[#1A2B56]">
                      {loan.amount}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8b95a6] md:hidden">Tenure</dt>
                    <dd className="font-semibold text-[#1A2B56]">
                      {loan.tenure}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#8b95a6] md:hidden">
                      Rate from
                    </dt>
                    <dd className="font-semibold text-[#1A6FB5]">{loan.rate}</dd>
                  </div>
                </dl>

                <EligibilityLink
                  product="business"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#40B5FF] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1A6FB5]"
                >
                  Apply
                  <Icon name="arrowRight" className="h-4 w-4" />
                </EligibilityLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
