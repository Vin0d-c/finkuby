import type { Metadata } from "next";
import { HeroHeader } from "@/components/site-header";
import { Stats } from "@/components/home/stats";
import { Products } from "@/components/home/products";
import { EmiCalculator } from "@/components/home/emi-calculator";
import { LoanAchievements } from "@/components/loans/loan-achievements";
import { LoanProcess } from "@/components/loans/loan-process";
import { BankPartners } from "@/components/home/bank-partners";
import { Testimonials } from "@/components/home/testimonials";
import { CtaBanner } from "@/components/home/cta-banner";
import { HomeHero } from "@/components/home/home-hero";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Finkuby | Smart Loans & Paperless Credit Solutions for India",
  description:
    "Finkuby connects businesses and salaried professionals with RBI-regulated bank partners instantly. Get zero collateral loans, automated matching, and fast disbursals.",
  keywords: [
    "paperless credit solutions",
    "smart loans india",
    "instant business loans",
    "bank matchmaking fintech",
    "finkuby personal loans",
    "digital finance india",
  ],
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <>
      <main className="relative">
        {/* Fixed outside the hero stacking context so later sections can't cover it. */}
        <HeroHeader />
        <HomeHero />
        <Products />
        <Stats />
        <LoanProcess />
        <EmiCalculator />
        <BankPartners />
        <LoanAchievements />
        <Testimonials />
        <CtaBanner />
      </main>
      <SiteFooter />
    </>
  );
}
