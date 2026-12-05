import type { Metadata } from "next";
import { BankPartners } from "@/components/home/bank-partners";
import { CtaBanner } from "@/components/home/cta-banner";
import { EmiCalculator } from "@/components/home/emi-calculator";
import { LoanAchievements } from "@/components/loans/loan-achievements";
import { LoanFaq, type LoanFaqItem } from "@/components/loans/loan-faq";
import { LoanHeroPanel } from "@/components/loans/loan-hero-panel";
import { LoanProcess } from "@/components/loans/loan-process";
import { PropertyKeyBenefits } from "@/components/loans/property-key-benefits";
import { PropertyLoanOffers } from "@/components/loans/property-loan-offers";
import { WhyChooseFinkuby } from "@/components/loans/why-choose-finkuby";
import { InnerHero, PageShell } from "@/components/page-shell";
import { products } from "@/lib/site";

const product = products.find((p) => p.slug === "loan-against-property")!;

export const metadata: Metadata = {
  title: "Loan on Property | Finkuby — Unlock Your Property Value",
  description:
    "Compare loan against property offers from RBI-regulated bank partners. Rates from 8.85% p.a., high loan amounts up to ₹15 crores, and a digital journey with Finkuby.",
  keywords: [
    "loan against property india",
    "loan on property",
    "finkuby lap",
    "mortgage loan india",
    "compare loan against property rates",
  ],
  alternates: { canonical: "/loans/property" },
  openGraph: { url: "/loans/property" },
};

const trust = [
  { value: "RBI", label: "Regulated partners" },
  { value: "100%", label: "Digital process" },
  { value: "Keep", label: "Using your property" },
  { value: "₹15 Cr", label: "Max loan amount" },
] as const;

const faqs: LoanFaqItem[] = [
  {
    q: "What is a Loan on Property?",
    a: "A Loan on Property (Loan Against Property) lets you borrow against the market value of your residential or commercial property while you continue to use it. Funds can support business, education, renovation, or other needs.",
  },
  {
    q: "How much can I get as a Loan Against Property?",
    a: "Depending on property value, income, and partner bank, amounts can go up to ₹15 crores. Your eligible amount is shown after a quick eligibility check.",
  },
  {
    q: "Can I still live in or use the property?",
    a: "Yes. You keep possession and use of the property. The lender holds a charge on it as security until the loan is repaid.",
  },
  {
    q: "Which properties are eligible?",
    a: "Most partners accept residential and select commercial properties with clear title. Under-construction and disputed properties may not qualify — eligibility matching shows what applies to you.",
  },
  {
    q: "How long does approval take?",
    a: "Eligibility matching is fast. Final sanction depends on property valuation, legal verification, and documents — often within a few days once papers are complete.",
  },
];

export default function LoanOnPropertyPage() {
  return (
    <PageShell fadeHeader>
      <InnerHero dots={false} id="top" variant="sky">
        <LoanHeroPanel
          product="lap"
          title={
            <>
              Unlock Your Property{" "}
              <span className="block text-white">Value Today</span>
            </>
          }
          description={
            <>
              {product.description} Compare RBI-regulated partners with rates{" "}
              {product.rate}, high ticket sizes, and a digital journey from apply
              to sanction.
            </>
          }
          trust={trust}
          imageSrc="/prop.png"
          imageAlt="Property loan illustration"
          imageClassName="max-w-md lg:max-w-lg"
        />
      </InnerHero>

      <LoanProcess product="lap" />

      <LoanAchievements />

      <WhyChooseFinkuby product="lap" />

      <PropertyKeyBenefits />

      <PropertyLoanOffers />

      <EmiCalculator
        heading="Choose Your Loan. Plan Your EMI."
        productKey="lap"
      />

      <BankPartners heading="Banking Partners" />

      <section className="bg-[#f7fbff] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-agrandir text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5b6b82]">
              Quick answers about Finkuby loans on property.
            </p>
          </div>
          <div className="mt-12">
            <LoanFaq items={faqs} />
          </div>
        </div>
      </section>

      <CtaBanner />
    </PageShell>
  );
}
