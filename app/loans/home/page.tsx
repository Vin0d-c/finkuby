import type { Metadata } from "next";
import { BankPartners } from "@/components/home/bank-partners";
import { CtaBanner } from "@/components/home/cta-banner";
import { EmiCalculator } from "@/components/home/emi-calculator";
import { HomeHouseSpotlight } from "@/components/loans/home-house-spotlight";
import { HomeLoanRates } from "@/components/loans/home-loan-rates";
import { LoanAchievements } from "@/components/loans/loan-achievements";
import { LoanFaq, type LoanFaqItem } from "@/components/loans/loan-faq";
import { LoanHeroPanel } from "@/components/loans/loan-hero-panel";
import { LoanProcess } from "@/components/loans/loan-process";
import { WhyChooseFinkuby } from "@/components/loans/why-choose-finkuby";
import { InnerHero, PageShell } from "@/components/page-shell";
import { products } from "@/lib/site";

const product = products.find((p) => p.slug === "home-loan")!;

export const metadata: Metadata = {
  title: "Home Loan | Finkuby — Buy or Build Your Dream Home",
  description:
    "Compare home loan offers from RBI-regulated bank partners. Rates from 7.10% p.a., balance transfer options, and long tenures up to 30 years with Finkuby.",
  keywords: [
    "home loan india",
    "house loan rates",
    "finkuby home loan",
    "home loan balance transfer",
    "compare home loan offers",
  ],
  alternates: { canonical: "/loans/home" },
  openGraph: { url: "/loans/home" },
};

const trust = [
  { value: "RBI", label: "Regulated partners" },
  { value: "100%", label: "Digital process" },
  { value: "BT", label: "Balance transfer" },
  { value: "₹10 Cr", label: "Max loan amount" },
] as const;

const faqs: LoanFaqItem[] = [
  {
    q: "What home loan amount can I get through Finkuby?",
    a: "Depending on income, property value, and partner bank, home loans can go up to ₹10 crores. Your eligible amount is shown after a quick eligibility check.",
  },
  {
    q: "Can I transfer my existing home loan?",
    a: "Yes. Several partners support balance transfer with lower rates and top-up options. We match you with lenders that can refinance your current loan.",
  },
  {
    q: "How long does home loan approval take?",
    a: "Eligibility matching is fast. Final sanction depends on property verification and documents — often within a few days once papers are complete.",
  },
  {
    q: "Are there prepayment charges on home loans?",
    a: "Many floating-rate home loans allow zero or low prepayment charges. We surface each offer’s foreclosure rules clearly before you apply.",
  },
  {
    q: "Do you finance under-construction properties?",
    a: "Yes, subject to partner bank policies and project approval. Share project details during eligibility and we’ll show matching offers.",
  },
];

export default function HomeLoanPage() {
  return (
    <PageShell fadeHeader>
      <InnerHero dots={false} id="top" variant="sky">
        <LoanHeroPanel
          product="home"
          title={
            <>
              Turning Your Dream Home{" "}
              <span className="block text-white">Into Reality</span>
            </>
          }
          description={
            <>
              {product.description} Compare RBI-regulated partners with rates{" "}
              {product.rate}, flexible tenures, and a digital journey from apply
              to sanction.
            </>
          }
          trust={trust}
          imageSrc="/homeloan.png"
          imageAlt="Person searching for a dream home"
          imageClassName="max-w-lg lg:max-w-xl lg:scale-110"
        />
      </InnerHero>

      <LoanProcess product="home" />

      <LoanAchievements />

      <HomeHouseSpotlight />

      <WhyChooseFinkuby product="home" />

      <HomeLoanRates />

      <EmiCalculator
        heading="Choose Your Loan. Plan Your EMI."
        productKey="home"
      />

      <BankPartners heading="Banking Partners" />

      <section className="bg-[#f7fbff] py-20 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-agrandir text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5b6b82]">
              Quick answers about Finkuby home loans.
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
