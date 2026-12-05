"use client";

import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Coins,
  HeartHandshake,
  Home,
  Plane,
  Stethoscope,
  PhoneCall,
  type LucideIcon,
} from "lucide-react";

type Purpose = {
  title: string;
  description: string;
  href: string;
  icon: LucideIcon;
  stat: { label: string; value: string };
  highlight?: string; // optional small tag, e.g. "Popular"
  tone: {
    iconBg: string;
    iconText: string;
    ring: string;
    glow: string;
  };
};

const PURPOSES: Purpose[] = [
  {
    title: "Education",
    description: "Fund tuition, living costs and travel for higher studies abroad.",
    href: "/loans/personal/education",
    icon: BookOpen,
    stat: { label: "Avg. loan", value: "₹25L" },
    tone: {
      iconBg: "bg-indigo-50",
      iconText: "text-indigo-600",
      ring: "group-hover:border-indigo-200",
      glow: "from-indigo-50",
    },
  },
  {
    title: "Medical Emergency",
    description: "Get instant funds for hospital bills, surgery and treatment.",
    href: "/loans/personal/medical",
    icon: Stethoscope,
    stat: { label: "Approval in", value: "24 hrs" },
    highlight: "Fastest",
    tone: {
      iconBg: "bg-rose-50",
      iconText: "text-rose-600",
      ring: "group-hover:border-rose-200",
      glow: "from-rose-50",
    },
  },
  {
    title: "Wedding",
    description: "Cover venue, catering, jewellery and every detail of the big day.",
    href: "/loans/personal/wedding",
    icon: HeartHandshake,
    stat: { label: "Avg. loan", value: "₹8L" },
    highlight: "Popular",
    tone: {
      iconBg: "bg-pink-50",
      iconText: "text-pink-600",
      ring: "group-hover:border-pink-200",
      glow: "from-pink-50",
    },
  },
  {
    title: "Debt Consolidation",
    description: "Merge high-interest credit card and loan dues into one low EMI.",
    href: "/loans/personal/debt-consolidation",
    icon: Coins,
    stat: { label: "Avg. saved", value: "₹4L" },
    tone: {
      iconBg: "bg-emerald-50",
      iconText: "text-emerald-600",
      ring: "group-hover:border-emerald-200",
      glow: "from-emerald-50",
    },
  },
  {
    title: "Travel & Vacation",
    description: "Book flights, stays and experiences now, and pay in easy EMIs.",
    href: "/loans/personal/travel",
    icon: Plane,
    stat: { label: "Avg. loan", value: "₹3L" },
    tone: {
      iconBg: "bg-sky-50",
      iconText: "text-sky-600",
      ring: "group-hover:border-sky-200",
      glow: "from-sky-50",
    },
  },
  {
    title: "Home Renovation",
    description: "Upgrade interiors, repairs or furnishing without touching savings.",
    href: "/loans/personal/home-renovation",
    icon: Home,
    stat: { label: "Avg. loan", value: "₹5L" },
    tone: {
      iconBg: "bg-amber-50",
      iconText: "text-amber-600",
      ring: "group-hover:border-amber-200",
      glow: "from-amber-50",
    },
  },
];

export default function LoanPurposeGrid() {
  return (
    <section className="bg-slate-50 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700">
            Personal loans
          </span>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            A loan for every need
          </h2>
          <p className="mt-3 text-base text-slate-600 sm:text-lg">
            Pick what you're planning for and we'll match you with the best offers from our lending partners.
          </p>
        </div>

        {/* Cards */}
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PURPOSES.map((p) => {
            const Icon = p.icon;
            return (
              <li key={p.title}>
                <Link
                  href={p.href}
                  className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-200/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 ${p.tone.ring}`}
                >
                  {/* soft corner glow on hover */}
                  <div
                    aria-hidden
                    className={`pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-gradient-to-br ${p.tone.glow} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                  />

                  <div className="relative flex items-start justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${p.tone.iconBg} ${p.tone.iconText} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <Icon className="h-6 w-6" strokeWidth={2} />
                    </div>
                    {p.highlight && (
                      <span className="rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white">
                        {p.highlight}
                      </span>
                    )}
                  </div>

                  <h3 className="relative mt-5 text-lg font-semibold text-slate-900">
                    {p.title}
                  </h3>
                  <p className="relative mt-1.5 text-sm leading-relaxed text-slate-600">
                    {p.description}
                  </p>

                  <div className="relative mt-6 flex items-end justify-between border-t border-slate-100 pt-4">
                    <div>
                      <p className="text-[11px] font-medium uppercase tracking-wide text-slate-500">
                        {p.stat.label}
                      </p>
                      <p className="text-lg font-bold text-slate-900">{p.stat.value}</p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
                      Explore
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl bg-gradient-to-r from-slate-900 to-blue-900 px-6 py-8 text-center sm:flex-row sm:px-10 sm:text-left">
          <div>
            <h3 className="text-xl font-semibold text-white">Don't see your need?</h3>
            <p className="mt-1 text-sm text-blue-100">
              Our loan experts will find the right option for you, at no cost.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 shadow-sm transition hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
          >
            <PhoneCall className="h-4 w-4" />
            Talk to an expert
          </Link>
        </div>
      </div>
    </section>
  );
}
