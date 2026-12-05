import type { Metadata } from "next";
import Image from "next/image";
import { EligibilityLink } from "@/components/eligibility-link";
import { BankPartners } from "@/components/home/bank-partners";
import { CtaBanner } from "@/components/home/cta-banner";
import { EmiCalculator } from "@/components/home/emi-calculator";
import { LoanAchievements } from "@/components/loans/loan-achievements";
import { LoanFaq } from "@/components/loans/loan-faq";
import { LoanProcess } from "@/components/loans/loan-process";
import { PersonalHeroPanel } from "@/components/loans/personal-hero-panel";
import { PersonalScrollBanner } from "@/components/loans/personal-scroll-banner";
import { PersonalUseCases } from "@/components/loans/personal-use-cases";
import { WhyChooseFinkuby } from "@/components/loans/why-choose-finkuby";
import { InnerHero, PageShell } from "@/components/page-shell";
import { Icon } from "@/components/ui";
import { banks, products } from "@/lib/site";

const product = products.find((p) => p.slug === "personal-loan")!;

export const metadata: Metadata = {
  title: "Personal Loan | Finkuby — Instant Paperless Credit",
  description:
    "Compare personal loan offers from RBI-regulated bank partners. Rates from 9.97% p.a., fast digital approval, and same-day disbursal with Finkuby.",
  keywords: [
    "personal loan india",
    "instant personal loan",
    "finkuby personal loan",
    "paperless personal loan",
    "compare personal loan rates",
  ],
  alternates: { canonical: "/loans/personal" },
  openGraph: { url: "/loans/personal" },
};

const eligibility = {
  salaried: [
    { title: "Age 21–60", body: "At the time of loan maturity" },
    { title: "Income ₹15,000+/mo", body: "Higher in metro cities" },
    { title: "1+ year work experience", body: "6 months with current employer" },
    { title: "Credit score 650+", body: "750+ for the best rates" },
  ],
  selfEmployed: [
    { title: "Age 25–65", body: "At the time of loan maturity" },
    { title: "2+ years business vintage", body: "Current business operational" },
    { title: "₹10L+ annual turnover", body: "Based on recent ITR" },
    { title: "Credit score 650+", body: "Clean repayment history preferred" },
  ],
} as const;

const docs = [
  { title: "PAN Card", body: "Identity & tax verification", icon: "card" as const },
  { title: "Aadhaar", body: "Address & KYC", icon: "scan" as const },
  { title: "Salary slips", body: "Last 3 months", icon: "briefcase" as const },
  { title: "Bank statements", body: "Last 6 months", icon: "building" as const },
] as const;

export default function PersonalLoanPage() {
  return (
    <PageShell fadeHeader>
      <InnerHero dots={false} id="top" variant="sky">
        <PersonalHeroPanel rate={product.rate} />
      </InnerHero>

      <section className="border-b border-[#e3eaf4] bg-white py-10">
        <div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-center gap-x-10 gap-y-4 px-5 sm:px-8 lg:px-12">
          {banks.slice(0, 6).map((bank) => (
            <div
              key={bank.name}
              className="flex h-10 items-center opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
            >
              <Image
                src={bank.logo}
                alt={bank.name}
                width={120}
                height={40}
                className="h-7 w-auto object-contain sm:h-8"
              />
            </div>
          ))}
        </div>
      </section>

      <LoanProcess product="personal" />

      <LoanAchievements />

      <PersonalUseCases />

      <WhyChooseFinkuby product="personal" />

      <EmiCalculator
        heading="Choose Your Loan. Plan Your EMI."
        productKey="personal"
      />
      <BankPartners heading="Banking Partners" />


      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-agrandir text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
              Am I Eligible for a Personal Loan?
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5b6b82]">
              Basic requirements for salaried and self-employed applicants.
              Final criteria vary by partner bank.
            </p>
          </div>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {(
              [
                ["For salaried professionals", eligibility.salaried],
                ["For self-employed / business", eligibility.selfEmployed],
              ] as const
            ).map(([heading, items]) => (
              <div
                key={heading}
                className="rounded-2xl border border-[#e3eaf4] bg-[#f7fbff] p-6 sm:p-8"
              >
                <h3 className="text-lg font-bold text-[#1A2B56]">{heading}</h3>
                <ul className="mt-5 space-y-4">
                  {items.map((item) => (
                    <li key={item.title} className="flex gap-3">
                      <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#40B5FF]/15 text-[#40B5FF]">
                        <Icon name="check" className="h-3 w-3" />
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-[#1A2B56]">
                          {item.title}
                        </span>
                        <span className="text-sm text-[#5b6b82]">
                          {item.body}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
                <EligibilityLink
                  product="personal"
                  className="mt-6 inline-flex rounded-full bg-[#1A2B56] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#40B5FF]"
                >
                  Check eligibility
                </EligibilityLink>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <h3 className="text-center text-xl font-bold text-[#1A2B56]">
              Documents for quick approval
            </h3>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {docs.map((doc) => (
                <div
                  key={doc.title}
                  className="rounded-2xl border border-[#e3eaf4] bg-white p-5 text-center"
                >
                  <span className="mx-auto grid h-11 w-11 place-items-center rounded-xl bg-[#eaf6ff] text-[#1A2B56]">
                    <Icon name={doc.icon} className="h-5 w-5" />
                  </span>
                  <p className="mt-3 text-sm font-semibold text-[#1A2B56]">
                    {doc.title}
                  </p>
                  <p className="mt-1 text-xs text-[#5b6b82]">{doc.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#f7fbff] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-agrandir text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5b6b82]">
              Quick answers about Finkuby personal loans.
            </p>
          </div>
          <div className="mt-12">
            <LoanFaq />
          </div>
        </div>
      </section>

      <CtaBanner />
      <PersonalScrollBanner
        rate={product.rate}
        maxAmount={product.maxLimit.replace(/^Up to\s+/i, "")}
      />
    </PageShell>
  );
}
