import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { HeroHeader, SiteHeader } from "@/components/site-header";

/** Layout for inner pages: sticky solid header, content, footer. */
export function PageShell({
  children,
  fadeHeader = false,
  /** Light nav over sky heroes; dark/light logo swap over navy heroes. */
  headerOnDark = false,
}: {
  children: ReactNode;
  /** Transparent over the page hero, then white bar after scroll (like home). */
  fadeHeader?: boolean;
  headerOnDark?: boolean;
}) {
  return (
    <>
      {fadeHeader ? (
        <HeroHeader
          onDark={headerOnDark}
          logoSrc="/finkubylogo-4.png"
        />
      ) : (
        <header className="fixed inset-x-0 top-0 z-[70] border-b border-[#e3eaf4] bg-white/95 backdrop-blur-md">
          <SiteHeader variant="solid" logoSrc="/finkubylogo-4.png" />
        </header>
      )}
      {/* Spacer only for solid header — fade header sits over the hero. */}
      {fadeHeader ? null : (
        <div aria-hidden className="h-[48px] sm:h-[72px]" />
      )}
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </>
  );
}

/** Inner-page hero. `sky` matches the landing hero gradient; `navy` is the classic band. */
export function InnerHero({
  children,
  dots = true,
  id,
  variant = "navy",
}: {
  children: ReactNode;
  dots?: boolean;
  /** Set to `top` when using PageShell fadeHeader (HeroHeader observes #top). */
  id?: string;
  variant?: "navy" | "sky";
}) {
  const sky = variant === "sky";

  return (
    <section
      id={id}
      className={`relative ${
        sky
          ? "overflow-x-clip bg-[linear-gradient(180deg,#29A9F2_0%,#35B5F5_18%,#83D0F6_48%,#D6EEFC_78%,#FFFFFF_100%)] text-[#1A2B56]"
          : "overflow-hidden bg-[#1A2B56] text-white"
      }`}
    >
      {sky ? null : (
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[40%] -left-[20%] h-[1100px] w-[1100px] rounded-full bg-[#1A2B56]"
        />
      )}
      {dots && !sky ? (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.16] [background-image:radial-gradient(circle,rgba(255,255,255,0.7)_1px,transparent_1.2px)] [background-size:15px_15px]"
        />
      ) : null}
      <div
        className={`relative mx-auto grid max-w-[1280px] items-center gap-8 px-5 sm:gap-10 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-12 ${
          id === "top"
            ? // Mobile: height follows content so the art isn’t clipped mid-frame.
              // Desktop: fill the viewport like the home hero.
              "min-h-0 pt-[4.75rem] pb-10 sm:pt-28 sm:pb-16 lg:min-h-[100svh] lg:pb-24"
            : "py-20 sm:py-24"
        }`}
      >
        {children}
      </div>
    </section>
  );
}
