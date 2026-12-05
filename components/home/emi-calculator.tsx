"use client";

import {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Image from "next/image";
import {
  motion,
  MotionConfig,
  useMotionValueEvent,
  useSpring,
} from "motion/react";
import { EligibilityLink } from "@/components/eligibility-link";
import { EligibilityQuickForm } from "@/components/eligibility/eligibility-quick-form";
import { Modal } from "@/components/modal";
import Counter from "@/components/ui/reactbits/Counter";
import OptionWheel, {
  type OptionWheelHandle,
} from "@/components/ui/reactbits/OptionWheel";
import { SectionHeading } from "@/components/ui";
import {
  CALCULATOR_EVENT,
  takePendingCalculatorProduct,
} from "@/lib/calculator-selection";
import {
  CALC_AMOUNT_STEP,
  CALC_MAX_AMOUNT,
  CALC_MAX_RATE,
  CALC_MIN_AMOUNT,
  calculatorProducts,
  getCalculatorProduct,
  type CalculatorProduct,
  type CalculatorProductKey,
} from "@/lib/site";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });
const rupees = (value: number) => `₹${inr.format(Math.round(value))}`;
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/** Match Tailwind `md` — loan wheel mounts from tablet/laptop up; phones use the dropdown. */
const DESKTOP_MQ = "(min-width: 768px)";

function subscribeDesktop(onChange: () => void) {
  const mq = window.matchMedia(DESKTOP_MQ);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function useIsDesktop() {
  return useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_MQ).matches,
    () => false,
  );
}

function emiFor(principal: number, annualRate: number, years: number) {
  const monthlyRate = annualRate / 12 / 100;
  const months = years * 12;
  if (monthlyRate === 0) return principal / months;
  const growth = (1 + monthlyRate) ** months;
  return (principal * monthlyRate * growth) / (growth - 1);
}

function compactAmount(value: number) {
  if (value >= 1e7)
    return `₹${(value / 1e7).toFixed(value % 1e7 === 0 ? 0 : 1)} Cr`;
  if (value >= 1e5)
    return `₹${(value / 1e5).toFixed(value % 1e5 === 0 ? 0 : 1)} Lakhs`;
  return `₹${value / 1e3}K`;
}

/**
 * Ring segment between two angles (radians, clockwise from 3 o'clock) with flat
 * ends. Ends are cut parallel to the radius so the gap between segments has an
 * even width.
 */
function ringSegment(
  start: number,
  end: number,
  outer: number,
  inner: number,
  gap: number,
  c = 90,
) {
  const half = gap / 2;
  const point = (r: number, a: number, side: 1 | -1) => {
    const shift = side * Math.asin(Math.min(1, half / r));
    return [c + r * Math.cos(a + shift), c + r * Math.sin(a + shift)] as const;
  };
  const [ox0, oy0] = point(outer, start, 1);
  const [ox1, oy1] = point(outer, end, -1);
  const [ix1, iy1] = point(inner, end, -1);
  const [ix0, iy0] = point(inner, start, 1);
  const large = end - start > Math.PI ? 1 : 0;
  return `M${ox0} ${oy0}A${outer} ${outer} 0 ${large} 1 ${ox1} ${oy1}L${ix1} ${iy1}A${inner} ${inner} 0 ${large} 0 ${ix0} ${iy0}Z`;
}

// A small stroke with round joins softens the corners. The fill is inset by
// the same amount so the stroke brings it back to full size.
const RING_CORNER = 3;
const RING_OUTER = 84 - RING_CORNER;
const RING_INNER = 56 + RING_CORNER;
const RING_GAP = 6 + RING_CORNER * 2;
const MIN_SWEEP = 0.12;

/** Ring midline radius as a share of the 180-unit viewBox, in percent. */
const RING_MID_PCT = (70 / 180) * 100;

