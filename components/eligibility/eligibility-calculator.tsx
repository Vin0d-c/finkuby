"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/ui";
import {
  formatInr,
  peekEligibilityResult,
} from "@/lib/eligibility-result";
import {
  DASHBOARD_URL,
  calculatorProducts,
  type CalculatorProductKey,
} from "@/lib/site";

type OfferSortKey =
  | "amount"
  | "rate"
  | "tenure"
  | "emi"
  | "fee"
  | "lender";

type LoanOffer = {
  id: string;
  name: string;
  logo?: string;
  mark?: string;
  markColor?: string;
  viaExpert?: boolean;
  recommended?: boolean;
  bestRate?: boolean;
  /** Share of the FOIR-eligible amount this lender will typically approve. */
  amountFactor: number;
  rate: number;
  tenureYrs: number;
  fee: number | null;
};

const LOAN_OFFERS: LoanOffer[] = [
  {
    id: "aditya-birla",
    name: "Aditya Birla",
    mark: "AB",
    markColor: "#7c2d12",
    viaExpert: true,
    amountFactor: 0.76,
    rate: 10.5,
    tenureYrs: 5,
    fee: 4_999,
  },
  {
    id: "poonawala",
    name: "Poonawala",
    mark: "PF",
    markColor: "#0f766e",
    viaExpert: true,
    amountFactor: 0.752,
    rate: 10.99,
    tenureYrs: 5,
    fee: 4_999,
  },
  {
    id: "smfg",
    name: "SMFG",
    mark: "SM",
    markColor: "#1e3a8a",
    amountFactor: 0.706,
    rate: 11.99,
    tenureYrs: 5,
    fee: null,
  },
  {
    id: "hdfc",
    name: "HDFC Bank",
    logo: "/banks/hdfc.svg",
    recommended: true,
    bestRate: true,
    amountFactor: 0.652,
    rate: 10.49,
    tenureYrs: 7,
    fee: null,
  },
  {
    id: "hero",
    name: "Hero Fin Corp",
    mark: "HF",
    markColor: "#b45309",
    amountFactor: 0.599,
    rate: 12.5,
    tenureYrs: 5,
    fee: null,
  },
];

function emiForPrincipal(
  principal: number,
  annualRate: number,
  years: number,
) {
  const monthlyRate = annualRate / 12 / 100;
  const months = years * 12;
  if (principal <= 0 || months <= 0) return 0;
  if (monthlyRate === 0) return principal / months;
  const growth = (1 + monthlyRate) ** months;
  return (principal * monthlyRate * growth) / (growth - 1);
}

const MAX_FOIR = 70;
const DEFAULT_CC_PCT = 5;

type Obligation = {
  id: string;
  /** Short badge code shown in the Type column (HL, PL, …). */
  typeCode: string;
  lender: string;
  principal: number;
  rate: number | null;
  tenure: number | null;
  monthlyEmi: number;
  bt: boolean;
};

const TYPE_BADGE: Record<string, string> = {
  HL: "bg-[#e8f3ff] text-[#2b6cb0]",
  PL: "bg-[#e8f8ef] text-[#1f7a45]",
  BL: "bg-[#f3eefc] text-[#6b46c1]",
  CL: "bg-[#fff4e8] text-[#c05621]",
  LAP: "bg-[#eef2ff] text-[#4338ca]",
};

function typeBadgeClass(code: string) {
  return TYPE_BADGE[code.toUpperCase()] ?? "bg-[#eef3f9] text-[#5b6b82]";
}

function typeCodeFromLabel(label: string) {
  const lower = label.toLowerCase();
  if (lower.includes("home")) return "HL";
  if (lower.includes("business")) return "BL";
  if (lower.includes("car")) return "CL";
  if (lower.includes("property") || lower.includes("lap")) return "LAP";
  if (lower.includes("personal")) return "PL";
  return label
    .split(/\s+/)
    .map((part) => part[0] ?? "")
    .join("")
    .slice(0, 3)
    .toUpperCase() || "LN";
}

const cellInputClass =
  "w-[4.75rem] rounded-lg border border-[#d5e3f2] bg-white px-2 py-1.5 text-center text-sm font-semibold text-[#1A2B56] outline-none focus:border-[#40B5FF] focus:ring-2 focus:ring-[#40B5FF]/20 sm:w-[5.25rem]";

