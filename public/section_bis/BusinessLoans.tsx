import Link from "next/link";
import { ArrowRight, Briefcase, Building2, CreditCard, FileText, Wallet, Wrench, type LucideIcon } from "lucide-react";

type Loan = {
  name: string;
  description: string;
  icon: LucideIcon;
  amount: string;
  tenure: string;
  rate: string;
  popular?: boolean;
  href: string;
};

const LOANS: Loan[] = [
  { name: "Working Capital Loan", description: "Flexible short-term funding for daily operations.", icon: Wallet, amount: "₹5L – ₹2Cr", tenure: "6–36 mo", rate: "14%", popular: true, href: "/business-loans/working-capital" },
  { name: "Term Loan", description: "Fund expansion, hiring or long-term growth.", icon: Briefcase, amount: "₹10L – ₹5Cr", tenure: "1–7 yrs", rate: "12%", href: "/business-loans/term-loan" },
  { name: "Equipment Financing", description: "Buy machinery and tech without large upfront cost.", icon: Wrench, amount: "₹5L – ₹3Cr", tenure: "1–5 yrs", rate: "11%", href: "/business-loans/equipment" },
  { name: "MSME Loan", description: "Government-backed schemes with subsidized rates.", icon: Building2, amount: "₹50L – ₹25Cr", tenure: "1–10 yrs", rate: "9.5%", href: "/business-loans/msme" },
  { name: "Invoice Financing", description: "Turn unpaid invoices into working capital.", icon: FileText, amount: "₹10L – ₹5Cr", tenure: "30–180 days", rate: "13%", href: "/business-loans/invoice" },
  { name: "Overdraft Facility", description: "A credit line you pay for only when you use it.", icon: CreditCard, amount: "₹25L – ₹5Cr", tenure: "Revolving", rate: "11%", href: "/business-loans/overdraft" },
];

export default function BusinessLoans() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#1A2B56] sm:text-4xl">Business Loans</h2>
          <p className="mt-3 text-slate-600">From working capital to expansion, pick the loan that fits your business.</p>
        </div>

        <div className="mt-12 overflow-hidden rounded-2xl border border-slate-200">
          {/* column headings (desktop) */}
          <div className="hidden grid-cols-[1fr_140px_110px_90px_110px] gap-4 bg-blue-50 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-blue-700 md:grid">
            <span>Loan</span>
            <span>Amount</span>
            <span>Tenure</span>
            <span>Rate from</span>
            <span />
          </div>

          <ul className="divide-y divide-slate-200">
            {LOANS.map((l) => {
              const Icon = l.icon;
              return (
                <li
                  key={l.name}
                  className="grid gap-4 px-6 py-5 transition-colors hover:bg-slate-50 md:grid-cols-[1fr_140px_110px_90px_110px] md:items-center"
                >
                  <div className="flex items-center gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="flex flex-wrap items-center gap-2 font-semibold text-[#1A2B56]">
                        {l.name}
                        {l.popular && (
                          <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-semibold text-white">Popular</span>
                        )}
                      </p>
                      <p className="text-sm text-slate-500">{l.description}</p>
                    </div>
                  </div>

                  {/* stats: labelled on mobile, plain columns on desktop */}
                  <dl className="grid grid-cols-3 gap-3 text-sm md:contents">
                    <div>
                      <dt className="text-xs text-slate-500 md:hidden">Amount</dt>
                      <dd className="font-semibold text-[#1A2B56]">{l.amount}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500 md:hidden">Tenure</dt>
                      <dd className="font-semibold text-[#1A2B56]">{l.tenure}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-slate-500 md:hidden">Rate from</dt>
                      <dd className="font-semibold text-blue-600">{l.rate}</dd>
                    </div>
                  </dl>

                  <Link
                    href={l.href}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
                  >
                    Apply <ArrowRight className="h-4 w-4" />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
