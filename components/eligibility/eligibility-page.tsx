"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui";
import { takePendingEligibilityLoan } from "@/lib/eligibility-selection";
import {
  estimateEligibility,
  saveEligibilityResult,
} from "@/lib/eligibility-result";
import {
  DASHBOARD_URL,
  ELIGIBILITY_OPTIONS_URL,
  calculatorProducts,
} from "@/lib/site";

const loanOptions = calculatorProducts.filter((p) => p.inPicker);

const fieldClass =
  "mt-1 w-full rounded-xl border border-[#d5e3f2] bg-white px-3.5 py-2.5 text-[14px] font-medium text-[#1A2B56] outline-none transition-[border-color,box-shadow] placeholder:font-normal placeholder:text-[#9aa8bc] focus:border-[#40B5FF] focus:ring-3 focus:ring-[#40B5FF]/20 sm:mt-1.5 sm:px-4 sm:py-3 sm:text-[15px]";

/** Full eligibility page — matches the Check Your Loan Eligibility layout. */
export function EligibilityPage() {
  const router = useRouter();
  const [loanType, setLoanType] = useState("personal");
  const [loanMenuOpen, setLoanMenuOpen] = useState(false);
  const loanMenuRef = useRef<HTMLDivElement>(null);
  const [income, setIncome] = useState("");
  const [existingEmiAmount, setExistingEmiAmount] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [pincode, setPincode] = useState("");
  const [hasCcObligations, setHasCcObligations] = useState(false);
  const [ccObligationAmount, setCcObligationAmount] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const selectedLoan = loanOptions.find((item) => item.key === loanType);

  useEffect(() => {
    const pending = takePendingEligibilityLoan();
    if (!pending) return;
    if (loanOptions.some((item) => item.key === pending)) {
      setLoanType(pending);
    }
  }, []);

  useEffect(() => {
    if (!loanMenuOpen) return;
    const onPointer = (event: PointerEvent) => {
      if (!loanMenuRef.current?.contains(event.target as Node)) {
        setLoanMenuOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLoanMenuOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [loanMenuOpen]);

  const checkEligibility = () => {
    setSubmitting(true);
    const incomeN = Number(income.replace(/[^0-9]/g, "")) || 55_000;
    const emiN = Number(existingEmiAmount.replace(/[^0-9]/g, "")) || 0;
    const result = estimateEligibility({
      loanKey: loanType || "personal",
      income: incomeN,
      emi: emiN,
      companyName,
    });
    saveEligibilityResult(result);
    window.setTimeout(() => {
      router.push(ELIGIBILITY_OPTIONS_URL);
    }, 250);
  };

  return (
    <main className="min-h-svh bg-[#f4f7fb] lg:h-svh lg:overflow-hidden">
      <div className="mx-auto grid max-w-[1400px] items-start gap-5 px-5 pt-4 pb-6 sm:gap-8 sm:px-8 sm:py-8 lg:h-full lg:grid-cols-2 lg:items-center lg:gap-10 lg:px-12 lg:py-6 xl:gap-14">
        <div className="max-w-xl lg:pt-0">
          <Link
            href="/"
            aria-label="Finkuby Technologies home"
            className="inline-flex"
          >
            <Image
              src="/finkubylogo-4.png"
              alt="Finkuby Technologies"
              width={260}
              height={64}
              priority
              className="h-9 w-auto object-contain sm:h-12 lg:h-11"
            />
          </Link>

          <h1 className="font-agrandir mt-4 text-[clamp(1.75rem,3.8vw,2.75rem)] leading-[1.08] font-bold tracking-[-0.03em] text-[#1A2B56] sm:mt-8 lg:mt-6">
            Check Your Loan Eligibility
          </h1>
          <div className="mt-2 h-1 w-14 rounded-full bg-[#40B5FF] sm:mt-2.5" />
          <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#5b6b82] sm:mt-4 sm:text-base lg:text-[15px]">
            Answer a few quick questions and we&apos;ll find loan options that
            suit you.
          </p>

          {/* Desktop only — sits under the intro in the left column. */}
          <div className="mt-6 hidden w-full max-w-md lg:mt-5 lg:block">
            <Image
              src="/elig.png"
              alt=""
              width={800}
              height={600}
              className="h-auto max-h-[min(38svh,18rem)] w-full object-contain object-left"
              priority
            />
            <p className="mt-2.5 text-center text-sm font-medium text-[#5b6b82] lg:text-left">
              Your data is safe with us
            </p>
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-[#e3eaf4] bg-white p-4 shadow-[0_18px_48px_rgba(26,43,86,0.08)] sm:rounded-[1.75rem] sm:p-6 md:p-7 lg:max-h-[calc(100svh-3rem)] lg:overflow-y-auto">
          <div className="grid gap-3.5 sm:gap-4">
            <div ref={loanMenuRef} className="relative grid">
              <span className="text-sm font-semibold text-[#1A2B56]">
                Loan Type <span className="text-[#ef4444]">*</span>
              </span>
              <button
                type="button"
                aria-haspopup="listbox"
                aria-expanded={loanMenuOpen}
                onClick={() => setLoanMenuOpen((open) => !open)}
                className={`${fieldClass} flex cursor-pointer items-center justify-between gap-3 text-left ${
                  loanMenuOpen
                    ? "border-[#40B5FF] shadow-[0_0_0_3px_rgba(64,181,255,0.18)]"
                    : ""
                }`}
              >
                <span>{selectedLoan?.label ?? "Select loan type"}</span>
                <Icon
                  name="chevron"
                  className={`h-4 w-4 shrink-0 text-[#1A2B56] transition-transform ${
                    loanMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {loanMenuOpen ? (
                <ul
                  role="listbox"
                  aria-label="Loan types"
                  className="absolute top-[calc(100%+0.4rem)] right-0 left-0 z-30 max-h-56 overflow-auto rounded-xl border border-[#d5e3f2] bg-white py-1.5 shadow-[0_16px_40px_rgba(26,43,86,0.14)]"
                >
                  {loanOptions.map((item) => {
                    const selected = item.key === loanType;
                    return (
                      <li key={item.key} role="option" aria-selected={selected}>
                        <button
                          type="button"
                          onClick={() => {
                            setLoanType(item.key);
                            setLoanMenuOpen(false);
                          }}
                          className={`flex w-full px-4 py-2.5 text-left text-[15px] ${
                            selected
                              ? "font-semibold text-[#1A2B56]"
                              : "font-medium text-[#3d4f69]"
                          }`}
                        >
                          {item.label}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : null}
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-3">
              <label className="grid content-start">
                <span className="text-sm font-semibold text-[#1A2B56]">
                  Net Monthly Income <span className="text-[#ef4444]">*</span>
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  placeholder="e.g. 55,000"
                  value={income}
                  onChange={(event) =>
                    setIncome(event.target.value.replace(/[^\d,]/g, ""))
                  }
                  className={fieldClass}
                />
              </label>

              <div className="grid content-start">
                <label className="grid">
                  <span className="text-sm font-semibold text-[#1A2B56]">
                    Existing EMI Obligations{" "}
                    <span className="text-[#ef4444]">*</span>
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="e.g. 3,000"
                    value={existingEmiAmount}
                    onChange={(event) =>
                      setExistingEmiAmount(
                        event.target.value.replace(/[^\d,]/g, ""),
                      )
                    }
                    className={fieldClass}
                  />
                </label>
                <span className="mt-1 text-xs text-[#8b95a6]">
                  Enter 0 if you have none
                </span>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 sm:gap-3">
              <div className="grid content-start">
                <label className="grid">
                  <span className="text-sm font-semibold text-[#1A2B56]">
                    Your Company Name <span className="text-[#ef4444]">*</span>
                  </span>
                  <input
                    type="text"
                    autoComplete="organization"
                    placeholder="Your employer"
                    value={companyName}
                    onChange={(event) => setCompanyName(event.target.value)}
                    className={fieldClass}
                  />
                </label>
                <span className="mt-1 text-xs text-[#8b95a6]">
                  Pick your company from the list or type your employer name
                  manually.
                </span>
              </div>

              <label className="grid content-start">
                <span className="text-sm font-semibold text-[#1A2B56]">
                  Current Residence Pincode{" "}
                  <span className="text-[#ef4444]">*</span>
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  autoComplete="postal-code"
                  placeholder="6-digit pincode"
                  value={pincode}
                  onChange={(event) =>
                    setPincode(event.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  className={fieldClass}
                />
              </label>
            </div>

            <div className="rounded-xl border border-dashed border-[#40B5FF]/45 bg-[#eaf6ff] px-3.5 py-3">
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={hasCcObligations}
                  onChange={(event) => {
                    setHasCcObligations(event.target.checked);
                    if (!event.target.checked) setCcObligationAmount("");
                  }}
                  className="h-4 w-4 shrink-0 rounded border-[#40B5FF]/50 accent-[#40B5FF]"
                />
                <span className="text-sm font-semibold text-[#1A2B56]">
                  I also have credit card obligations
                </span>
              </label>
              {hasCcObligations ? (
                <label className="mt-2.5 grid">
                  <span className="text-sm font-semibold text-[#1A2B56]">
                    Credit Card Outstanding{" "}
                    <span className="text-[#ef4444]">*</span>
                  </span>
                  <input
                    type="text"
                    inputMode="numeric"
                    placeholder="e.g. 50,000"
                    value={ccObligationAmount}
                    onChange={(event) =>
                      setCcObligationAmount(
                        event.target.value.replace(/[^\d,]/g, ""),
                      )
                    }
                    className={fieldClass}
                  />
                  <span className="mt-1 text-xs text-[#8b95a6]">
                    Total balance on all your cards
                  </span>
                </label>
              ) : null}
            </div>

            <button
              type="button"
              disabled={submitting}
              onClick={checkEligibility}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#40B5FF] px-5 py-3 text-[15px] font-semibold text-white disabled:opacity-70"
            >
              {submitting ? "Checking…" : "Check Eligibility"}
              <Icon name="arrowRight" className="h-4 w-4" />
            </button>

            <div className="relative text-center">
              <div
                aria-hidden
                className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-[#e3eaf4]"
              />
              <span className="relative inline-flex bg-white px-2 text-[#40B5FF]">
                <Icon name="shield" className="h-4 w-4" />
              </span>
            </div>

            <p className="flex items-center justify-center gap-1.5 text-center text-xs text-[#8b95a6]">
              <Icon name="lock" className="h-3.5 w-3.5" />
              Your information is secure and will not be shared.
            </p>

            <p className="text-center text-sm text-[#5b6b82]">
              Already signed in?{" "}
              <Link
                href={DASHBOARD_URL}
                className="font-semibold text-[#2A9EF5] underline underline-offset-2"
              >
                Go to dashboard
              </Link>
            </p>
          </div>
        </div>

        {/* Mobile only — compact image below the form card. */}
        <div className="mx-auto w-full max-w-[16rem] lg:hidden">
          <Image
            src="/elig.png"
            alt=""
            width={800}
            height={600}
            className="mx-auto h-auto max-h-[22svh] w-full object-contain"
            priority
          />
          <p className="mt-2 text-center text-xs font-medium text-[#5b6b82]">
            Your data is safe with us
          </p>
        </div>
      </div>
    </main>
  );
}