const SAMPLE_OBLIGATIONS: Obligation[] = [
  {
    id: "sample-hl",
    typeCode: "HL",
    lender: "SBI Home Loans",
    principal: 45_00_000,
    rate: 8.9,
    tenure: 240,
    monthlyEmi: 32_875,
    bt: true,
  },
  {
    id: "sample-pl",
    typeCode: "PL",
    lender: "ICICI Bank",
    principal: 8_50_000,
    rate: 16.75,
    tenure: 60,
    monthlyEmi: 20_193,
    bt: true,
  },
];

type CreditCard = {
  id: string;
  bank: string;
  logo?: string;
  outstanding: number;
  settle: boolean;
};

const inrPlain = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

function formatPlain(value: number) {
  return inrPlain.format(Math.round(value));
}

function principalFromEmi(
  emi: number,
  annualRate: number,
  months: number,
) {
  if (emi <= 0 || months <= 0) return 0;
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) return emi * months;
  const growth = (1 + monthlyRate) ** months;
  return (emi * (growth - 1)) / (monthlyRate * growth);
}

function uid() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

const cardClass =
  "rounded-2xl border border-[#e5eaf1] bg-white p-5 sm:p-6";

const inputsCardClass =
  "rounded-xl border border-[#e5eaf1] bg-white px-4 py-3.5 sm:px-5 sm:py-4";

const inputClass =
  "w-full rounded-xl border border-[#d5e3f2] bg-[#f8fbfe] px-3 py-2 text-sm font-semibold text-[#1A2B56] outline-none focus:border-[#40B5FF] focus:ring-3 focus:ring-[#40B5FF]/20";

const loanPickerOptions = calculatorProducts.filter((p) => p.inPicker);

