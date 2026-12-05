"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui";
import { COPYRIGHT_YEAR, DASHBOARD_URL } from "@/lib/site";

const fieldClass =
  "mt-2 w-full rounded-lg border border-[#d5dde8] bg-white px-3.5 py-3 text-[15px] text-[#1A2B56] outline-none transition-[border-color,box-shadow] placeholder:text-[#a0aec0] focus:border-[#3b9eff] focus:ring-3 focus:ring-[#3b9eff]/18";

/** Soft CIBIL check — same swap flow as the bank View Offer page. */
export function CibilCheck() {
  /** Locked number from the account — display only, not editable. */
  const mobile = "98765 43210";
  const [step, setStep] = useState<"mobile" | "pan">("mobile");
  const [confirmNumber, setConfirmNumber] = useState(false);
  const [authorized, setAuthorized] = useState(false);
  const [pan, setPan] = useState("");
  const [dob, setDob] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  const onCheckScore = () => {
    setStep((current) => (current === "mobile" ? "pan" : "mobile"));
  };

  return (
    <div className="flex min-h-svh flex-col bg-[#f0f3f7] text-[#1A2B56]">
      <header className="bg-white shadow-[0_1px_0_rgba(26,43,86,0.06)]">
        <div className="mx-auto flex h-[64px] max-w-[1100px] items-center justify-between px-5 sm:h-[68px] sm:px-8">
          <Link href="/" aria-label="Finkuby Technologies home">
            <span className="relative block h-9 w-[126px] overflow-hidden sm:h-10 sm:w-[140px]">
              <Image
                src="/logo11.png"
                alt="Finkuby Technologies"
                fill
                sizes="140px"
                priority
                className="object-cover object-center"
              />
            </span>
          </Link>

          <div className="relative">
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-haspopup="menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="flex items-center gap-2"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#3b9eff] text-[12px] font-bold text-white">
                VV
              </span>
              <span className="hidden text-[13px] font-medium text-[#1A2B56] sm:inline">
                V V
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#f2e7a4] px-2 py-[3px] text-[11px] font-semibold text-[#7a6410]">
                <span aria-hidden className="text-[7px]">
                  ●
                </span>
                40%
              </span>
              <Icon
                name="chevron"
                className={`h-4 w-4 text-[#8b95a6] transition-transform ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>
            {menuOpen ? (
              <div
                role="menu"
                className="absolute top-[calc(100%+0.5rem)] right-0 z-20 min-w-[10rem] rounded-xl border border-[#e3eaf4] bg-white py-1.5 shadow-[0_12px_28px_rgba(26,43,86,0.12)]"
              >
                <Link
                  href={DASHBOARD_URL}
                  role="menuitem"
                  className="block px-3.5 py-2 text-sm font-medium text-[#1A2B56] hover:bg-[#f4f6f9]"
                  onClick={() => setMenuOpen(false)}
                >
                  Dashboard
                </Link>
              </div>
            ) : null}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[540px] flex-1 px-4 pt-8 pb-10 sm:px-5 sm:pt-10">
        {/* Title block — outside the form card */}
        <div className="flex flex-col items-center text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#b7d9f8] bg-[#eaf4fc] px-3 py-1.5 text-[12px] font-semibold text-[#2b7fd4] sm:text-[13px]">
            <Icon name="lock" className="h-3.5 w-3.5" />
            Zero impact on credit score
          </span>
          <h1 className="mt-4 text-[clamp(1.65rem,4vw,2rem)] leading-tight font-bold tracking-[-0.03em] text-[#1A2B56]">
            Check Your CIBIL Score
          </h1>
          <p className="mt-2 max-w-[26rem] text-[13px] leading-relaxed text-[#6b7a90] sm:text-[14px]">
            Enter your PAN number and email to check your CIBIL score and report
          </p>
        </div>

        <section className="mt-6 rounded-2xl border border-[#e2e8f0] bg-white px-5 py-6 shadow-[0_4px_24px_rgba(26,43,86,0.05)] sm:px-7 sm:py-7">
          {step === "pan" ? (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-[#f0c9a8] bg-[#fff6ed] px-3.5 py-3 text-[13px] leading-relaxed text-[#9a4b16]"
            >
              Invalid name or mobile number. Please continue with your PAN
            </div>
          ) : null}

          {step === "mobile" ? (
            <>
              <div className="grid">
                <span className="text-[13px] font-semibold text-[#1A2B56]">
                  Mobile Number
                </span>
                <div className="mt-2 flex items-center overflow-hidden rounded-lg border border-[#d5dde8] bg-[#f3f6fa]">
                  <span className="shrink-0 border-r border-[#d5dde8] px-3.5 py-3 text-[15px] font-semibold text-[#5b6b82]">
                    +91
                  </span>
                  <span
                    className="min-w-0 flex-1 px-3.5 py-3 text-[15px] font-semibold tracking-wide text-[#1A2B56]"
                    aria-label="Registered mobile number"
                  >
                    {mobile}
                  </span>
                </div>
              </div>

              <label className="mt-5 flex cursor-pointer items-start gap-3 rounded-xl border border-[#dce5ef] bg-white px-3.5 py-3.5">
                <input
                  type="checkbox"
                  checked={confirmNumber}
                  onChange={(event) => setConfirmNumber(event.target.checked)}
                  className="mt-0.5 h-[15px] w-[15px] shrink-0 rounded border-[#b8c5d6] accent-[#3b9eff]"
                />
                <span className="text-[13px] leading-relaxed text-[#3d4f69]">
                  I confirm it&apos;s my number.
                </span>
              </label>
            </>
          ) : (
            <div className="grid gap-5">
              <label className="grid">
                <span className="text-[13px] font-semibold text-[#1A2B56]">
                  PAN Number <span className="text-[#e11d48]">*</span>
                </span>
                <input
                  type="text"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="ABCDE1234F"
                  value={pan}
                  onChange={(event) =>
                    setPan(
                      event.target.value
                        .toUpperCase()
                        .replace(/[^A-Z0-9]/g, "")
                        .slice(0, 10),
                    )
                  }
                  className={fieldClass}
                />
              </label>

              <label className="grid">
                <span className="text-[13px] font-semibold text-[#1A2B56]">
                  Date of Birth <span className="text-[#e11d48]">*</span>
                </span>
                <input
                  type="date"
                  value={dob}
                  onChange={(event) => setDob(event.target.value)}
                  className={fieldClass}
                />
              </label>
            </div>
          )}

          <label className="mt-3 flex cursor-pointer items-start gap-3 rounded-xl border border-[#dce5ef] bg-white px-3.5 py-3.5">
            <input
              type="checkbox"
              checked={authorized}
              onChange={(event) => setAuthorized(event.target.checked)}
              className="mt-0.5 h-[15px] w-[15px] shrink-0 rounded border-[#b8c5d6] accent-[#3b9eff]"
            />
            <span className="text-[13px] leading-relaxed text-[#3d4f69]">
              I authorize Finkuby Technologies to act as my representative to
              fetch my credit information from TransUnion CIBIL &amp; Experian.
            </span>
          </label>

          <div className="mt-3 flex items-start gap-2.5 rounded-xl bg-[#f3f6fa] px-3.5 py-3">
            <Icon
              name="shield"
              className="mt-0.5 h-4 w-4 shrink-0 text-[#7a8799]"
            />
            <p className="text-[12px] leading-relaxed text-[#7a8799] sm:text-[13px]">
              Your information is securely used to assess your loan eligibility.
            </p>
          </div>

          <button
            type="button"
            onClick={onCheckScore}
            className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#3b9eff] px-5 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-[#2b8eef]"
          >
            Check Score
            <Icon name="arrowRight" className="h-4 w-4" />
          </button>

          <Link
            href={DASHBOARD_URL}
            className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#d5deea] bg-white px-5 py-3 text-[14px] font-semibold text-[#1A2B56] transition-colors hover:bg-[#f7f9fc]"
          >
            <Icon name="arrowLeft" className="h-4 w-4" />
            Back to Dashboard
          </Link>
        </section>
      </main>

      <footer className="mt-auto border-t border-[#e5ebf2] bg-[#f0f3f7]">
        <div className="mx-auto flex max-w-[1100px] flex-col items-center justify-between gap-2 px-5 py-4 text-center sm:flex-row sm:px-8 sm:text-left">
          <p className="text-[12px] text-[#8b95a6]">
            © {COPYRIGHT_YEAR} Finkuby Technologies Pvt. Ltd. All rights
            reserved.
          </p>
          <p className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#1a7a45]">
            <Icon name="lock" className="h-3.5 w-3.5" />
            Bank-grade 256-bit SSL encryption
          </p>
        </div>
      </footer>
    </div>
  );
}