function DonutChip({
  angle,
  label,
  value,
  dot,
  alt = false,
  motion = true,
}: {
  angle: number;
  label: string;
  value: string;
  dot: string;
  alt?: boolean;
  /** Desktop drift animation; off on mobile. */
  motion?: boolean;
}) {
  // The svg is turned -90deg, so a segment angle of 0 points straight up.
  const a = angle - Math.PI / 2;
  return (
    <div
      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
      style={{
        left: `${50 + RING_MID_PCT * Math.cos(a)}%`,
        top: `${50 + RING_MID_PCT * Math.sin(a)}%`,
      }}
    >
      <div
        className={`rounded-lg bg-white/95 px-1.5 py-1 text-left whitespace-nowrap shadow-[0_6px_14px_rgba(26,43,86,0.12)] ring-1 ring-[#1A2B56]/8 backdrop-blur-sm md:rounded-xl md:px-2.5 md:py-1.5 md:shadow-[0_10px_24px_rgba(26,43,86,0.14)] ${
          motion
            ? `donut-chip will-change-transform ${alt ? "donut-chip-alt" : ""}`
            : ""
        }`}
      >
        <p className="flex items-center gap-1 text-[8px] font-semibold tracking-[0.12em] text-[#5b6b82] uppercase md:gap-1.5 md:text-[9px] md:tracking-[0.14em]">
          <span
            className="h-1 w-1 rounded-full md:h-1.5 md:w-1.5"
            style={{ background: dot }}
          />
          {label}
        </p>
        <p className="mt-0.5 text-[10px] font-bold text-[#1A2B56] md:text-xs">
          {value}
        </p>
      </div>
    </div>
  );
}

/** Principal vs. interest ring. The split eases on desktop; phones update instantly. */
function EmiDonut({
  interestShare,
  principal,
  interest,
}: {
  interestShare: number;
  principal: number;
  interest: number;
}) {
  const isDesktop = useIsDesktop();
  const spring = useSpring(interestShare, { stiffness: 90, damping: 20, mass: 1 });
  const [shown, setShown] = useState(interestShare);

  useEffect(() => {
    if (!isDesktop) {
      setShown(interestShare);
      return;
    }
    spring.set(interestShare);
  }, [interestShare, spring, isDesktop]);
  useMotionValueEvent(spring, "change", (value) => {
    if (isDesktop) setShown(value);
  });

  const split = clamp(isDesktop ? shown : interestShare, 0, 1) * 2 * Math.PI;
  const segment = (start: number, end: number, color: string) => (
    <path
      d={ringSegment(start, end, RING_OUTER, RING_INNER, RING_GAP)}
      fill={color}
      stroke={color}
      strokeWidth={RING_CORNER * 2}
      strokeLinejoin="round"
    />
  );

  return (
    <div className="relative h-28 w-28 shrink-0 md:h-48 md:w-48">
      <svg
        viewBox="0 0 180 180"
        // Soft halo that follows the ring's shape (not a box shadow).
        className="h-full w-full -rotate-90 [filter:drop-shadow(0_0_6px_rgba(64,181,255,0.45))_drop-shadow(0_0_16px_rgba(64,181,255,0.25))]"
        aria-hidden
      >
        {split < MIN_SWEEP ? (
          <circle cx="90" cy="90" r="70" fill="none" stroke="#40B5FF" strokeWidth="28" />
        ) : 2 * Math.PI - split < MIN_SWEEP ? (
          <circle cx="90" cy="90" r="70" fill="none" stroke="#1A2B56" strokeWidth="28" />
        ) : (
          <>
            {segment(split, 2 * Math.PI, "#40B5FF")}
            {segment(0, split, "#1A2B56")}
          </>
        )}
      </svg>
      <DonutChip
        angle={split + (2 * Math.PI - split) / 2}
        label="Principal"
        value={rupees(principal)}
        dot="#40B5FF"
        motion={isDesktop}
      />
      <DonutChip
        angle={split / 2}
        label="Interest"
        value={rupees(interest)}
        dot="#1A2B56"
        alt
        motion={isDesktop}
      />
    </div>
  );
}

