"use client";

import { useState } from "react";

export type LoanFaqItem = { q: string; a: string };

const personalFaqs: LoanFaqItem[] = [
  {
    q: "How quickly can I get a personal loan through Finkuby?",
    a: "Most applications are matched in minutes. With complete documents, disbursal can happen the same day through our RBI-regulated bank partners.",
  },
  {
    q: "What is the maximum personal loan amount I can get?",
    a: "Depending on your profile and partner bank, personal loans can go up to ₹1 crore. Your eligible amount is shown after a quick eligibility check.",
  },
  {
    q: "Can I get a personal loan with a low credit score?",
    a: "A score above 750 unlocks the best rates, but several partners still consider profiles from 650+. We match you only with lenders that fit your score.",
  },
  {
    q: "Are there any hidden charges?",
    a: "No. Processing fees and charges are shown upfront for every offer before you apply — so you compare the full cost, not just the headline rate.",
  },
  {
    q: "Can I prepay my personal loan?",
    a: "Most partner offers allow part-prepayment or foreclosure. Terms vary by bank; we surface prepayment rules clearly on each offer.",
  },
];

export function LoanFaq({ items = personalFaqs }: { items?: LoanFaqItem[] }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-3xl divide-y divide-[#e3eaf4] rounded-2xl border border-[#e3eaf4] bg-white">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q}>
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-start gap-4 px-5 py-4 text-left sm:px-6 sm:py-5"
            >
              <span className="mt-0.5 text-xs font-semibold tracking-[0.14em] text-[#40B5FF] uppercase">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex-1 text-sm font-semibold text-[#1A2B56] sm:text-base">
                {item.q}
              </span>
              <span
                aria-hidden
                className={`mt-1 text-lg leading-none text-[#8b95a6] transition-transform ${isOpen ? "rotate-45" : ""}`}
              >
                +
              </span>
            </button>
            {isOpen ? (
              <p className="px-5 pb-5 pl-[3.25rem] text-sm leading-relaxed text-[#5b6b82] sm:px-6 sm:pb-6 sm:pl-[3.75rem]">
                {item.a}
              </p>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
