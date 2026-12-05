import type { Metadata } from "next";
import { BankPartners } from "@/components/home/bank-partners";
import { CtaBanner } from "@/components/home/cta-banner";
import { EmiCalculator } from "@/components/home/emi-calculator";
import { BusinessLoanProducts } from "@/components/loans/business-loan-products";
import { IndustrySolutions } from "@/components/loans/industry-solutions";
import { LoanAchievements } from "@/components/loans/loan-achievements";
import { LoanFaq, type LoanFaqItem } from "@/components/loans/loan-faq";
import { LoanHeroPanel } from "@/components/loans/loan-hero-panel";
import { LoanProcess } from "@/components/loans/loan-process";
import { WhyChooseFinkuby } from "@/components/loans/why-choose-finkuby";
import { InnerHero, PageShell } from "@/components/page-shell";
import { products } from "@/lib/site";

const product = products.find((p) => p.slug === "business-loan")!;

export const metadata: Metadata = {
  title: "Business Loan | Finkuby — Grow Your Business Faster",
  description:
    "Compare business loan offers from RBI-regulated bank partners. Rates from 14% p.a., collateral-free options, and fast disbursal with Finkuby.",
  keywords: [
    "business loan india",
    "unsecured business loan",
    "finkuby business loan",
    "sme loan",
    "compare business loan offers",
  ],
  alternates: { canonical: "/loans/business" },
  openGraph: { url: "/loans/business" },
};

const trust = [
  { value: "RBI", label: "Regulated partners" },
  { value: "100%", label: "Digital process" },
  { value: "SME", label: "Business friendly" },
  { value: "₹75L", label: "Max loan amount" },
] as const;

const faqs: LoanFaqItem[] = [
  {
    q: "What business loan amount can I get through Finkuby?",
    a: "Depending on turnover, vintage, and partner bank, business loans can go up to ₹75 lakhs. Your eligible amount is shown after a quick eligibility check.",
  },
  {
    q: "Are collateral-free business loans available?",
    a: "Yes. Several partners offer unsecured business loans based on cash flow and credit profile. Secured options may unlock higher limits when needed.",
  },
  {
    q: "How fast is disbursal for business loans?",
    a: "With complete documents, many partners can disburse within 48 hours after sanction. Timeline varies by bank and verification steps.",
  },
  {
    q: "Can startups apply?",
    a: "Most lenders prefer at least 1–2 years of operations. Newer businesses may still qualify with strong banking and alternate income proof — check eligibility to see matches.",
  },
  {
    q: "What can I use a business loan for?",
    a: "Working capital, inventory, equipment, expansion, and other business needs. End-use rules depend on the partner offer and are shown upfront.",
  },
];

export default function BusinessLoanPage() {
  return (
    <PageShell fadeHeader>
      <InnerHero dots={false} id="top" variant="sky">
        <LoanHeroPanel
          product="business"
          title={
            <>
              Launch Your Business{" "}
              <span className="block text-white">With Confidence</span>
            </>
          }
          description={
            <>
              {product.description} Compare RBI-regulated partners with rates{" "}
              {product.rate} and a digital journey from apply to disbursal.
            </>
          }
          trust={trust}
          imageSrc="/buiss.png"
          imageAlt="Business deal illustration"
          imageClassName="max-w-[28rem] lg:max-w-xl lg:scale-105"
        />
      </InnerHero>

      <LoanProcess product="business" />

      <LoanAchievements />

      <IndustrySolutions />

      <WhyChooseFinkuby product="business" />

      <BusinessLoanProducts />

      <EmiCalculator
        heading="Choose Your Loan. Plan Your EMI."
        productKey="business"
      />

      <BankPartners heading="Banking Partners" />

      <section className="bg-[#f7fbff] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-agrandir text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5b6b82]">
              Quick answers about Finkuby business loans.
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