/**
 * Concentric arcs spreading from the left edge. Each ring is a translucent disc, so overlaps
 * step the blue darker toward the centre; a faint rim just outside each disc gives the soft
 * raised edge. Radii are in `cqh` of the backdrop container, so the outermost ring always
 * closes inside the section.
 */
const RING_RADII_CQH = [7.5, 12.5, 18, 24, 30.5, 38, 46];
const CALC_RINGS = [
  "radial-gradient(circle at 0% 51%, rgba(37,128,240,0.5) 0, rgba(37,128,240,0) 11cqh)",
  ...RING_RADII_CQH.map(
    (r) =>
      `radial-gradient(circle at 0% 51%, rgba(74,155,242,0.13) ${r}cqh, rgba(20,85,190,0.07) ${r}cqh, transparent calc(${r}cqh + 12px))`,
  ),
].join(", ");
/** Softer wash + rings for phones so the calculator doesn’t feel heavy. */
const CALC_RINGS_MOBILE = [
  "radial-gradient(circle at 0% 51%, rgba(37,128,240,0.18) 0, rgba(37,128,240,0) 11cqh)",
  ...RING_RADII_CQH.map(
    (r) =>
      `radial-gradient(circle at 0% 51%, rgba(74,155,242,0.06) ${r}cqh, rgba(20,85,190,0.03) ${r}cqh, transparent calc(${r}cqh + 12px))`,
  ),
].join(", ");
const CALC_WASH =
  "linear-gradient(to right, #b4d6fb 0%, #cfe5fc 30%, #e3effd 55%, #f2f8fe 78%, #ffffff 96%)";
const CALC_WASH_MOBILE =
  "linear-gradient(to right, #e8f3fc 0%, #f0f7fd 35%, #f7fbfe 65%, #ffffff 100%)";
const CALC_WASH_MASK =
  "linear-gradient(to bottom, transparent 0%, #000 22%, #000 78%, transparent 100%)";

/** Digits only, grouped the Indian way while typing: "1000000" → "10,00,000". */
function groupDigits(raw: string) {
  const digits = raw.replace(/\D/g, "").replace(/^0+(?=\d)/, "").slice(0, 9);
  return digits ? Number(digits).toLocaleString("en-IN") : "";
}

function PencilIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

