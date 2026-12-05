import Link from "next/link";

const rates = [
  {
    bank: "Bank of Maharashtra",
    rate: "7.00% – 9.65%",
    fee: "Up to 0.50%",
    tenure: "30 years",
  },
  {
    bank: "Bank of India",
    rate: "7.10% – 8.65%",
    fee: "₹1,500 – 0.50%",
    tenure: "30 years",
  },
  {
    bank: "SBI",
    rate: "7.25% – 9.20%",
    fee: "0.35% (₹5,000 – ₹15,000)",
    tenure: "30 years",
  },
  {
    bank: "Bank of Baroda",
    rate: "7.25% – 9.50%",
    fee: "Up to 0.50%",
    tenure: "30 years",
  },
  {
    bank: "Union Bank of India",
    rate: "7.25% – 9.60%",
    fee: "Up to 0.50%",
    tenure: "30 years",
  },
  {
    bank: "PNB",
    rate: "7.35% – 9.35%",
    fee: "Up to 0.35%",
    tenure: "30 years",
  },
  {
    bank: "Canara Bank",
    rate: "7.35% – 10.15%",
    fee: "0.50% (₹1,500 – ₹10,000)",
    tenure: "30 years",
  },
  {
    bank: "Central Bank of India",
    rate: "7.35% – 9.80%",
    fee: "0.50%",
    tenure: "30 years",
  },
  {
    bank: "IDBI Bank",
    rate: "7.40% – 12.25%",
    fee: "Up to 1.00%",
    tenure: "30 years",
  },
  {
    bank: "Indian Bank",
    rate: "7.40% – 9.40%",
    fee: "0.40% (max ₹5,000)",
    tenure: "30 years",
  },
  {
    bank: "HDFC Bank",
    rate: "7.90% – 9.60%",
    fee: "Up to 0.50%",
    tenure: "30 years",
  },
  {
    bank: "Axis Bank",
    rate: "8.35% – 9.35%",
    fee: "1.00%",
    tenure: "30 years",
  },
  {
    bank: "Kotak Mahindra Bank",
    rate: "8.65% – 9.25%",
    fee: "Up to 1.00%",
    tenure: "30 years",
  },
  {
    bank: "ICICI Bank",
    rate: "8.75% – 10.05%",
    fee: "Up to 0.50%",
    tenure: "30 years",
  },
] as const;

/** Home loan interest-rate comparison table for the home loan page. */
export function HomeLoanRates() {
  return (
    <section className="relative overflow-hidden bg-white py-16 sm:py-20 md:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,#E8F6FD_0%,#FFFFFF_100%)]"
      />
      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-[11px] font-semibold tracking-[0.18em] text-[#40B5FF] uppercase">
            Rate comparison
          </p>
          <h2 className="mt-3 font-agrandir text-[clamp(1.85rem,4vw,3rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
            Home Loan Interest Rates in India 2026
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5b6b82]">
            Compare current rates from India&apos;s top banks — updated 3
            December 2026.
          </p>
        </div>

        <div className="mt-10 overflow-hidden rounded-[1.35rem] bg-[#1A2B56] p-[1px] shadow-[0_18px_48px_rgba(26,43,86,0.12)] sm:mt-12">
          <div className="overflow-x-auto rounded-[1.3rem] bg-white">
            <table className="w-full min-w-[40rem] border-collapse text-sm">
              <thead>
                <tr className="bg-[#1A2B56] text-white">
                  <th className="px-5 py-4 text-left text-[12px] font-semibold tracking-[0.04em] uppercase sm:px-6">
                    Bank
                  </th>
                  <th className="px-5 py-4 text-center text-[12px] font-semibold tracking-[0.04em] uppercase sm:px-6">
                    Interest Rate (p.a.)
                  </th>
                  <th className="px-5 py-4 text-center text-[12px] font-semibold tracking-[0.04em] uppercase sm:px-6">
                    Processing Fee
                  </th>
                  <th className="px-5 py-4 text-center text-[12px] font-semibold tracking-[0.04em] uppercase sm:px-6">
                    Max Tenure
                  </th>
                </tr>
              </thead>
              <tbody>
                {rates.map((row, i) => (
                  <tr
                    key={row.bank}
                    className={`border-t border-[#eef3f9] transition-colors hover:bg-[#f3f9fd] ${
                      i % 2 === 0 ? "bg-white" : "bg-[#f8fbfe]"
                    }`}
                  >
                    <td className="px-5 py-3.5 text-left font-semibold text-[#1A2B56] sm:px-6">
                      {row.bank}
                    </td>
                    <td className="px-5 py-3.5 text-center sm:px-6">
                      <span className="inline-flex rounded-full bg-[#e8f8ee] px-3 py-1 text-[13px] font-semibold text-[#15803d]">
                        {row.rate}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-center text-[#5b6b82] sm:px-6">
                      {row.fee}
                    </td>
                    <td className="px-5 py-3.5 text-center font-medium text-[#1A2B56] sm:px-6">
                      {row.tenure}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="mt-6 text-center text-sm leading-relaxed text-[#8b95a6]">
          Rates are indicative and subject to change. Actual rate depends on
          your credit profile.{" "}
          <Link
            href="#partners"
            className="font-semibold text-[#1A2B56] underline decoration-[#40B5FF]/50 underline-offset-4 transition-colors hover:text-[#40B5FF]"
          >
            View all bank rates →
          </Link>
        </p>
      </div>
    </section>
  );
}
