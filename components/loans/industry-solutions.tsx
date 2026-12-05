"use client";

import { useState } from "react";
import { EligibilityLink } from "@/components/eligibility-link";
import { Icon, type IconName } from "@/components/ui";
import { contact } from "@/lib/site";

type Industry = {
  name: string;
  short: string;
  description: string;
  solutions: string[];
  idealFor: string[];
  icon: IconName;
};

const INDUSTRIES: Industry[] = [
  {
    name: "Manufacturing",
    short: "Machinery, materials, expansion",
    description:
      "Keep production lines running and scale capacity with financing built around your procurement and order cycles.",
    solutions: [
      "Equipment & machinery financing",
      "Raw material procurement",
      "Plant expansion capital",
      "Working capital limits",
    ],
    idealFor: ["MSMEs", "OEM suppliers", "Ancillary units"],
    icon: "building",
  },
  {
    name: "Retail & E-commerce",
    short: "Inventory, seasonal, POS",
    description:
      "Stock up ahead of peak seasons and smooth out cash flow between sales cycles, online or in-store.",
    solutions: [
      "Inventory financing",
      "Seasonal & festive loans",
      "POS-linked repayment",
      "Marketplace seller loans",
    ],
    idealFor: ["D2C brands", "Store owners", "Marketplace sellers"],
    icon: "wallet",
  },
  {
    name: "Healthcare",
    short: "Equipment, clinics, capital",
    description:
      "Invest in diagnostics, open new clinics or upgrade facilities without straining day-to-day operations.",
    solutions: [
      "Medical equipment loans",
      "Clinic setup & expansion",
      "Working capital",
      "Doctor professional loans",
    ],
    idealFor: ["Clinics", "Diagnostic labs", "Doctors"],
    icon: "plusCircle",
  },
  {
    name: "Technology & Startups",
    short: "Growth, runway, hardware",
    description:
      "Extend runway between funding rounds and invest in growth without giving up more equity.",
    solutions: [
      "Revenue-based financing",
      "Venture debt options",
      "IT hardware financing",
      "Unsecured business loans",
    ],
    idealFor: ["SaaS companies", "IT services", "Funded startups"],
    icon: "spark",
  },
  {
    name: "Food & Hospitality",
    short: "Fit-outs, kitchens, outlets",
    description:
      "Open new outlets, renovate interiors and equip kitchens with financing that matches footfall-driven cash flow.",
    solutions: [
      "Outlet setup & fit-out loans",
      "Kitchen equipment financing",
      "Renovation capital",
      "Card-swipe based loans",
    ],
    idealFor: ["Restaurants", "Cloud kitchens", "Hotels"],
    icon: "target",
  },
  {
    name: "Export / Import",
    short: "Trade, shipments, forex",
    description:
      "Bridge the gap between shipment and payment, and fund international orders with confidence.",
    solutions: [
      "Pre & post-shipment credit",
      "Letter of credit support",
      "Invoice discounting",
      "Trade working capital",
    ],
    idealFor: ["Exporters", "Importers", "Trading houses"],
    icon: "compass",
  },
];

