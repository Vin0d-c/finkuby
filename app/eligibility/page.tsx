import type { Metadata } from "next";
import { EligibilityPage } from "@/components/eligibility/eligibility-page";

export const metadata: Metadata = {
  title: "Check Loan Eligibility | Finkuby",
  description:
    "Answer a few quick questions and Finkuby will match you with loan options from RBI-regulated bank partners.",
  alternates: { canonical: "/eligibility" },
  openGraph: { url: "/eligibility" },
};

export default function EligibilityRoutePage() {
  return <EligibilityPage />;
}
