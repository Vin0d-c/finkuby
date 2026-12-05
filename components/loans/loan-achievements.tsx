import Image from "next/image";

const achievements = [
  {
    amount: "₹1.50 Crore",
    bank: "ICICI Bank",
    logo: "/banks/icici.svg",
    label: "Personal Loan Disbursed",
    detail: "Single Ticket Disbursal",
    badge: "PAN India All-Time High Ticket Size",
  },
  {
    amount: "₹95 Lakhs",
    bank: "Axis Bank",
    logo: "/banks/axis.svg",
    label: "Personal Loan Disbursed",
    detail: "Single Ticket Disbursal",
    badge: "PAN India All-Time High Ticket Size",
  },
] as const;

/** Milestone strip for personal loan — site navy/sky language, not promo-graphic chrome. */
export function LoanAchievements() {
  return (
    <section
      id="achievements"
      className="relative overflow-hidden bg-white py-10 text-[#1A2B56] sm:py-12 md:py-14"
    >
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-agrandir text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56]">
            Our Achievements
          </h2>
          <p className="mt-2 text-sm font-medium tracking-[0.04em] text-[#40B5FF] sm:mt-3 sm:text-[15px]">
            Milestone disbursals with partner banks
          </p>
        </div>

        <div className="mt-8 grid items-start gap-5 sm:mt-9 sm:gap-6 lg:grid-cols-[minmax(0,18.5rem)_minmax(0,18.5rem)_minmax(0,1fr)] xl:grid-cols-[minmax(0,19.5rem)_minmax(0,19.5rem)_minmax(0,1fr)] xl:gap-8">
          {achievements.map((item) => (
            <article
              key={item.amount}
              className="relative mx-auto flex min-h-[22rem] w-full max-w-md flex-col overflow-hidden rounded-2xl bg-[#1A2B56] px-5 py-6 text-white shadow-[0_16px_36px_rgba(26,43,86,0.18)] sm:min-h-[24rem] sm:max-w-lg sm:px-6 sm:py-7 lg:mx-0 lg:max-w-none lg:-translate-x-6"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-[0.3] [background-image:radial-gradient(circle,rgba(64,181,255,0.45)_1px,transparent_1.2px)] [background-size:14px_14px] [mask-image:radial-gradient(ellipse_at_center,transparent_28%,#000_78%)]"
              />
              <div
                aria-hidden
                className="pointer-events-none absolute inset-3 sm:inset-4"
              >
                <Image
                  src="/outline.png"
                  alt=""
                  fill
                  sizes="320px"
                  className="object-contain object-center opacity-[0.28] blur-[1.5px]"
                />
              </div>
              <div className="relative flex h-full flex-col">
                <div className="flex items-start justify-between gap-3">
                  <p className="text-[10px] font-semibold tracking-[0.14em] text-[#40B5FF] uppercase sm:text-[11px]">
                    {item.label}
                  </p>
                  <span className="flex h-8 shrink-0 items-center rounded-lg bg-white/95 px-2.5">
                    <Image
                      src={item.logo}
                      alt={item.bank}
                      width={72}
                      height={24}
                      className="h-5 w-auto object-contain"
                    />
                  </span>
                </div>

                <p className="font-agrandir mt-6 text-[clamp(1.85rem,3.2vw,2.55rem)] leading-none font-bold tracking-[-0.04em] text-white">
                  {item.amount}
                </p>
                <p className="mt-2.5 text-sm font-semibold text-[#9ecff5]">
                  {item.detail}
                </p>

                <div className="mt-5 inline-flex max-w-full items-start gap-2 rounded-full border border-[#40B5FF]/35 bg-[#40B5FF]/10 px-3 py-1.5 text-left text-[11px] font-medium text-[#c5e7ff] sm:text-xs">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#40B5FF]" />
                  <span>Finkuby&apos;s {item.badge}</span>
                </div>

                <p className="mt-auto pt-6 text-[10px] leading-relaxed text-[#8aa0c0] sm:text-[11px]">
                  Important note: This case is not from Telangana or Andhra
                  locations.
                </p>
              </div>
            </article>
          ))}

          <div className="relative mx-auto aspect-square w-full max-w-[28rem] translate-x-10 translate-y-4 lg:mx-0 lg:h-[24rem] lg:max-w-none lg:translate-x-28 lg:translate-y-8 xl:h-[26rem] xl:translate-x-32">
            <div className="absolute inset-0 origin-bottom-right scale-[1.22] lg:scale-[1.28] xl:scale-[1.34]">
              <Image
                src="/ach.png"
                alt="Finkuby achievements"
                fill
                sizes="(max-width: 1024px) 90vw, 640px"
                className="object-contain object-bottom"
                priority={false}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
