"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { EligibilityLink } from "@/components/eligibility-link";
import { EligibilityQuickForm } from "@/components/eligibility/eligibility-quick-form";
import { HeroHeadline } from "@/components/hero-headline";
import { FinkubyRipple } from "@/components/home/finkuby-ripple";
import { HeroTrustMarquee } from "@/components/home/hero-trust-marquee";
import publicIcon from "../../public/iconper.png";

const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

const applyCtaClass =
  "group items-center gap-4 rounded-full bg-[#1A2B56] py-2 pr-2 pl-7 text-base font-semibold whitespace-nowrap text-white shadow-[0_14px_28px_rgba(26,43,86,0.28)] transition-colors hover:bg-[#1A2B56] max-md:gap-2 max-md:py-1 max-md:pr-1 max-md:pl-3.5 max-md:text-[13px] max-md:shadow-[0_8px_16px_rgba(26,43,86,0.22)]";

function ApplyArrow() {
  return (
    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#1A2B56] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 max-md:h-8 max-md:w-8">
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
        className="h-5 w-5 max-md:h-3.5 max-md:w-3.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M7 17 17 7" />
        <path d="M9 7h8v8" />
      </svg>
    </span>
  );
}

export function HomeHero() {
  const [formOpen, setFormOpen] = useState(false);

  return (
    <section
      id="top"
      aria-label="Loans made simple"
      className="relative h-[118svh] min-h-[700px] overflow-x-clip overflow-y-visible bg-[linear-gradient(180deg,#29A9F2_0%,#35B5F5_18%,#83D0F6_48%,#D6EEFC_78%,#FFFFFF_100%)] text-[#1A2B56] md:h-svh md:min-h-[600px]"
    >
      {/* Shared slot: form replaces the logo/orbits. Open state is inset-anchored
          (no translate math) so the card stays inside the hero and never spills. */}
      <div
        className={`absolute ${
          formOpen
            ? // Popup layout is desktop-only; mobile always keeps the orbit slot.
              "z-[5] top-[30%] left-[66%] right-auto w-[clamp(7rem,30vw,9rem)] -translate-x-[14.6%] -translate-y-1/2 md:top-[max(5.75rem,calc(50%-min(22rem,42svh)))] md:right-[max(1rem,16%)] md:left-auto md:z-30 md:w-[min(30rem,36vw)] md:translate-x-0 md:translate-y-0"
            : // Bind to svh + tighter max so fullscreen deploys match localhost.
              "z-[5] top-[30%] left-[66%] right-auto w-[clamp(7rem,30vw,9rem)] -translate-x-[14.6%] -translate-y-1/2 md:top-[54%] md:left-[70%] md:z-30 md:w-[min(12.5rem,12vw,28svh)]"
        }`}
      >
        <div
          className={`transition-all duration-500 ${
            formOpen
              ? "pointer-events-none absolute inset-0 translate-y-4 scale-[0.96] opacity-0"
              : "relative translate-y-0 scale-100 opacity-100"
          }`}
          style={{ transitionTimingFunction: ease }}
          aria-hidden={formOpen}
        >
          <div className="pointer-events-none absolute top-1/2 left-1/2 h-[175%] w-[175%] -translate-x-1/2 -translate-y-1/2 md:h-[185%] md:w-[185%]">
            {/* Outer path stays put so the top stays slightly darker against the sky. */}
            <svg
              aria-hidden
              viewBox="0 0 240 240"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient
                  id="outer-orbit-ring"
                  x1="120"
                  y1="0"
                  x2="120"
                  y2="240"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#1670C4" />
                  <stop offset="28%" stopColor="#2A92E4" />
                  <stop offset="100%" stopColor="#40B5FF" />
                </linearGradient>
              </defs>
              <circle
                cx="120"
                cy="120"
                r="104"
                fill="none"
                stroke="url(#outer-orbit-ring)"
                strokeWidth="0.7"
              />
            </svg>
            {/* Outer travelers — offset-path keeps icons screen-upright (offset-rotate: 0). */}
            <div className="pointer-events-none absolute inset-0">
              <span
                aria-hidden
                className="orbit-travel orbit-travel-outer orbit-travel-outer--dot absolute aspect-square w-[2.5%] rounded-full bg-[#1E7FD4]"
              />
              <Link
                href="/loans/personal"
                aria-label="Personal Loan"
                tabIndex={formOpen ? -1 : undefined}
                className="orbit-bubble orbit-travel orbit-travel-outer orbit-travel-outer--a group pointer-events-auto absolute aspect-square w-[12.5%]"
              >
                <span className="orbit-bubble-breathe orbit-bubble-breathe--a">
                  <span className="orbit-bubble-scale flex h-full w-full items-center justify-center rounded-full bg-[#40B5FF] transition-transform duration-300 group-hover:scale-110">
                    <Image
                      src={publicIcon}
                      alt=""
                      width={publicIcon.width}
                      height={publicIcon.height}
                      unoptimized
                      draggable={false}
                      className="h-auto w-[82%]"
                    />
                  </span>
                </span>
              </Link>
              <Link
                href="/#product-used-car-loan"
                aria-label="Used Car Loan"
                tabIndex={formOpen ? -1 : undefined}
                className="orbit-bubble orbit-travel orbit-travel-outer orbit-travel-outer--b group pointer-events-auto absolute aspect-square w-[10%]"
              >
                <span className="orbit-bubble-breathe orbit-bubble-breathe--b">
                  <span className="orbit-bubble-scale flex h-full w-full items-center justify-center rounded-full bg-[#40B5FF] transition-transform duration-300 group-hover:scale-110">
                    <Image
                      src="/orbit-car.png"
                      alt=""
                      width={1437}
                      height={1437}
                      unoptimized
                      draggable={false}
                      className="h-auto w-[74%]"
                    />
                  </span>
                </span>
              </Link>
            </div>
            {/* Inner path stays put — same top-darker contrast as the outer ring. */}
            <svg
              aria-hidden
              viewBox="0 0 240 240"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient
                  id="inner-orbit-ring"
                  x1="120"
                  y1="0"
                  x2="120"
                  y2="240"
                  gradientUnits="userSpaceOnUse"
                >
                  <stop offset="0%" stopColor="#1670C4" />
                  <stop offset="28%" stopColor="#2A92E4" />
                  <stop offset="100%" stopColor="#40B5FF" />
                </linearGradient>
              </defs>
              <circle
                cx="120"
                cy="120"
                r="68"
                fill="none"
                stroke="url(#inner-orbit-ring)"
                strokeWidth="0.55"
              />
            </svg>
            <div className="pointer-events-none absolute inset-0">
              <Link
                href="/loans/home"
                aria-label="Home Loan"
                tabIndex={formOpen ? -1 : undefined}
                className="orbit-bubble orbit-travel orbit-travel-inner group pointer-events-auto absolute aspect-square w-[7.92%]"
              >
                <span className="orbit-bubble-breathe orbit-bubble-breathe--c">
                  <span className="orbit-bubble-scale flex h-full w-full items-center justify-center rounded-full bg-[#40B5FF] transition-transform duration-300 group-hover:scale-110">
                    <Image
                      src="/orbit-home.png"
                      alt=""
                      width={1350}
                      height={1350}
                      unoptimized
                      draggable={false}
                      className="h-auto w-[59%]"
                    />
                  </span>
                </span>
              </Link>
            </div>
          </div>
          <FinkubyRipple
            logoSrc="/logo10.png"
            logoAlt="Finkuby"
            size="100%"
          />
        </div>

        {/* Desktop only — mobile goes to /eligibility instead of this popup. */}
        <div
          className={`hidden transition-all duration-500 md:block ${
            formOpen
              ? "relative translate-y-0 overflow-visible opacity-100"
              : "pointer-events-none absolute inset-x-0 top-0 -translate-y-8 opacity-0"
          }`}
          style={{ transitionTimingFunction: ease }}
          aria-hidden={!formOpen}
        >
          <EligibilityQuickForm
            onClose={() => setFormOpen(false)}
            title="Apply Instantly"
          />
        </div>
      </div>

      <div
        className={`absolute inset-x-[5%] top-[22%] z-20 max-md:pointer-events-none lg:inset-x-[7%] lg:top-[24%] ${
          formOpen ? "max-md:opacity-40" : ""
        }`}
        style={{
          transition: `opacity 500ms ${ease}`,
        }}
      >
        <h1 className="max-w-[min(40rem,46vw)] text-[clamp(2.65rem,5.1vw,4.85rem)] leading-[0.94] font-black tracking-[-0.035em]">
          <HeroHeadline />
        </h1>
        <div className="relative mt-52 flex w-fit flex-col items-center max-md:w-full max-md:items-start lg:mt-72">
          <p className="absolute bottom-full left-0 mb-4 w-[min(88vw,22.5rem)] text-[11.5px] leading-snug font-medium text-[#1A2B56] md:mb-12 md:w-[min(27rem,39vw)] md:text-[13px] lg:mb-14 lg:w-[min(27rem,42vw)] lg:text-[15px] lg:leading-relaxed">
            <span className="block font-bold">
              Endless financial needs. One smart solution.
            </span>
            <span className="text-[#1A2B56]/80">
              Compare 50+ lenders, find the right loan, and experience a
              seamless digital journey from application to disbursal with
              Finkuby.
            </span>
          </p>
          <div className="flex translate-y-1 flex-col items-center max-md:pointer-events-auto max-md:items-start sm:-translate-y-6 lg:-translate-y-8">
            <EligibilityLink
              className={`${applyCtaClass} inline-flex max-md:pointer-events-auto md:hidden`}
            >
              Apply instantly
              <ApplyArrow />
            </EligibilityLink>
            <button
              type="button"
              onClick={() => setFormOpen(true)}
              className={`${applyCtaClass} hidden md:inline-flex`}
            >
              Apply instantly
              <ApplyArrow />
            </button>
            <a
              href="#how-it-works"
              className="mt-3 text-[15px] font-medium text-[#1A2B56]/75 underline decoration-dotted decoration-2 underline-offset-[6px] transition-colors hover:text-[#1A2B56] max-md:self-center"
            >
              How it works?
            </a>
          </div>
          <div className="max-md:pointer-events-auto max-md:mt-6 max-md:flex max-md:w-full max-md:justify-center">
            <HeroTrustMarquee />
          </div>
        </div>
      </div>
    </section>
  );
}
