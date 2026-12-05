"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui";
import {
  estimateEligibility,
  saveEligibilityResult,
} from "@/lib/eligibility-result";
import { ELIGIBILITY_OPTIONS_URL, calculatorProducts } from "@/lib/site";

const loanOptions = calculatorProducts.filter((p) => p.inPicker);

const fieldClass =
  "mt-1.5 w-full rounded-xl border border-[#d5e3f2] bg-white px-3.5 py-2.5 text-[14px] font-medium text-[#1A2B56] outline-none transition-[border-color,box-shadow] placeholder:font-normal placeholder:text-[#9aa8bc] focus:border-[#40B5FF] focus:ring-3 focus:ring-[#40B5FF]/20";

type Props = {
  onClose?: () => void;
  defaultLoanType?: string;
  title?: string;
  titleId?: string;
};

/** Compact eligibility card used in personal + home hero pop swaps. */
export function EligibilityQuickForm({
  onClose,
  defaultLoanType = "personal",
  title = "Check Eligibility",
  titleId,
}: Props) {
  const router = useRouter();
  const [loanType, setLoanType] = useState(defaultLoanType);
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

  useEffect(() => {
    if (!onClose) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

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
    <div className="rounded-3xl border border-[#e8eef5] bg-white p-5 pb-6 shadow-[0_10px_32px_rgba(26,43,86,0.06)] sm:rounded-[1.75rem] sm:p-6 sm:pb-7">
      <div className="flex items-center justify-between gap-3">
        <p id={titleId} className="text-sm font-bold text-[#1A2B56]">
          {title}
        </p>
        {onClose ? (
          <button
            type="button"
            aria-label="Close form"
            onClick={onClose}
            className="grid h-8 w-8 place-items-center rounded-full text-[#8b95a6] transition-colors hover:bg-[#f0f5fb] hover:text-[#1A2B56]"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        ) : null}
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
            <label className="mt-3 grid">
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
  );
}