/** Slider with a typed value box, matching the live calculator's behaviour. */
function SliderRow({
  label,
  value,
  min,
  max,
  step,
  display,
  parse,
  onChange,
  ticks,
  boxed = false,
}: {
  /** Show a border around the value on hover/focus so it reads as typeable. */
  boxed?: boolean;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  display: (value: number) => string;
  parse: (raw: string) => number;
  onChange: (value: number) => void;
  ticks: string[];
}) {
  const [draft, setDraft] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // How many digits sit left of the caret, so it can be put back after commas are re-inserted.
  const caretDigits = useRef<number | null>(null);
  const percent = ((value - min) / (max - min)) * 100;

  useLayoutEffect(() => {
    const input = inputRef.current;
    const digits = caretDigits.current;
    if (!input || digits == null || draft == null) return;
    caretDigits.current = null;
    let pos = 0;
    for (let seen = 0; pos < draft.length && seen < digits; pos++) {
      if (/\d/.test(draft[pos])) seen++;
    }
    input.setSelectionRange(pos, pos);
  }, [draft]);
  const id = label.toLowerCase().replace(/[^a-z]+/g, "-");

  return (
    <div>
      <div className="flex items-center justify-between gap-3 md:gap-4">
        <label
          htmlFor={`${id}-input`}
          className="text-[11px] font-semibold text-[#1A2B56] md:text-[13px]"
        >
          {label}
        </label>
        <div className="flex items-center gap-1 md:gap-1.5">
        <input
          id={`${id}-input`}
          type="text"
          inputMode="decimal"
            ref={inputRef}
          value={draft ?? display(value)}
            onFocus={() => setDraft(boxed ? groupDigits(String(value)) : String(value))}
            onChange={(event) => {
              const raw = event.target.value;
              if (!boxed) return setDraft(raw);
              const caret = event.target.selectionStart ?? raw.length;
              caretDigits.current = raw.slice(0, caret).replace(/\D/g, "").length;
              setDraft(groupDigits(raw));
            }}
          onBlur={() => {
              // An emptied field keeps the old value instead of snapping to the minimum.
              const parsed = draft?.trim() ? parse(draft) : NaN;
            if (!Number.isNaN(parsed)) onChange(clamp(parsed, min, max));
            setDraft(null);
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") event.currentTarget.blur();
          }}
            title={
              boxed
                ? `Type an amount between ${display(min)} and ${display(max)}`
                : "Click to edit"
            }
            className={`w-[7.25rem] cursor-text rounded-lg border bg-transparent text-right text-[13px] font-bold text-[#1A2B56] outline-none transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#40B5FF] hover:bg-white/70 focus:border-[#40B5FF] focus:bg-white focus:shadow-[0_0_0_3px_rgba(64,181,255,0.18)] md:w-[9.5rem] md:text-[15px] ${
              boxed ? "px-2 py-1 md:px-2.5 md:py-1.5" : "px-1 py-1 md:py-2"
            } ${
              draft != null
                ? "border-[#40B5FF] bg-white shadow-[0_0_0_3px_rgba(64,181,255,0.18)]"
                : "border-transparent"
            }`}
          />
          <button
            type="button"
            aria-label={`Edit ${label}`}
            title={`Edit ${label}`}
            onMouseDown={(event) => {
              // Keep focus from leaving the field before we move it to the input.
              event.preventDefault();
            }}
            onClick={() => {
              const input = inputRef.current;
              if (!input) return;
              input.focus();
              input.select();
            }}
            className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[#40B5FF] transition-colors hover:bg-[#40B5FF]/12 hover:text-[#1A2B56] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40B5FF] md:h-7 md:w-7"
          >
            <PencilIcon className="h-3 w-3 md:h-3.5 md:w-3.5" />
          </button>
        </div>
      </div>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="finkuby-range mt-2 w-full md:mt-4"
        style={{ ["--fill" as string]: `${percent}%` }}
      />
      <div className="mt-1 flex justify-between text-[10px] font-medium text-[#5b6b82] md:mt-2.5 md:text-[11px]">
        {ticks.map((tick) => (
          <span key={tick}>{tick}</span>
        ))}
      </div>
    </div>
  );
}

export function EmiCalculator({
  heading,
  productKey,
}: {
  /** When set, uses the solid agrandir title style (e.g. product pages). */
  heading?: string;
  /** Prefill the calculator with this product (product landing pages). */
  productKey?: CalculatorProductKey;
} = {}) {
  const isDesktop = useIsDesktop();
  const initial = getCalculatorProduct(productKey);
  const [product, setProduct] = useState<CalculatorProduct>(initial);
  const [amount, setAmount] = useState(initial.defaultAmount);
  const [rate, setRate] = useState(initial.minRate);
  const [tenure, setTenure] = useState(initial.defaultTenure);
  const [applying, setApplying] = useState(false);
  // A pick made outside the wheel (the <select>, an Apply Now link) remounts the wheel at
  // that product. Picks made by the wheel itself, including its auto-roll, never remount
  // it, so its slide animation plays uninterrupted. `anchor` is the externally picked
  // product, kept in the wheel's list even if it isn't normally a picker item.
  const [wheel, setWheel] = useState({ epoch: 0, anchor: initial.key });

  // Auto-roll paused for now; keep the stop helpers so it can be re-enabled later.
  const [autoRoll, setAutoRoll] = useState(false);
  const stopAutoRoll = () => setAutoRoll(false);

  const choose = (key: string | null) => {
    const next = getCalculatorProduct(key);
    setProduct(next);
    setAmount(next.defaultAmount);
    setRate(next.minRate);
    setTenure(next.defaultTenure);
    return next;
  };
  const chooseExternal = (key: string | null) => {
    const next = choose(key);
    setWheel((w) => ({ epoch: w.epoch + 1, anchor: next.key }));
  };

  useEffect(() => {
    const pending = takePendingCalculatorProduct();
    // Syncing with a selection made on another page before navigating here.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (pending) chooseExternal(pending);
    const onSelect = (event: Event) => {
      takePendingCalculatorProduct();
      chooseExternal((event as CustomEvent<string>).detail);
    };
    window.addEventListener(CALCULATOR_EVENT, onSelect);
    return () => window.removeEventListener(CALCULATOR_EVENT, onSelect);
    // Mount-only subscription; the handlers only call state setters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const pickerProducts = calculatorProducts.filter(
    (item) => item.inPicker || item.key === wheel.anchor,
  );
  const wheelRef = useRef<OptionWheelHandle>(null);
  const loanMenuRef = useRef<HTMLDivElement>(null);
  const [loanMenuOpen, setLoanMenuOpen] = useState(false);
  // Step the live wheel so it eases like a drag/scroll, instead of remounting.
  const stepWheel = (delta: number) => {
    wheelRef.current?.step(delta);
  };
  const chooseLoanFromMenu = (key: string) => {
    setLoanMenuOpen(false);
    if (key === product.key) return;
    // Mobile has no wheel — jump the product. Desktop eases the live wheel.
    if (!isDesktop || !wheelRef.current) {
      chooseExternal(key);
      return;
    }
    const n = pickerProducts.length;
    if (n < 1) return;
    const i = Math.max(
      0,
      pickerProducts.findIndex((item) => item.key === product.key),
    );
    const j = pickerProducts.findIndex((item) => item.key === key);
    if (j < 0) return;
    let delta = j - i;
    if (n > 1) {
      if (delta > n / 2) delta -= n;
      else if (delta < -n / 2) delta += n;
    }
    wheelRef.current.step(delta);
  };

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

  const emi = emiFor(amount, rate, tenure);
  const months = tenure * 12;
  const total = emi * months;
  const interest = total - amount;
  const interestShare = total > 0 ? interest / total : 0;

  return (
    <section
      id="calculator"
      className="relative overflow-hidden bg-white pt-6 pb-16 text-[#1A2B56] md:pt-20 md:pb-44"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 [container-type:size]"
      >
        <div
          className="absolute inset-0 md:hidden"
          style={{
            background: CALC_WASH_MOBILE,
            maskImage: CALC_WASH_MASK,
            WebkitMaskImage: CALC_WASH_MASK,
          }}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background: CALC_WASH,
            maskImage: CALC_WASH_MASK,
            WebkitMaskImage: CALC_WASH_MASK,
          }}
        />
        <div
          className="absolute inset-0 md:hidden"
          style={{ background: CALC_RINGS_MOBILE }}
        />
        <div
          className="absolute inset-0 hidden md:block"
          style={{ background: CALC_RINGS }}
        />
      </div>
      <div className="relative mx-auto max-w-[1480px] px-5 sm:px-8 lg:px-10">
        {heading ? (
          <h2 className="font-agrandir text-center text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
            {heading}
          </h2>
        ) : (
          <div className="[&_h2]:mt-0 [&_h2]:text-[clamp(1.45rem,5.5vw,2rem)] [&_h2]:font-light [&_h2]:tracking-[-0.02em] [&>div]:max-w-none md:[&_h2]:whitespace-nowrap md:[&_h2]:text-[clamp(2rem,4vw,3.25rem)]">
            <SectionHeading
              title="Choose Your Loan. Plan Your EMI."
              accent="Apply"
              accentClass="bg-[linear-gradient(180deg,#40B5FF_0%,#40B5FF_55%,#1A2B56_100%)] bg-clip-text text-transparent"
            />
          </div>
        )}

        <div
          className="relative mt-6 md:mt-16"
          onPointerDownCapture={stopAutoRoll}
          onKeyDownCapture={stopAutoRoll}
          onInputCapture={stopAutoRoll}
        >
          {/* Loan wheel: tablet/desktop — phones use the title dropdown below. */}
          {isDesktop ? (
            <div
              onPointerEnter={stopAutoRoll}
              onWheel={stopAutoRoll}
              className="relative z-20 h-[26rem] lg:absolute lg:-inset-y-24 lg:-left-16 lg:h-auto lg:w-[calc((100%-8rem)/3+2.5rem)] lg:py-24 lg:pl-10"
              style={{
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%)",
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%)",
              }}
            >
              {/* Light-blue capsule behind the focused loan; up/down arrows step the wheel. */}
              <div
                aria-hidden
                className="pointer-events-none absolute top-1/2 right-6 left-7 z-[5] h-[3.35rem] -translate-y-1/2 rounded-full border-2 border-[#1A2B56] bg-[#c8e9ff] lg:right-10 lg:left-12"
              />
              <div className="absolute top-1/2 right-8 z-20 flex -translate-y-1/2 flex-col items-center lg:right-12">
                <button
                  type="button"
                  aria-label="Show previous loan"
                  onClick={() => stepWheel(-1)}
                  className="flex h-5 w-8 items-center justify-center text-[#1A2B56] transition-colors hover:text-[#40B5FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A2B56]"
                >
                  <svg
                    viewBox="0 0 20 20"
                    aria-hidden
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 12.5 10 7.5 15 12.5" />
                  </svg>
                </button>
                <button
                  type="button"
                  aria-label="Show next loan"
                  onClick={() => stepWheel(1)}
                  className="flex h-5 w-8 items-center justify-center text-[#1A2B56] transition-colors hover:text-[#40B5FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A2B56]"
                >
                  <svg
                    viewBox="0 0 20 20"
                    aria-hidden
                    className="h-3.5 w-3.5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.25"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M5 7.5 10 12.5 15 7.5" />
                  </svg>
                </button>
              </div>
              <OptionWheel
                ref={wheelRef}
                key={wheel.epoch}
                // Listed twice so the looping wheel has enough rows to show three faded
                // neighbours on both sides of the selection.
                items={[...pickerProducts, ...pickerProducts].map(
                  (item) => item.label,
                )}
                defaultSelected={Math.max(
                  0,
                  pickerProducts.findIndex((item) => item.key === product.key),
                )}
                onChange={(index) => {
                  const picked = pickerProducts[index % pickerProducts.length];
                  if (!picked || picked.key === product.key) return;
                  choose(picked.key);
                }}
                fontSize={1.5}
                spacing={1.62}
                curve={1}
                tilt={8}
                blur={1.6}
                fade={0.25}
                minOpacity={0}
                inset={28}
                loop
                autoAdvance={autoRoll ? 1000 : 0}
                textColor="rgba(26,43,86,0.45)"
                activeColor="#1A2B56"
                className="relative z-10 font-sans !overflow-visible [&_[role=option]]:!font-medium [&_[role=option]]:!normal-case [&_[role=option]]:tracking-normal [&_[role=option][aria-selected=true]]:!font-semibold"
              />
            </div>
          ) : null}
          {/* Outside the masked wheel so the arrow isn't clipped. */}
          {isDesktop ? (
            <div
              aria-hidden
              className="pointer-events-none absolute top-1/2 left-[calc((100%-4rem)/3-2.75rem)] z-30 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
            >
              <MotionConfig reducedMotion="never">
                <motion.div
                  animate={{ x: [0, 12, 0] }}
                  transition={{
                    duration: 1.6,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <Image
                    src="/arr.png"
                    alt=""
                    width={220}
                    height={220}
                    unoptimized
                    draggable={false}
                    className="block h-auto w-[3.25rem] drop-shadow-[0_8px_16px_rgba(26,43,86,0.18)] xl:w-[3.85rem]"
                  />
                </motion.div>
              </MotionConfig>
            </div>
          ) : null}
          <div className="relative grid items-stretch gap-y-7 md:gap-y-12 lg:grid-cols-3 lg:gap-x-16">
            <div className="hidden lg:block" aria-hidden />

            <div className="flex flex-col justify-center py-0 md:py-2 lg:translate-y-16">
              <label className="sr-only">
                <span className="text-[11px] font-semibold tracking-[0.16em] text-[#8b95a6] uppercase">
                  Loan product
                </span>
                <select
                  value={product.key}
                  onChange={(event) => chooseExternal(event.target.value)}
                  className="mt-2 w-full cursor-pointer appearance-none rounded-2xl border border-[#d5e3f2] bg-white bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 20 20%22 fill=%22%2316529c%22><path d=%22M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat px-4 py-3 text-[15px] font-semibold text-[#1A2B56] shadow-[0_1px_2px_rgba(26,43,86,0.04)] outline-none focus:border-[#40B5FF] focus:ring-3 focus:ring-[#40B5FF]/20"
                >
                  {pickerProducts.map((item) => (
                    <option key={item.key} value={item.key}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </label>

              <div>
                <div ref={loanMenuRef} className="relative mb-4 flex justify-center md:-mt-4 md:mb-8">
                  <h3 className="flex items-center justify-center gap-1.5 text-center text-lg font-extrabold tracking-tight text-[#1A2B56] md:text-2xl">
                    <span>{product.label}</span>
                    <button
                      type="button"
                      aria-label="Choose loan type"
                      aria-haspopup="listbox"
                      aria-expanded={loanMenuOpen}
                      onClick={() => setLoanMenuOpen((open) => !open)}
                      className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#1A2B56] transition-colors hover:bg-[#1A2B56]/8 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A2B56] md:h-8 md:w-8"
                    >
                      <svg
                        viewBox="0 0 20 20"
                        aria-hidden
                        className={`h-3.5 w-3.5 transition-transform md:h-4 md:w-4 ${loanMenuOpen ? "rotate-180" : ""}`}
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M5 7.5 10 12.5 15 7.5" />
                      </svg>
                    </button>
                  </h3>
                  {loanMenuOpen ? (
                    <ul
                      role="listbox"
                      aria-label="Loan types"
                      className="absolute top-[calc(100%+0.5rem)] left-1/2 z-30 max-h-64 w-[min(100%,16rem)] -translate-x-1/2 overflow-auto rounded-2xl border border-[#d5e3f2] bg-white py-1.5 shadow-[0_16px_40px_rgba(26,43,86,0.14)]"
                    >
                      {pickerProducts.map((item) => {
                        const selected = item.key === product.key;
                        return (
                          <li key={item.key} role="option" aria-selected={selected}>
                            <button
                              type="button"
                              onClick={() => chooseLoanFromMenu(item.key)}
                              className={`flex w-full px-4 py-2.5 text-left text-[15px] transition-colors hover:bg-[#eef5fc] ${
                                selected
                                  ? "font-semibold text-[#1A2B56]"
                                  : "font-medium text-[#3a4d66]"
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
                <div className="mx-auto grid w-full max-w-[18.5rem] gap-3.5 md:mx-0 md:max-w-none md:gap-8">
              <SliderRow
                label="Loan Amount"
                    boxed
                value={amount}
                min={CALC_MIN_AMOUNT}
                max={CALC_MAX_AMOUNT}
                step={CALC_AMOUNT_STEP}
                display={rupees}
                parse={(raw) => Number(raw.replace(/[^0-9]/g, ""))}
                onChange={setAmount}
                ticks={[
                  compactAmount(CALC_MIN_AMOUNT),
                  compactAmount(CALC_MAX_AMOUNT),
                ]}
              />
              <SliderRow
                label="Interest Rate (% p.a.)"
                value={rate}
                min={product.minRate}
                max={CALC_MAX_RATE}
                step={0.01}
                display={(value) => `${value.toFixed(2)}%`}
                parse={(raw) =>
                  Math.round(parseFloat(raw.replace(/[^0-9.]/g, "")) * 100) /
                  100
                }
                onChange={setRate}
                    ticks={[`${product.minRate}%`, `${CALC_MAX_RATE}%`]}
                  />
                  <SliderRow
                    label="Loan Tenure"
                    value={tenure}
                    min={1}
                    max={product.maxTenure}
                    step={1}
                    display={(value) =>
                      `${value} ${value === 1 ? "Year" : "Years"}`
                    }
                    parse={(raw) => Number(raw.replace(/[^0-9]/g, ""))}
                    onChange={setTenure}
                    ticks={[`1 Year`, `${product.maxTenure} Years`]}
                  />
                </div>
              </div>
            </div>

            <div
              className="flex flex-col items-center justify-start px-3 pt-3 pb-2 text-center md:px-0 md:pt-[18px] md:pb-2 lg:translate-y-16"
              aria-live="polite"
            >
              <p className="text-[10px] font-semibold tracking-[0.16em] text-[#5b6b82] uppercase md:text-[11px]">
                Estimated Instalment
              </p>
              <p className="mt-1.5 flex items-baseline justify-center gap-1.5 text-[#1A2B56] md:mt-3">
                <span className="text-[clamp(1.65rem,6vw,2.1rem)] leading-none font-black tracking-[-0.04em] md:text-[clamp(2.1rem,2.9vw,2.65rem)]">
                  <Counter
                    value={Math.round(emi)}
                    locale="en-IN"
                    decimals={0}
                    prefix="₹"
                    fontSize="1em"
                    fontWeight="inherit"
                    textColor="inherit"
                    duration={0.5}
                    intro={false}
                  />
                </span>
                <span className="text-xs font-semibold text-[#5b6b82] md:text-sm">/mo</span>
              </p>

              <div className="mt-5 flex items-center justify-center gap-5 pl-6 md:mt-8 md:items-end md:gap-7 md:pl-0">
                <EmiDonut
                  interestShare={interestShare}
                  principal={amount}
                  interest={interest}
                />

                <dl className="grid gap-3 text-left md:gap-4">
                  <div>
                    <dt className="text-[9px] font-semibold tracking-[0.14em] text-[#5b6b82] uppercase md:text-[10px]">
                      Total Payable
                    </dt>
                    <dd className="mt-0.5 text-[13px] font-bold text-[#1A2B56] md:mt-1 md:text-sm">
                      {rupees(total)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-[9px] font-semibold tracking-[0.14em] text-[#5b6b82] uppercase md:text-[10px]">
                      Repayment Period
                    </dt>
                    <dd className="mt-0.5 text-[13px] font-bold whitespace-nowrap text-[#1A2B56] md:mt-1 md:text-sm">
                      {months} Installments
                    </dd>
                  </div>
                </dl>
              </div>
                </div>

            <div className="flex justify-center lg:col-start-2 lg:mt-9 lg:translate-y-6">
              {/* Mobile → eligibility page; desktop keeps the in-place popup. */}
              <EligibilityLink
                product={product.key}
                className="inline-flex w-52 items-center justify-center rounded-full bg-[#1A2B56] px-5 py-2.5 text-center text-[14px] font-semibold text-white transition-colors hover:bg-[#1A2B56] md:hidden"
              >
                Apply for this Loan
              </EligibilityLink>
              <button
                type="button"
                onClick={() => setApplying(true)}
                className="hidden w-52 rounded-full bg-[#1A2B56] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1A2B56] md:inline-flex md:w-56 md:items-center md:justify-center md:px-6 md:py-3.5 md:text-[15px]"
              >
                Apply for this Loan
              </button>
            </div>
          </div>
        </div>
      </div>

      <Modal
        open={applying}
        onClose={() => setApplying(false)}
        labelledBy="loan-form-title"
        bare
      >
        <EligibilityQuickForm
          key={product.key}
          titleId="loan-form-title"
          title="Apply Instantly"
          defaultLoanType={product.key}
          onClose={() => setApplying(false)}
        />
      </Modal>
    </section>
  );
}
