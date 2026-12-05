"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { EligibilityLink } from "@/components/eligibility-link";
import { ArrowUpRight, Icon } from "@/components/ui";
import {
  estimateEligibility,
  saveEligibilityResult,
} from "@/lib/eligibility-result";
import { ELIGIBILITY_OPTIONS_URL, calculatorProducts } from "@/lib/site";

const checkCtaClass =
  "group items-center gap-3 rounded-full bg-[#1A2B56] py-2 pr-2 pl-6 text-[0.95rem] font-semibold text-white shadow-[0_14px_28px_rgba(26,43,86,0.28)] transition-colors hover:bg-[#1A2B56] sm:pl-7 sm:text-base";

function CheckEligibilityGlyph() {
  return (
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1A2B56] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 sm:h-10 sm:w-10">
      <ArrowUpRight className="h-5 w-5" />
    </span>
  );
}

const loanOptions = calculatorProducts.filter((p) => p.inPicker);

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-[#d5e3f2] bg-white px-3.5 py-2.5 text-[14px] font-medium text-[#1A2B56] outline-none transition-[border-color,box-shadow] placeholder:font-normal placeholder:text-[#9aa8bc] focus:border-[#40B5FF] focus:ring-3 focus:ring-[#40B5FF]/20";

type Props = {
  rate: string;
};

export function PersonalHeroPanel({ rate }: Props) {
  const router = useRouter();
  const [formOpen, setFormOpen] = useState(false);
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

  const trust = [
    { value: "RBI", label: "Regulated partners" },
    { value: "100%", label: "Digital process" },
    { value: "Same day", label: "Disbursal possible" },
    { value: "₹1 Cr", label: "Max loan amount" },
  ] as const;

  return (
    <>
      <div className="flex max-w-2xl flex-col justify-center lg:-translate-x-4 xl:-translate-x-6">
        <h1 className="text-[clamp(2.05rem,7.2vw,4rem)] leading-[1.06] font-black tracking-[-0.035em] text-[#1A2B56]">
          Instant Personal Loans{" "}
          <span className="block text-white [text-shadow:0_1px_14px_rgba(26,43,86,0.22)]">
            Up to ₹1 Crore
          </span>
        </h1>
        <p className="mt-5 max-w-xl text-[0.95rem] leading-relaxed text-[#1A2B56]/80 sm:mt-8 sm:text-base lg:text-lg">
          Compare offers from RBI-regulated banks and NBFCs. Check eligibility
          in minutes, with rates {rate} and a fully digital journey from apply
          to disbursal.
        </p>
        <div className="mt-7 flex flex-col items-start gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
          <EligibilityLink
            product="personal"
            className={`${checkCtaClass} inline-flex md:hidden`}
          >
            Apply instantly
            <CheckEligibilityGlyph />
          </EligibilityLink>
          <button
            type="button"
            onClick={() => setFormOpen(true)}
            className={`${checkCtaClass} hidden md:inline-flex`}
          >
            Apply instantly
            <CheckEligibilityGlyph />
          </button>
          <Link
            href="#calculator"
            className="inline-flex items-center rounded-full px-1 py-1 text-sm font-semibold text-[#1A2B56]/75 underline decoration-dotted decoration-2 underline-offset-[6px] transition-colors hover:text-[#1A2B56] sm:px-5 sm:py-3"
          >
            Calculate EMI
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-3 gap-y-3 text-[0.8rem] leading-snug text-[#1A2B56]/70 sm:mt-12 sm:gap-x-6 sm:gap-y-2 sm:text-sm">
          {trust.map((item) => (
            <li
              key={item.label}
              className="inline-flex min-w-0 items-baseline gap-1.5"
            >
              <span className="shrink-0 font-semibold text-[#1A2B56]">
                {item.value}
              </span>
              <span className="min-w-0">{item.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mx-auto mt-2 w-full max-w-[20rem] sm:mt-0 sm:max-w-md lg:mx-0 lg:max-w-lg lg:justify-self-end">
        <div
          className={`transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            formOpen
              ? "pointer-events-none absolute inset-0 translate-y-4 scale-[0.96] opacity-0 max-md:relative max-md:translate-y-0 max-md:scale-100 max-md:opacity-100"
              : "relative translate-y-0 scale-100 opacity-100"
          }`}
        >
          <Image
            src="/pros3.png"
            alt=""
            width={1200}
            height={1200}
            priority
            className="mx-auto h-auto max-h-[280px] w-full object-contain sm:max-h-[360px] lg:max-h-none"
          />
        </div>

        <div
          className={`hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:block ${
            formOpen
              ? "relative translate-y-0 opacity-100"
              : "pointer-events-none absolute inset-x-0 top-0 -translate-y-8 opacity-0"
          }`}
          aria-hidden={!formOpen}
          inert={!formOpen ? true : undefined}
        >
          <div className="rounded-3xl border border-[#e8eef5] bg-white p-5 shadow-[0_10px_32px_rgba(26,43,86,0.06)] sm:rounded-[1.75rem] sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold text-[#1A2B56]">Apply Instantly</p>
              <button
                type="button"
                aria-label="Close form"
                onClick={() => setFormOpen(false)}
                className="grid h-8 w-8 place-items-center rounded-full text-[#8b95a6] transition-colors hover:bg-[#f0f5fb] hover:text-[#1A2B56]"
              >
                <Icon name="close" className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 grid gap-4">
              <div ref={loanMenuRef} className="relative grid">
                <span className="text-sm font-semibold text-[#1A2B56]">
                  Loan Type <span className="text-[#ef4444]">*</span>
                </span>
                <button
                  type="button"
                  aria-haspopup="listbox"
                  aria-expanded={loanMenuOpen}
                  onClick={() => setLoanMenuOpen((open) => !open)}
                  className={`${fieldClass} flex cursor-pointer items-center justify-between gap-3 text-left`}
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
                    className="absolute top-[calc(100%+0.35rem)] right-0 left-0 z-30 max-h-48 overflow-auto rounded-xl border border-[#d5e3f2] bg-white py-1 shadow-[0_16px_40px_rgba(26,43,86,0.14)]"
                  >
                    {loanOptions.map((item) => (
                      <li key={item.key} role="option">
                        <button
                          type="button"
                          onClick={() => {
                            setLoanType(item.key);
                            setLoanMenuOpen(false);
                          }}
                          className={`flex w-full px-3.5 py-2.5 text-left text-sm transition-colors hover:bg-[#e8f6fd] ${
                            item.key === loanType
                              ? "font-semibold text-[#1A2B56]"
                              : "font-medium text-[#3d4f69]"
                          }`}
                        >
                          {item.label}
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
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
                      setPincode(
                        event.target.value.replace(/\D/g, "").slice(0, 6),
                      )
                    }
                    className={fieldClass}
                  />
                </label>
              </div>

              <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#40B5FF]/45 bg-[#eaf6ff] px-3.5 py-3">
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

              <div
                className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                  hasCcObligations ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <label className="grid pb-1">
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
                </div>
              </div>

              <button
                type="button"
                disabled={submitting}
                onClick={checkEligibility}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#40B5FF] px-5 py-3 text-sm font-semibold text-white disabled:opacity-70"
              >
                {submitting ? "Checking…" : "Check Eligibility"}
                <Icon name="arrowRight" className="h-4 w-4" />
              </button>

              <div className="relative pt-1 text-center">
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
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
