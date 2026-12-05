import { EligibilityLink } from "@/components/eligibility-link";
import { Icon, type IconName } from "@/components/ui";
import { contact } from "@/lib/site";

type Purpose = {
  title: string;
  description: string;
  icon: IconName;
  stat: { label: string; value: string };
  highlight?: string;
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
    description:
      "Fund tuition, living costs and travel for higher studies abroad.",
    icon: "book",
    stat: { label: "Avg. loan", value: "₹25L" },
    tone: {
      iconBg: "bg-[#eef2ff]",
      iconText: "text-[#4f46e5]",
      ring: "group-hover:border-[#c7d2fe]",
      glow: "from-[#eef2ff]",
    },
  },
  {
    title: "Medical Emergency",
    description:
      "Get instant funds for hospital bills, surgery and treatment.",
    icon: "plusCircle",
    stat: { label: "Approval in", value: "24 hrs" },
    highlight: "Fastest",
    tone: {
      iconBg: "bg-[#fff1f2]",
      iconText: "text-[#e11d48]",
      ring: "group-hover:border-[#fecdd3]",
      glow: "from-[#fff1f2]",
    },
  },
  {
    title: "Wedding",
    description:
      "Cover venue, catering, jewellery and every detail of the big day.",
    icon: "heart",
    stat: { label: "Avg. loan", value: "₹8L" },
    highlight: "Popular",
    tone: {
      iconBg: "bg-[#fdf2f8]",
      iconText: "text-[#db2777]",
      ring: "group-hover:border-[#fbcfe8]",
      glow: "from-[#fdf2f8]",
    },
  },
  {
    title: "Debt Consolidation",
    description:
      "Merge high-interest credit card and loan dues into one low EMI.",
    icon: "coins",
    stat: { label: "Avg. saved", value: "₹4L" },
    tone: {
      iconBg: "bg-[#ecfdf5]",
      iconText: "text-[#059669]",
      ring: "group-hover:border-[#a7f3d0]",
      glow: "from-[#ecfdf5]",
    },
  },
  {
    title: "Travel & Vacation",
    description:
      "Book flights, stays and experiences now, and pay in easy EMIs.",
    icon: "compass",
    stat: { label: "Avg. loan", value: "₹3L" },
    tone: {
      iconBg: "bg-[#f0f9ff]",
      iconText: "text-[#0284c7]",
      ring: "group-hover:border-[#bae6fd]",
      glow: "from-[#f0f9ff]",
    },
  },
  {
    title: "Home Renovation",
    description:
      "Upgrade interiors, repairs or furnishing without touching savings.",
    icon: "home",
    stat: { label: "Avg. loan", value: "₹5L" },
    tone: {
      iconBg: "bg-[#fffbeb]",
      iconText: "text-[#d97706]",
      ring: "group-hover:border-[#fde68a]",
      glow: "from-[#fffbeb]",
    },
  },
];

/** Personal-loan purpose grid from public/reasons. */
export function PersonalUseCases() {
  return (
    <section
      id="use-cases"
      className="relative overflow-hidden bg-[#f7fbff] py-16 text-[#1A2B56] sm:py-20 md:py-24"
    >
      <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center rounded-full bg-[#e8f4fc] px-3 py-1 text-xs font-semibold tracking-[0.14em] text-[#1A8AD9] uppercase">
            Personal loans
          </span>
          <h2 className="font-agrandir mt-4 text-[clamp(1.85rem,4vw,3rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
            A loan for every need
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#5b6b82] sm:text-lg">
            Pick what you&apos;re planning for and we&apos;ll match you with the
            best offers from our lending partners.
          </p>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PURPOSES.map((p) => (
            <li key={p.title}>
              <EligibilityLink
                product="personal"
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#e3eaf4] bg-white p-6 shadow-[0_10px_28px_rgba(26,43,86,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_44px_rgba(26,43,86,0.12)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#40B5FF] focus-visible:ring-offset-2 ${p.tone.ring}`}
              >
                <div
                  aria-hidden
                  className={`pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-gradient-to-br ${p.tone.glow} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative flex items-start justify-between">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl ${p.tone.iconBg} ${p.tone.iconText} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon name={p.icon} className="h-6 w-6" />
                  </div>
                  {p.highlight ? (
                    <span className="rounded-full bg-[#1A2B56] px-2.5 py-1 text-[11px] font-semibold text-white">
                      {p.highlight}
                    </span>
                  ) : null}
                </div>

                <h3 className="relative mt-5 text-lg font-semibold text-[#1A2B56]">
                  {p.title}
                </h3>
                <p className="relative mt-1.5 text-sm leading-relaxed text-[#5b6b82]">
                  {p.description}
                </p>

                <div className="relative mt-6 flex items-end justify-between border-t border-[#eef3f9] pt-4">
                  <div>
                    <p className="text-[11px] font-medium tracking-wide text-[#8b95a6] uppercase">
                      {p.stat.label}
                    </p>
                    <p className="text-lg font-bold text-[#1A2B56]">
                      {p.stat.value}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2A9EF5]">
                    Explore
                    <Icon
                      name="arrowRight"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </EligibilityLink>
            </li>
          ))}
        </ul>

        <div className="mt-12 flex flex-col items-center justify-between gap-5 rounded-2xl bg-[linear-gradient(90deg,#1A2B56_0%,#1E4F8C_100%)] px-6 py-8 text-center sm:flex-row sm:px-10 sm:text-left">
          <div>
            <h3 className="text-xl font-semibold text-white">
              Don&apos;t see your need?
            </h3>
            <p className="mt-1 text-sm text-[#b7d7f5]">
              Our loan experts will find the right option for you, at no cost.
            </p>
          </div>
          <a
            href={`mailto:${contact.email}`}
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#1A2B56] shadow-sm transition hover:bg-[#e7f3ff] focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#1A2B56]"
          >
            <Icon name="phone" className="h-4 w-4" />
            Talk to an expert
          </a>
        </div>
      </div>
    </section>
  );
}