/** Fine-tune eligibility with FOIR, existing loans, and credit cards. */
export function EligibilityCalculator() {
  const [ready, setReady] = useState(false);
  const [editing, setEditing] = useState(false);
  const [employer, setEmployer] = useState("WIPRO LIMITED");
  const [loanKey, setLoanKey] = useState<CalculatorProductKey>("personal");
  const [salary, setSalary] = useState(66_666);
  const [rate, setRate] = useState(10.5);
  const [tenorMo, setTenorMo] = useState(60);
  const [ccPct, setCcPct] = useState(DEFAULT_CC_PCT);
  const [obligations, setObligations] =
    useState<Obligation[]>(SAMPLE_OBLIGATIONS);
  const [cards, setCards] = useState<CreditCard[]>([
    {
      id: "example-hdfc",
      bank: "HDFC Bank",
      logo: "/banks/hdfc.svg",
      outstanding: 42_000,
      settle: false,
    },
  ]);
  const [addingLoan, setAddingLoan] = useState(false);
  const [addingCard, setAddingCard] = useState(false);
  const [offerSort, setOfferSort] = useState<{
    key: OfferSortKey;
    dir: "asc" | "desc";
  }>({ key: "amount", dir: "desc" });
  const [loanDraft, setLoanDraft] = useState({
    type: "Personal Loan",
    lender: "",
    principal: "",
    rate: "",
    tenure: "",
    monthlyEmi: "",
  });
  const [cardDraft, setCardDraft] = useState({ bank: "", outstanding: "" });

  useEffect(() => {
    const result = peekEligibilityResult();
    if (result) {
      setLoanKey(result.loanKey);
      setSalary(result.income || 66_666);
      setRate(result.rate || 10.5);
      setTenorMo(Math.max(12, Math.round(result.tenureYears * 12)));
      if (result.companyName?.trim()) {
        setEmployer(result.companyName.trim().toUpperCase());
      }
    }
    setReady(true);
  }, []);

  const loanLabel =
    loanPickerOptions.find((p) => p.key === loanKey)?.label ?? "Personal Loan";

  /** EMIs on BT loans drop out of FOIR (they'll be refinanced). */
  const loanEmiTotal = useMemo(
    () =>
      obligations.reduce(
        (sum, row) => (row.bt ? sum : sum + row.monthlyEmi),
        0,
      ),
    [obligations],
  );

  const principalTotal = useMemo(
    () => obligations.reduce((sum, row) => sum + row.principal, 0),
    [obligations],
  );

  const cardOs = useMemo(
    () => cards.reduce((sum, card) => sum + card.outstanding, 0),
    [cards],
  );

  const settledOs = useMemo(
    () =>
      cards.reduce(
        (sum, card) => (card.settle ? sum + card.outstanding : sum),
        0,
      ),
    [cards],
  );

  const ccObligation = (settledOs * ccPct) / 100;
  const monthlyEmiObligation = loanEmiTotal + ccObligation;
  const maxFoirEmi = (salary * MAX_FOIR) / 100;
  const availableEmi = Math.max(0, maxFoirEmi - monthlyEmiObligation);
  const foirNow =
    salary > 0 ? Math.round((monthlyEmiObligation / salary) * 100) : 0;
  const eligibleAmount = Math.round(
    principalFromEmi(availableEmi, rate, tenorMo),
  );

  const rankedOffers = useMemo(() => {
    const rows = LOAN_OFFERS.map((offer) => {
      const amount = Math.round(eligibleAmount * offer.amountFactor);
      const emi = Math.round(
        emiForPrincipal(amount, offer.rate, offer.tenureYrs),
      );
      return { ...offer, amount, emi };
    });

    const dir = offerSort.dir === "asc" ? 1 : -1;
    return [...rows].sort((a, b) => {
      switch (offerSort.key) {
        case "lender":
          return a.name.localeCompare(b.name) * dir;
        case "rate":
          return (a.rate - b.rate) * dir;
        case "tenure":
          return (a.tenureYrs - b.tenureYrs) * dir;
        case "emi":
          return (a.emi - b.emi) * dir;
        case "fee":
          return ((a.fee ?? -1) - (b.fee ?? -1)) * dir;
        case "amount":
        default:
          return (a.amount - b.amount) * dir;
      }
    });
  }, [eligibleAmount, offerSort]);

  const toggleOfferSort = (key: OfferSortKey) => {
    setOfferSort((current) =>
      current.key === key
        ? { key, dir: current.dir === "asc" ? "desc" : "asc" }
        : {
            key,
            dir: key === "lender" || key === "rate" || key === "fee" ? "asc" : "desc",
          },
    );
  };

  const addLoan = () => {
    const principal = Number(loanDraft.principal.replace(/[^0-9.]/g, "")) || 0;
    const draftRate = Number(loanDraft.rate.replace(/[^0-9.]/g, ""));
    const tenure = Number(loanDraft.tenure.replace(/[^0-9.]/g, ""));
    const monthlyEmi =
      Number(loanDraft.monthlyEmi.replace(/[^0-9.]/g, "")) || 0;
    if (!loanDraft.lender.trim() && monthlyEmi <= 0 && principal <= 0) return;

    setObligations((rows) => [
      ...rows,
      {
        id: uid(),
        typeCode: typeCodeFromLabel(loanDraft.type || "Loan"),
        lender: loanDraft.lender.trim() || "—",
        principal,
        rate: Number.isFinite(draftRate) && draftRate > 0 ? draftRate : null,
        tenure: Number.isFinite(tenure) && tenure > 0 ? tenure : null,
        monthlyEmi,
        bt: false,
      },
    ]);
    setLoanDraft({
      type: "Personal Loan",
      lender: "",
      principal: "",
      rate: "",
      tenure: "",
      monthlyEmi: "",
    });
    setAddingLoan(false);
  };

  const addCard = () => {
    const outstanding =
      Number(cardDraft.outstanding.replace(/[^0-9.]/g, "")) || 0;
    if (!cardDraft.bank.trim() && outstanding <= 0) return;
    setCards((rows) => [
      ...rows,
      {
        id: uid(),
        bank: cardDraft.bank.trim() || "Credit card",
        outstanding,
        settle: true,
      },
    ]);
    setCardDraft({ bank: "", outstanding: "" });
    setAddingCard(false);
  };

  const updateObligation = (
    id: string,
    patch: Partial<Pick<Obligation, "rate" | "tenure" | "monthlyEmi" | "bt">>,
  ) => {
    setObligations((rows) =>
      rows.map((row) => (row.id === id ? { ...row, ...patch } : row)),
    );
  };

  if (!ready) {
    return (
      <div className="mx-auto max-w-[1120px] px-5 py-16 text-center text-sm text-[#5b6b82] sm:px-8">
        Loading calculator…
      </div>
    );
  }

  return (
    <div className="relative mx-auto max-w-[1200px] px-4 pt-5 pb-12 sm:px-6 lg:px-8 lg:pt-6">
      <header className="mb-6 grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:mb-8">
        <Link
          href="/"
          aria-label="Finkuby Technologies home"
          className="justify-self-start"
        >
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

        <h1 className="text-center text-base font-bold tracking-tight text-[#1A2B56] sm:text-xl">
          Loan Eligibility Calculator
        </h1>

        <div className="justify-self-end">
          <Link
            href={DASHBOARD_URL}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#d5e3f2] bg-white px-3 py-1.5 text-sm font-semibold text-[#1A2B56] transition-colors hover:border-[#40B5FF] hover:text-[#40B5FF] sm:px-4 sm:py-2"
          >
            <Icon name="arrowLeft" className="h-4 w-4" />
            Back
          </Link>
        </div>
      </header>

      {/* Inputs */}
      <section className={inputsCardClass}>
        <div className="flex items-center justify-between gap-2.5">
          <span className="inline-flex min-w-0 max-w-[min(100%,18rem)] items-center gap-1.5 rounded-full border border-[#1f7a45]/55 bg-[#eef8f1] px-2.5 py-0.5">
            <span className="shrink-0 text-[10px] font-bold tracking-wide text-[#1f7a45] uppercase">
              Employer:
            </span>
            {editing ? (
              <input
                value={employer}
                onChange={(event) =>
                  setEmployer(event.target.value.toUpperCase())
                }
                className="w-[9.5rem] border-0 bg-transparent p-0 text-[10px] font-bold tracking-wide text-[#1f7a45] uppercase outline-none placeholder:text-[#1f7a45]/45"
                placeholder="COMPANY NAME"
                aria-label="Employer name"
              />
            ) : (
              <span className="truncate text-[10px] font-bold tracking-wide text-[#1f7a45] uppercase">
                {employer}
              </span>
            )}
          </span>
          <button
            type="button"
            onClick={() => setEditing((value) => !value)}
            className="inline-flex h-7 shrink-0 items-center gap-1 rounded-lg border border-[#d5e3f2] bg-white px-2.5 text-[13px] font-semibold text-[#1A2B56] transition-colors hover:border-[#40B5FF] hover:text-[#40B5FF]"
          >
            <Icon name="edit" className="h-3.5 w-3.5" />
            {editing ? "Done" : "Edit"}
          </button>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
          <h2 className="text-[13px] font-bold text-[#1A2B56]">Inputs</h2>
          <div className="flex flex-wrap items-center gap-2">
            <label className="sr-only" htmlFor="elig-loan-type">
              Loan type
            </label>
            <select
              id="elig-loan-type"
              value={loanKey}
              onChange={(event) =>
                setLoanKey(event.target.value as CalculatorProductKey)
              }
              className="rounded-lg border border-[#d5e3f2] bg-[#f8fbfe] px-2.5 py-1.5 text-[13px] font-semibold text-[#1A2B56] outline-none focus:border-[#40B5FF] focus:ring-2 focus:ring-[#40B5FF]/20"
            >
              {loanPickerOptions.map((product) => (
                <option key={product.key} value={product.key}>
                  {product.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="mt-3.5 grid gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
          <InputField
            label="Salary ₹"
            editing={editing}
            value={salary}
            display={formatPlain(salary)}
            onChange={setSalary}
            compact
          />
          <InputField
            label="Rate % p.a."
            editing={editing}
            value={rate}
            display={String(rate)}
            step={0.01}
            onChange={setRate}
            compact
          />
          <InputField
            label="Tenor (Mo)"
            editing={editing}
            value={tenorMo}
            display={String(tenorMo)}
            onChange={(value) => setTenorMo(Math.max(1, Math.round(value)))}
            compact
          />
          <InputField
            label="CC Obligation %"
            editing={editing}
            value={ccPct}
            display={String(ccPct)}
            step={0.1}
            onChange={setCcPct}
            compact
          />
          <InputField
            label="Monthly EMI Obligation ₹"
            editing={false}
            value={monthlyEmiObligation}
            display={formatInr(monthlyEmiObligation)}
            onChange={() => {}}
            compact
          />
        </div>
      </section>

      {/* Obligations (wide) + Credit cards (narrow) side by side */}
      <div className="mt-5 grid items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(15.5rem,19rem)] lg:gap-5">
        <section className={`${cardClass} min-w-0`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h2 className="text-[15px] font-bold text-[#1A2B56] sm:text-base">
                Existing Obligations
              </h2>
              <p className="mt-1 text-xs text-[#8b95a6] sm:text-[13px]">
                {obligations.length} active loan
                {obligations.length === 1 ? "" : "s"} · auto-filled from your
                credit report
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAddingLoan(true);
                setAddingCard(false);
              }}
              className="text-sm font-semibold text-[#2563eb] transition-colors hover:text-[#1A2B56]"
            >
              + Add loan
            </button>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#e8edf4] text-[10px] font-semibold tracking-[0.1em] text-[#9aa3b2] uppercase">
                  <th className="pb-2.5 pr-2 font-semibold">Type</th>
                  <th className="pb-2.5 pr-2 font-semibold">Lender</th>
                  <th className="pb-2.5 pr-2 font-semibold">Principal Amt</th>
                  <th className="pb-2.5 pr-2 font-semibold">Rate / ROI%</th>
                  <th className="pb-2.5 pr-2 font-semibold">Tenure</th>
                  <th className="pb-2.5 pr-2 font-semibold">Monthly EMI</th>
                  <th className="pb-2.5 font-semibold">BT</th>
                </tr>
              </thead>
              <tbody>
                {obligations.map((row) => (
                  <tr
                    key={row.id}
                    className="border-b border-[#eef2f7] text-sm"
                  >
                    <td className="py-3 pr-2">
                      <span
                        className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold ${typeBadgeClass(row.typeCode)}`}
                      >
                        {row.typeCode}
                      </span>
                    </td>
                    <td className="py-3 pr-2 whitespace-nowrap font-medium text-[#1A2B56]">
                      {row.lender}
                    </td>
                    <td className="py-3 pr-2 whitespace-nowrap font-medium text-[#1A2B56]">
                      {row.principal > 0 ? formatInr(row.principal) : "—"}
                    </td>
                    <td className="py-3 pr-2">
                      <input
                        type="number"
                        step={0.01}
                        value={row.rate ?? ""}
                        onChange={(event) =>
                          updateObligation(row.id, {
                            rate: Number(event.target.value) || 0,
                          })
                        }
                        className={cellInputClass}
                        aria-label={`Rate for ${row.lender}`}
                      />
                    </td>
                    <td className="py-3 pr-2">
                      <input
                        type="number"
                        value={row.tenure ?? ""}
                        onChange={(event) =>
                          updateObligation(row.id, {
                            tenure: Number(event.target.value) || 0,
                          })
                        }
                        className={cellInputClass}
                        aria-label={`Tenure for ${row.lender}`}
                      />
                    </td>
                    <td className="py-3 pr-2">
                      <input
                        type="number"
                        value={row.monthlyEmi || ""}
                        onChange={(event) =>
                          updateObligation(row.id, {
                            monthlyEmi: Number(event.target.value) || 0,
                          })
                        }
                        className={`${cellInputClass} w-[5.25rem] sm:w-[5.75rem]`}
                        aria-label={`Monthly EMI for ${row.lender}`}
                      />
                    </td>
                    <td className="py-3">
                      <input
                        type="checkbox"
                        checked={row.bt}
                        onChange={(event) =>
                          updateObligation(row.id, {
                            bt: event.target.checked,
                          })
                        }
                        className="h-4 w-4 rounded border-[#c5d3e4] text-[#2563eb] focus:ring-[#40B5FF]/30"
                        aria-label={`Balance transfer for ${row.lender}`}
                      />
                    </td>
                  </tr>
                ))}
                <tr className="text-sm font-bold text-[#1A2B56]">
                  <td className="pt-3.5 pr-2" colSpan={2}>
                    TOTAL
                  </td>
                  <td className="pt-3.5 pr-2 whitespace-nowrap">
                    {formatInr(principalTotal)}
                  </td>
                  <td className="pt-3.5 pr-2 text-[#9aa3b2]">—</td>
                  <td className="pt-3.5 pr-2 text-[#9aa3b2]">—</td>
                  <td className="pt-3.5 pr-2 whitespace-nowrap">
                    {formatInr(loanEmiTotal)}
                  </td>
                  <td className="pt-3.5" />
                </tr>
              </tbody>
            </table>
          </div>

          {addingLoan ? (
            <div className="mt-4 rounded-xl border border-dashed border-[#c5d3e4] bg-[#f8fbfe] p-4">
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                <Field
                  label="Type"
                  value={loanDraft.type}
                  onChange={(value) =>
                    setLoanDraft((draft) => ({ ...draft, type: value }))
                  }
                />
                <Field
                  label="Lender"
                  value={loanDraft.lender}
                  onChange={(value) =>
                    setLoanDraft((draft) => ({ ...draft, lender: value }))
                  }
                />
                <Field
                  label="Principal"
                  value={loanDraft.principal}
                  onChange={(value) =>
                    setLoanDraft((draft) => ({ ...draft, principal: value }))
                  }
                />
                <Field
                  label="Rate %"
                  value={loanDraft.rate}
                  onChange={(value) =>
                    setLoanDraft((draft) => ({ ...draft, rate: value }))
                  }
                />
                <Field
                  label="Tenure (mo)"
                  value={loanDraft.tenure}
                  onChange={(value) =>
                    setLoanDraft((draft) => ({ ...draft, tenure: value }))
                  }
                />
                <Field
                  label="Monthly EMI"
                  value={loanDraft.monthlyEmi}
                  onChange={(value) =>
                    setLoanDraft((draft) => ({ ...draft, monthlyEmi: value }))
                  }
                />
              </div>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={addLoan}
                  className="rounded-full bg-[#1A2B56] px-4 py-2 text-sm font-semibold text-white hover:bg-[#40B5FF]"
                >
                  Save loan
                </button>
                <button
                  type="button"
                  onClick={() => setAddingLoan(false)}
                  className="rounded-full border border-[#d5e3f2] px-4 py-2 text-sm font-semibold text-[#5b6b82]"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : null}
        </section>

        <section className={`${cardClass} min-w-0`}>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-[15px] font-bold text-[#1A2B56] sm:text-base">
                Credit Cards
              </h2>
              <p className="mt-1 text-xs text-[#8b95a6] sm:text-[13px]">
                O/S: {formatInr(cardOs)}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAddingCard(true);
                setAddingLoan(false);
              }}
              className="shrink-0 text-sm font-semibold text-[#2563eb] transition-colors hover:text-[#1A2B56]"
            >
              + Add card
            </button>
          </div>

          <div className="mt-3">
            {cards.length === 0 ? (
              <p className="rounded-xl border border-[#e8edf4] bg-[#fafbfc] px-4 py-8 text-center text-sm text-[#8b95a6]">
                No credit cards reported.
              </p>
            ) : (
              <ul className="divide-y divide-[#e8edf4]">
                {cards.map((card) => (
                  <li
                    key={card.id}
                    className="flex items-center justify-between gap-3 py-3.5 first:pt-2"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-md bg-white">
                        {card.logo ? (
                          <Image
                            src={card.logo}
                            alt=""
                            width={28}
                            height={28}
                            className="h-7 w-7 object-contain"
                          />
                        ) : (
                          <span className="text-xs font-bold text-[#1A2B56]">
                            {card.bank.slice(0, 1)}
                          </span>
                        )}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#1A2B56]">
                          {card.bank}
                        </p>
                        <p className="mt-0.5 text-[13px] text-[#6b7280]">
                          {formatInr(card.outstanding)}
                        </p>
                      </div>
                    </div>
                    <label className="flex shrink-0 cursor-pointer items-center gap-1.5 text-sm font-medium text-[#1A2B56]">
                      <input
                        type="checkbox"
                        checked={card.settle}
                        onChange={(event) =>
                          setCards((rows) =>
                            rows.map((item) =>
                              item.id === card.id
                                ? { ...item, settle: event.target.checked }
                                : item,
                            ),
                          )
                        }
                        className="h-4 w-4 rounded border-[#c5d3e4] text-[#2563eb] focus:ring-[#40B5FF]/30"
                      />
                      Settle
                    </label>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {addingCard ? (
            <div className="mt-4 rounded-xl border border-dashed border-[#c5d3e4] bg-[#f8fbfe] p-4">
              <div className="grid gap-3 sm:grid-cols-2">
                <Field
                  label="Bank"
                  value={cardDraft.bank}
                  onChange={(value) =>
                    setCardDraft((draft) => ({ ...draft, bank: value }))
                  }
                />
                <Field
                  label="Outstanding"
                  value={cardDraft.outstanding}
                  onChange={(value) =>
                    setCardDraft((draft) => ({
                      ...draft,
                      outstanding: value,
                    }))
                  }
                />
              </div>
              <div className="mt-3 flex gap-2">
                <button
                  type="button"
                  onClick={addCard}
                  className="rounded-full bg-[#1A2B56] px-4 py-2 text-sm font-semibold text-white hover:bg-[#40B5FF]"
                >
                  Save card
                </button>
                <button
                  type="button"
                  onClick={() => setAddingCard(false)}
                  className="rounded-full border border-[#d5e3f2] px-4 py-2 text-sm font-semibold text-[#5b6b82]"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : null}
        </section>
      </div>

      <div className="mt-7 mb-6 sm:mt-8 sm:mb-7">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-[#1f7a45] uppercase">
          Loan Eligible Amount
        </p>
        <p className="font-agrandir mt-1 text-[clamp(1.85rem,4vw,2.5rem)] font-bold tracking-[-0.03em] text-[#1A2B56]">
          {formatInr(eligibleAmount)}
        </p>
        <p className="mt-1.5 text-sm text-[#5b6b82]">
          Estimated eligibility based on FOIR &amp; existing obligations.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[#5b6b82]">
          <span>
            FOIR now:{" "}
            <strong className="font-semibold text-[#1A2B56]">{foirNow}%</strong>
          </span>
          <span>
            Available EMI:{" "}
            <strong className="font-semibold text-[#1A2B56]">
              {formatInr(availableEmi)}
            </strong>
          </span>
          <span>
            Max FOIR:{" "}
            <strong className="font-semibold text-[#1A2B56]">{MAX_FOIR}%</strong>
          </span>
        </div>
        <p className="mt-1.5 text-xs text-[#8b95a6]">
          For {loanLabel} at {rate}% p.a. over {tenorMo} months
        </p>
      </div>

      {/* Available loan options — employer already shown at top */}
      <section className={cardClass}>
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#1A2B56] sm:text-xl">
              Available Loan Options
            </h2>
            <p className="mt-1 text-sm text-[#8b95a6]">
              Highest loan first. Click column headers to sort.
            </p>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#8b95a6] sm:text-right sm:text-[13px]">
            Each lender&apos;s amount uses its own rules for your employer and
            salary.
          </p>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[#e8edf4] text-[10px] font-semibold tracking-[0.12em] text-[#9aa3b2] uppercase">
                {(
                  [
                    ["lender", "Lender", "text-left"],
                    ["amount", "Eligible Amt", "text-right"],
                    ["rate", "Rate", "text-right"],
                    ["tenure", "Tenure", "text-right"],
                    ["emi", "EMI / Mo", "text-right"],
                    ["fee", "Proc. Fee", "text-right"],
                  ] as const
                ).map(([key, label, align]) => (
                  <th key={key} className={`pb-3 pr-4 font-semibold last:pr-0 ${align}`}>
                    <button
                      type="button"
                      onClick={() => toggleOfferSort(key)}
                      className="inline-flex items-center gap-1 transition-colors hover:text-[#1A2B56]"
                    >
                      {label}
                      {offerSort.key === key ? (
                        <span aria-hidden className="text-[9px]">
                          {offerSort.dir === "asc" ? "↑" : "↓"}
                        </span>
                      ) : null}
                    </button>
                  </th>
                ))}
                <th className="pb-3 font-semibold">
                  <span className="sr-only">Action</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rankedOffers.map((offer) => (
                <tr
                  key={offer.id}
                  className={`border-b border-[#eef2f7] last:border-b-0 ${
                    offer.recommended ? "bg-[#eef6ff]" : ""
                  }`}
                >
                  <td className="py-4 pr-4">
                    <div className="flex items-center gap-3">
                      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-white ring-1 ring-[#e8edf4]">
                        {offer.logo ? (
                          <Image
                            src={offer.logo}
                            alt=""
                            width={28}
                            height={28}
                            className="h-7 w-7 object-contain"
                          />
                        ) : (
                          <span
                            className="flex h-7 w-7 items-center justify-center rounded-full text-[10px] font-bold text-white"
                            style={{
                              background: offer.markColor ?? "#1A2B56",
                            }}
                          >
                            {offer.mark}
                          </span>
                        )}
                      </span>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-bold text-[#1A2B56]">
                            {offer.name}
                          </p>
                          {offer.recommended ? (
                            <span className="rounded-full bg-[#2563eb] px-2 py-0.5 text-[10px] font-semibold text-white">
                              Recommended
                            </span>
                          ) : null}
                          {offer.bestRate ? (
                            <span className="text-[11px] font-semibold text-[#1f7a45]">
                              Best Rate
                            </span>
                          ) : null}
                        </div>
                        {offer.viaExpert ? (
                          <p className="mt-0.5 text-xs font-medium text-[#b45309]">
                            Via Finkuby expert
                          </p>
                        ) : null}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 pr-4 text-right text-sm font-semibold text-[#1A2B56]">
                    {formatInr(offer.amount)}
                  </td>
                  <td className="py-4 pr-4 text-right text-sm text-[#5b6b82]">
                    <span className="inline-flex items-center justify-end gap-1">
                      {offer.bestRate ? (
                        <Icon
                          name="star"
                          className="h-3.5 w-3.5 text-[#2563eb]"
                        />
                      ) : null}
                      {offer.rate.toFixed(2)}% est.
                    </span>
                  </td>
                  <td className="py-4 pr-4 text-right text-sm text-[#5b6b82]">
                    {offer.tenureYrs} yrs
                    {offer.recommended ? "" : " est."}
                  </td>
                  <td className="py-4 pr-4 text-right text-sm text-[#5b6b82]">
                    {formatInr(offer.emi)}
                    {offer.recommended ? "" : " est."}
                  </td>
                  <td className="py-4 pr-4 text-right text-sm text-[#5b6b82]">
                    {offer.fee != null ? formatInr(offer.fee) : "—"}
                  </td>
                  <td className="py-4 text-right">
                    {offer.recommended ? (
                      <button
                        type="button"
                        className="rounded-full bg-[#2563eb] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1A2B56]"
                      >
                        Proceed
                      </button>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

function InputField({
  label,
  editing,
  value,
  display,
  step = 1,
  onChange,
  compact = false,
}: {
  label: string;
  editing: boolean;
  value: number;
  display: string;
  step?: number;
  onChange: (value: number) => void;
  compact?: boolean;
}) {
  return (
    <div>
      <p
        className={`font-semibold tracking-[0.08em] text-[#8b95a6] uppercase ${
          compact ? "text-[10px]" : "text-[11px]"
        }`}
      >
        {label}
      </p>
      {editing ? (
        <input
          type="number"
          step={step}
          value={Number.isFinite(value) ? value : 0}
          onChange={(event) => onChange(Number(event.target.value) || 0)}
          className={`${inputClass} ${compact ? "mt-1 px-3 py-1.5 text-[15px]" : "mt-1.5"}`}
        />
      ) : (
        <p
          className={`font-bold text-[#1A2B56] ${
            compact ? "mt-1 text-[17px]" : "mt-1.5 text-lg"
          }`}
        >
          {display}
        </p>
      )}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-[11px] font-semibold tracking-[0.08em] text-[#8b95a6] uppercase">
        {label}
      </span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className={`${inputClass} mt-1.5`}
      />
    </label>
  );
}
