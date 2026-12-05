"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Factory,
  Globe,
  HeartPulse,
  Monitor,
  ShoppingBag,
  Utensils,
  type LucideIcon,
} from "lucide-react";

type Industry = {
  name: string;
  short: string;
  description: string;
  solutions: string[];
  idealFor: string[];
  href: string;
  icon: LucideIcon;
};

const INDUSTRIES: Industry[] = [
  {
    name: "Manufacturing",
    short: "Machinery, materials, expansion",
    description:
      "Keep production lines running and scale capacity with financing built around your procurement and order cycles.",
    solutions: ["Equipment & machinery financing", "Raw material procurement", "Plant expansion capital", "Working capital limits"],
    idealFor: ["MSMEs", "OEM suppliers", "Ancillary units"],
    href: "/business-loans/manufacturing",
    icon: Factory,
  },
  {
    name: "Retail & E-commerce",
    short: "Inventory, seasonal, POS",
    description:
      "Stock up ahead of peak seasons and smooth out cash flow between sales cycles, online or in-store.",
    solutions: ["Inventory financing", "Seasonal & festive loans", "POS-linked repayment", "Marketplace seller loans"],
    idealFor: ["D2C brands", "Store owners", "Marketplace sellers"],
    href: "/business-loans/retail",
    icon: ShoppingBag,
  },
  {
    name: "Healthcare",
    short: "Equipment, clinics, capital",
    description:
      "Invest in diagnostics, open new clinics or upgrade facilities without straining day-to-day operations.",
    solutions: ["Medical equipment loans", "Clinic setup & expansion", "Working capital", "Doctor professional loans"],
    idealFor: ["Clinics", "Diagnostic labs", "Doctors"],
    href: "/business-loans/healthcare",
    icon: HeartPulse,
  },
  {
    name: "Technology & Startups",
    short: "Growth, runway, hardware",
    description:
      "Extend runway between funding rounds and invest in growth without giving up more equity.",
    solutions: ["Revenue-based financing", "Venture debt", "IT hardware financing", "Unsecured business loans"],
    idealFor: ["SaaS companies", "IT services", "Funded startups"],
    href: "/business-loans/technology",
    icon: Monitor,
  },
  {
    name: "Food & Hospitality",
    short: "Fit-outs, kitchens, outlets",
    description:
      "Open new outlets, renovate interiors and equip kitchens with financing that matches your footfall-driven cash flow.",
    solutions: ["Outlet setup & fit-out loans", "Kitchen equipment financing", "Renovation capital", "Card-swipe based loans"],
    idealFor: ["Restaurants", "Cloud kitchens", "Hotels"],
    href: "/business-loans/hospitality",
    icon: Utensils,
  },
  {
    name: "Export / Import",
    short: "Trade, shipments, forex",
    description:
      "Bridge the gap between shipment and payment, and fund international orders with confidence.",
    solutions: ["Pre & post-shipment credit", "Letter of credit support", "Invoice discounting", "Trade working capital"],
    idealFor: ["Exporters", "Importers", "Trading houses"],
    href: "/business-loans/trade",
    icon: Globe,
  },
];

export default function IndustrySolutions() {
  const [active, setActive] = useState(0);
  const ind = INDUSTRIES[active];
  const ActiveIcon = ind.icon;

  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">
      {/* background wash */}
      <div aria-hidden className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-full bg-blue-200/40 blur-3xl" />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            Industries we serve
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#1A2B56] sm:text-5xl">
            Specialized solutions for <span className="text-blue-600">every industry</span>
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Deep domain expertise to understand and serve your industry-specific needs.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* Industry list */}
          <div
            role="tablist"
            aria-label="Industries"
            className="-mx-4 flex gap-3 overflow-x-auto px-4 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
          >
            {INDUSTRIES.map((item, i) => {
              const Icon = item.icon;
              const on = i === active;
              return (
                <button
                  key={item.name}
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setActive(i)}
                  className={`group relative flex shrink-0 items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:w-full ${
                    on
                      ? "border-blue-500 bg-white shadow-lg shadow-blue-500/10"
                      : "border-slate-200 bg-white/70 hover:border-blue-200 hover:bg-white"
                  }`}
                >
                  <span
                    className={`absolute inset-y-3 left-0 w-1 rounded-r-full bg-blue-600 transition-opacity ${on ? "opacity-100" : "opacity-0"}`}
                  />
                  <span
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-colors ${
                      on ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-600"
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block whitespace-nowrap font-semibold text-[#1A2B56]">{item.name}</span>
                    <span className="hidden text-sm text-slate-500 lg:block">{item.short}</span>
                  </span>
                  <ArrowRight
                    className={`hidden h-4 w-4 shrink-0 transition-all lg:block ${
                      on ? "translate-x-0 text-blue-600 opacity-100" : "-translate-x-1 text-slate-400 opacity-0 group-hover:opacity-100"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Detail panel */}
          <div
            role="tabpanel"
            key={ind.name}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 via-blue-700 to-[#1A2B56] p-8 text-white shadow-2xl shadow-blue-900/20 motion-safe:animate-[fadeUp_.45s_ease-out] sm:p-10"
          >
            {/* dot texture + ghost icon */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 opacity-20 [background-image:radial-gradient(white_1px,transparent_1.2px)] [background-size:20px_20px] [mask-image:linear-gradient(to_bottom_left,black,transparent_60%)]"
            />
            <ActiveIcon aria-hidden className="pointer-events-none absolute -bottom-10 -right-10 h-64 w-64 text-white/[0.06]" strokeWidth={1.5} />

            <div className="relative">
              <div className="flex items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-blue-700 shadow-lg">
                  <ActiveIcon className="h-7 w-7" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">Industry focus</p>
                  <h3 className="text-2xl font-bold sm:text-3xl">{ind.name}</h3>
                </div>
              </div>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-blue-50/90">{ind.description}</p>

              <p className="mt-8 text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">What we fund</p>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {ind.solutions.map((s) => (
                  <li key={s} className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-3 text-sm font-medium ring-1 ring-white/15 backdrop-blur-sm">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sky-400/90 text-[#1A2B56]">
                      <Check className="h-3.5 w-3.5" strokeWidth={3} />
                    </span>
                    {s}
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="text-sm text-blue-200">Ideal for:</span>
                {ind.idealFor.map((t) => (
                  <span key={t} className="rounded-full border border-white/25 px-3 py-1 text-xs font-medium">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={ind.href}
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1A2B56] transition hover:bg-blue-50"
                >
                  Explore {ind.name} loans
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Talk to a specialist
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* keyframes for the panel fade-in (or move to globals.css) */}
      <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}`}</style>
    </section>
  );
}
