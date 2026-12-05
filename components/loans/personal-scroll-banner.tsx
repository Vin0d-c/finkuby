"use client";

import { useEffect, useState } from "react";
import { EligibilityLink } from "@/components/eligibility-link";
import { Icon } from "@/components/ui";

/** Sticky bottom CTA that appears after the visitor scrolls past the hero. */
export function PersonalScrollBanner({
  rate,
  maxAmount = "₹1 Cr",
}: {
  rate: string;
  maxAmount?: string;
}) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const rateLabel = rate.replace(/^from\s+/i, "").replace(/\s*p\.a\.\s*$/i, "");

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;

    const update = () => {
      const { bottom } = hero.getBoundingClientRect();
      // Show once the hero has fully left the viewport.
      setVisible(bottom <= 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  if (dismissed) return null;

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 transition-all duration-300 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="relative flex w-full items-center justify-center gap-4 bg-[radial-gradient(120%_140%_at_50%_40%,#2a6fd4_0%,#1A2B56_55%,#0f1c3a_100%)] px-4 py-3.5 text-white shadow-[0_-10px_36px_rgba(15,28,58,0.45)] sm:gap-6 sm:px-8 sm:py-4 lg:px-12">
        <p className="min-w-0 flex-1 text-center text-[clamp(0.95rem,2.4vw,1.65rem)] font-bold tracking-tight sm:flex-none">
          Get up to {maxAmount} starting at {rateLabel}*
        </p>
        <EligibilityLink
          product="personal"
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-bold text-[#111827] sm:px-5 sm:text-base"
        >
          Apply Now
          <Icon name="arrowRight" className="h-4 w-4" />
        </EligibilityLink>
        <button
          type="button"
          aria-label="Dismiss banner"
          onClick={() => setDismissed(true)}
          className="absolute top-1/2 right-2 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-full text-white/65 transition-colors hover:bg-white/10 hover:text-white sm:right-3"
        >
          <Icon name="close" className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
