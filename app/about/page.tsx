import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { TeamBounce } from "@/components/about/team-bounce";
import { PageShell } from "@/components/page-shell";
import {
  ArrowUpRight,
  Eyebrow,
  Icon,
  LinkedInIcon,
  SectionHeading,
  highlight,
  primaryButtonIcon,
} from "@/components/ui";
import { aboutValues, leaders, mission, vision } from "@/lib/site";
import ScrollReveal from "@/components/ui/reactbits/ScrollReveal";

export const metadata: Metadata = {
  title: "About Us | Finkuby - Pioneering Digital Credit in India",
  description:
    "Learn about Finkuby's mission, vision, and co-founders Ravindra Kumar Rangala and Raji KLR. We build modern digital architectures that solve real-world lending challenges in India.",
  keywords: [
    "finkuby founders",
    "ravindra kumar rangala",
    "raji klr",
    "about finkuby",
    "digital credit platforms india",
    "fintech mission statement",
    "paperless finance leadership",
  ],
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

/** Swirling dotted wreath around the About hero mark (blue). */
function LogoDotSpiral() {
  const arms = 14;
  const dotsPerArm = 9;
  const dots: { cx: number; cy: number; r: number; key: string }[] = [];
  for (let a = 0; a < arms; a++) {
    const base = (a / arms) * Math.PI * 2;
    for (let d = 0; d < dotsPerArm; d++) {
      const t = d / (dotsPerArm - 1);
      // Keep a clear hole for the logo; trail outward in a soft spiral.
      const radius = 30 + t * 18;
      const angle = base + t * 1.15;
      dots.push({
        cx: 50 + radius * Math.cos(angle),
        cy: 50 + radius * Math.sin(angle),
        r: 1.55 - t * 0.85,
        key: `${a}-${d}`,
      });
    }
  }

  return (
    <svg
      aria-hidden
      viewBox="0 0 100 100"
      className="pointer-events-none absolute inset-0 h-full w-full animate-[hero-orbit-spin_48s_linear_infinite_reverse] text-[#40B5FF]"
    >
      {dots.map((dot) => (
        <circle
          key={dot.key}
          cx={dot.cx}
          cy={dot.cy}
          r={Math.max(0.35, dot.r)}
          fill="currentColor"
        />
      ))}
    </svg>
  );
}

export default function AboutPage() {
  return (
    <PageShell>
      <section
        aria-label="About Us"
        className="relative overflow-x-clip bg-[linear-gradient(to_bottom,#dff3fc_0%,#e8f7fd_55%,#f5fbfe_80%,#ffffff_100%)] text-[#1A2B56]"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            background:
              "linear-gradient(180deg, rgba(64,181,255,0.55) 0%, rgba(64,181,255,0.28) 22%, rgba(126,200,255,0.16) 48%, rgba(255,255,255,0) 78%)",
          }}
        />
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-24">
          <div>
            <Eyebrow>About Finkuby</Eyebrow>
            <h1 className="mt-5 text-[clamp(2.65rem,5.1vw,4.5rem)] leading-[0.94] font-black tracking-[-0.035em] text-[#1A2B56]">
              About Us
            </h1>
            <p className="mt-5 max-w-xl text-lg font-semibold tracking-tight text-[#40B5FF] sm:text-xl">
              Empowering your financial future.
            </p>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#1A2B56]/80 sm:text-lg">
              At Finkuby, we bridge the gap between people and the capital they
              need to grow — matching you with India&apos;s trusted banks through
              simple, transparent, paperless lending.
            </p>
            <Link
              href="/#calculator"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-[#1A2B56] py-2 pr-2 pl-7 text-base font-semibold text-white shadow-[0_14px_28px_rgba(26,43,86,0.28)] transition-colors hover:bg-[#40B5FF]"
            >
              Get Started
              <span className={primaryButtonIcon}>
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </Link>
          </div>

          <div className="relative mx-auto hidden w-[min(100%,20rem)] sm:w-[min(100%,24rem)] lg:block lg:w-full lg:max-w-[26rem]">
            <div className="relative aspect-square">
              <LogoDotSpiral />
              <div className="absolute top-1/2 left-1/2 z-[1] aspect-square w-[52%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-[#1A2B56]">
                <Image
                  src="/logo10.png"
                  alt="Finkuby"
                  width={2000}
                  height={2000}
                  preload
                  draggable={false}
                  className="absolute top-1/2 left-1/2 h-[180%] w-[180%] max-w-none -translate-x-1/2 -translate-y-1/2"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="who-we-are" className="relative scroll-mt-24 overflow-hidden bg-white py-24">
        <div
          aria-hidden
          className="stage-dots pointer-events-none absolute inset-0 opacity-50 [mask-image:linear-gradient(to_bottom,#000,transparent_80%)]"
        />
        <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.02] font-black tracking-[-0.03em] text-[#1A2B56]">
              Who <span className={highlight}>We Are</span>
            </h2>
            <ScrollReveal
              containerClassName="mt-6"
              textClassName="text-lg leading-relaxed text-[#3d4f69]"
              baseOpacity={0.15}
              blurStrength={3}
            >
              We are a bold fintech pioneer, crafting digital powerhouses that
              conquer real-world money challenges — from borrower onboarding and
              identity verification to intelligent credit decision engines that
              serve the segments traditional finance has left behind.
            </ScrollReveal>
          </div>

          <div className="mt-14 grid gap-5 md:grid-cols-3">
            {aboutValues.map((value) => (
              <article
                key={value.title}
                className="rounded-3xl bg-white p-7 ring-1 ring-[#e3eaf4] shadow-[0_20px_50px_rgba(26,43,86,0.06)]"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1A2B56] text-white">
                  <Icon name={value.icon} className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-black tracking-tight text-[#1A2B56]">
                  {value.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#5b6b82]">
                  {value.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8fd] py-24">
        <div className="mx-auto grid max-w-[1280px] gap-5 px-5 sm:px-8 md:grid-cols-2 lg:px-12">
          {[
            {
              title: "Our Mission",
              body: mission,
              icon: "target" as const,
              dark: true,
            },
            {
              title: "Our Vision",
              body: vision,
              icon: "eye" as const,
              dark: false,
            },
          ].map((item) => (
            <article
              key={item.title}
              className={`relative overflow-hidden rounded-3xl p-8 sm:p-10 ${
                item.dark
                  ? "bg-[#1A2B56] text-white"
                  : "bg-white text-[#1A2B56] ring-1 ring-[#e3eaf4]"
              }`}
            >
              <span
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.dark ? "bg-white/15 text-white" : "bg-[#1A2B56] text-white"}`}
              >
                <Icon name={item.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-6 text-2xl font-black tracking-tight">
                {item.title}
              </h3>
              <p
                className={`mt-3 text-base leading-relaxed ${item.dark ? "text-[#d5e3f5]" : "text-[#3d4f69]"}`}
              >
                {item.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="leadership" className="scroll-mt-24 bg-white py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            title="Meet Our"
            accent="Leadership Team"
            body="The visionaries driving Finkuby's growth, technology integration, and customer advocacy."
          />
          <div className="mx-auto mt-14 grid max-w-5xl gap-6 md:grid-cols-2">
            {leaders.map((leader) => (
              <article
                key={leader.name}
                className="overflow-hidden rounded-3xl bg-white ring-1 ring-[#e3eaf4] shadow-[0_20px_50px_rgba(26,43,86,0.06)]"
              >
                <div className="relative aspect-[4/3] bg-[#e8eef7]">
                  <Image
                    src={leader.photo}
                    alt={`Portrait of ${leader.name}`}
                    fill
                    sizes="(min-width: 768px) 40vw, 90vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-xl font-black tracking-tight text-[#1A2B56]">
                        {leader.name}
                      </h3>
                      <p className="mt-1 text-sm font-semibold text-[#1A2B56]">
                        {leader.title}
                      </p>
                    </div>
                    <a
                      href={leader.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${leader.name} on LinkedIn`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eef5fd] text-[#1A2B56] transition-colors hover:bg-[#1A2B56] hover:text-white"
                    >
                      <LinkedInIcon />
                    </a>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#5b6b82]">
                    {leader.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#f4f8fd] py-24">
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
          <SectionHeading
            title="Employee"
            accent="Corner"
            body="Celebrating our team milestones, festive office decorations, and the strong cultural bond that drives our innovation."
          />
          <div className="mt-12">
            <TeamBounce />
          </div>
        </div>
      </section>
    </PageShell>
  );
}