/** Industry tabs + detail panel from public/section, tuned to Finkuby blue. */
export function IndustrySolutions() {
  const [active, setActive] = useState(0);
  const ind = INDUSTRIES[active];

  return (
    <section
      id="industries"
      className="relative overflow-hidden bg-[#f7fbff] py-16 text-[#1A2B56] sm:py-20 md:py-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-[#40B5FF]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#b7ddf8] bg-white px-3.5 py-1.5 text-xs font-semibold tracking-[0.08em] text-[#1A6FB5] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#40B5FF]" />
            Industries we serve
          </span>
          <h2 className="font-agrandir mt-5 text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
            Specialized solutions for{" "}
            <span className="text-[#40B5FF]">every industry</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#5b6b82]">
            Domain-aware matching so your sector’s cash cycle and capital needs
            aren’t treated as one-size-fits-all.
          </p>
        </div>

        <div className="mt-12 grid gap-5 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-6">
          <div
            role="tablist"
            aria-label="Industries"
            className="-mx-5 flex gap-3 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {INDUSTRIES.map((item, i) => {
              const on = i === active;
              return (
                <button
                  key={item.name}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`group relative flex shrink-0 items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#40B5FF] lg:w-full lg:gap-4 lg:p-4 ${
                    on
                      ? "border-[#40B5FF] bg-white shadow-[0_12px_28px_rgba(64,181,255,0.16)]"
                      : "border-[#d9e6f4] bg-white/70 hover:border-[#b7ddf8] hover:bg-white"
                  }`}
                >
                  <span
                    className={`absolute inset-y-3 left-0 w-1 rounded-r-full bg-[#40B5FF] transition-opacity ${
                      on ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors lg:h-11 lg:w-11 ${
                      on
                        ? "bg-[#40B5FF] text-white"
                        : "bg-[#e8f5ff] text-[#1A6FB5]"
                    }`}
                  >
                    <Icon name={item.icon} className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold whitespace-nowrap text-[#1A2B56]">
                      {item.name}
                    </span>
                    <span className="mt-0.5 hidden text-sm text-[#5b6b82] lg:block">
                      {item.short}
                    </span>
                  </span>
                  <Icon
                    name="arrowRight"
                    className={`hidden h-4 w-4 shrink-0 transition-all lg:block ${
                      on
                        ? "translate-x-0 text-[#40B5FF] opacity-100"
                        : "-translate-x-1 text-[#8b95a6] opacity-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            key={ind.name}
            className="relative overflow-hidden rounded-3xl bg-[linear-gradient(135deg,#40B5FF_0%,#2a7ec4_42%,#1A2B56_100%)] p-7 text-white shadow-[0_24px_48px_rgba(26,43,86,0.22)] motion-safe:animate-[industryFadeUp_.45s_ease-out] sm:p-9"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(white_1px,transparent_1.2px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom_left,black,transparent_60%)]"
            />
            <Icon
              name={ind.icon}
              className="pointer-events-none absolute -right-10 -bottom-10 h-64 w-64 text-white/[0.06]"
            />

            <div className="relative">
              <div className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-[#1A6FB5] shadow-lg sm:h-14 sm:w-14">
                  <Icon name={ind.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.18em] text-[#dff1ff] uppercase">
                    Industry focus
                  </p>
                  <h3 className="text-2xl font-bold sm:text-3xl">{ind.name}</h3>
                </div>
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90 sm:mt-6">
                {ind.description}
              </p>

              <p className="mt-7 text-xs font-semibold tracking-[0.18em] text-[#dff1ff] uppercase sm:mt-8">
                What we fund
              </p>
              <ul className="mt-3 grid gap-2.5 sm:grid-cols-2 sm:gap-3">
                {ind.solutions.map((s) => (
                  <li
                    key={s}
                    className="flex items-center gap-3 rounded-xl bg-white/10 px-3.5 py-2.5 text-sm font-medium ring-1 ring-white/15 backdrop-blur-sm sm:px-4 sm:py-3"
                  >
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#7dd3fc] text-[#1A2B56]">
                      <Icon name="check" className="h-3.5 w-3.5" />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap items-center gap-2 sm:mt-6">
                <span className="text-sm text-[#dff1ff]">Ideal for:</span>
                {ind.idealFor.map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-white/25 px-3 py-1 text-xs font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3 sm:mt-8">
                <EligibilityLink
                  product="business"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1A2B56] transition hover:bg-[#eaf6ff]"
                >
                  Check eligibility
                  <Icon
                    name="arrowRight"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  />
                </EligibilityLink>
                <a
                  href={contact.phoneHref}
                  className="inline-flex items-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Talk to a specialist
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`@keyframes industryFadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
