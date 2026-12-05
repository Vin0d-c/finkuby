"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import GooeyNav from "@/components/ui/reactbits/GooeyNav";
import { ApplyButton } from "@/components/apply-button";
import { EligibilityLink } from "@/components/eligibility-link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { selectCalculatorProduct } from "@/lib/calculator-selection";
import { smoothScrollTo } from "@/lib/smooth-scroll";
import {
  ELIGIBILITY_URL,
  LOGIN_URL,
  calculatorMenu,
  productMenu,
  productPageHref,
  products,
} from "@/lib/site";
import { Icon, type IconName } from "@/components/ui";

type Variant = "hero" | "hero-dark" | "solid";

// The gooey blob (GooeyNav) provides the hover/selected background; text flips to navy on it.
const linkTone: Record<Variant, string> = {
  hero: "text-[#1A2B56] data-[goo-on]:text-[#1A2B56]",
  "hero-dark": "text-white data-[goo-on]:text-[#1A2B56]",
  solid: "text-[#1A2B56]",
};

const blob: Record<Variant, { color: string; particles: string[] }> = {
  hero: { color: "#eaf6ff", particles: ["#40B5FF", "#eaf6ff", "#1A2B56"] },
  "hero-dark": { color: "#eaf6ff", particles: ["#40B5FF", "#eaf6ff", "#9ed6ff"] },
  solid: { color: "#c6e6ff", particles: ["#40B5FF", "#ffffff", "#1A2B56"] },
};

type NavKey = "products" | "calculator" | "partners";

function navLink(variant: Variant) {
  return `relative items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#40B5FF] ${linkTone[variant]}`;
}

function Dropdown({
  label,
  variant,
  dataNav,
  columns = 1,
  current,
  children,
}: {
  label: string;
  variant: Variant;
  dataNav?: string;
  columns?: number;
  current?: boolean;
  children: (close: () => void) => React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const focusFirst = useRef(false);
  const close = () => setOpen(false);

  const items = () =>
    Array.from(
      rootRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? [],
    );

  // Opened from the keyboard: move focus into the menu once it has rendered.
  useEffect(() => {
    if (open && focusFirst.current) items()[0]?.focus();
    focusFirst.current = false;
  }, [open]);

  function onKeyDown(event: React.KeyboardEvent) {
    const { key } = event;
    if (key === "Escape") {
      if (open) {
        event.stopPropagation();
        setOpen(false);
        triggerRef.current?.focus();
      }
      return;
    }
    const step =
      key === "ArrowDown" || key === "ArrowRight"
        ? 1
        : key === "ArrowUp" || key === "ArrowLeft"
          ? -1
          : key === "Home"
            ? "start"
            : key === "End"
              ? "end"
              : 0;
    if (!step) return;
    if (!open) {
      if (key !== "ArrowDown") return;
      event.preventDefault();
      focusFirst.current = true;
      setOpen(true);
      return;
    }
    event.preventDefault();
    const list = items();
    const at = list.indexOf(document.activeElement as HTMLElement);
    // Products is a two-column grid: Up/Down move by a row, Left/Right by one item.
    const by = columns > 1 && (key === "ArrowDown" || key === "ArrowUp") ? columns : 1;
    const next =
      step === "start" ? 0 : step === "end" ? list.length - 1 : at + step * by;
    if (next < 0) triggerRef.current?.focus();
    else list[Math.min(next, list.length - 1)]?.focus();
  }

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      className="relative"
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (!rootRef.current?.contains(event.relatedTarget as Node | null)) setOpen(false);
      }}
      onMouseEnter={() => {
        if (window.matchMedia("(hover: hover)").matches) setOpen(true);
      }}
      onMouseLeave={() => {
        if (window.matchMedia("(hover: hover)").matches) setOpen(false);
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        data-nav={dataNav}
        data-goo=""
        aria-current={current ? "location" : undefined}
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((value) => !value)}
        className={`inline-flex ${navLink(variant)}`}
      >
        {label}
        <Icon
          name="chevron"
          className={`h-3.5 w-3.5 transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open ? (
        <div className="absolute top-full left-0 z-30 pt-2">
          <div
            role="menu"
            aria-label={label}
            className={`nav-panel rounded-2xl bg-white p-2 text-[#1A2B56] shadow-[0_24px_60px_rgba(6,22,51,0.22)] ring-1 ring-[#e3eaf4] ${columns > 1 ? "grid w-[32rem] grid-cols-2 gap-1" : "min-w-64"}`}
          >
            {children(close)}
          </div>
        </div>
      ) : null}
    </div>
  );
}

const menuItem =
  "block w-full rounded-xl px-3.5 py-2.5 text-left text-sm font-medium text-[#24364f] transition-colors hover:bg-[#eef5fd] hover:text-[#01357c]";

const drawerItem =
  "block w-full rounded-xl px-1 py-2 text-left text-sm font-medium text-[#24364f] transition-colors hover:text-[#1A2B56]";

const drawerLabel =
  "px-1 pb-1 text-[11px] font-semibold tracking-[0.14em] text-[#8b95a6] uppercase";

const itemFocus =
  "outline-none focus-visible:bg-[#eef5fd] focus-visible:text-[#01357c] focus-visible:ring-2 focus-visible:ring-[#40B5FF]";

const blurb: Record<string, string> = {
  "personal-loan": "Quick funds, no end-use limit",
  "home-loan": "Buy or build your home",
  "business-loan": "Working capital to grow",
  "loan-against-property": "Unlock your property's value",
  more: "Check your eligibility",
};

const productIcon: Record<string, IconName> = {
  ...Object.fromEntries(products.map((p) => [p.slug, p.icon])),
  more: "spark",
};

function ProductsMenu({
  close,
  desktop = false,
  drawer = false,
}: {
  close: () => void;
  desktop?: boolean;
  drawer?: boolean;
}) {
  return productMenu.map((item, i) => {
    const href = productPageHref(item.slug);
    const classDesktop = `nav-item group flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#eef5fd] ${itemFocus}`;
    const classMobile = drawer ? drawerItem : menuItem;
    const bodyDesktop = (
      <>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#eaf6ff] text-[#1A2B56] transition-colors group-hover:bg-[#40B5FF] group-hover:text-white group-focus-visible:bg-[#40B5FF] group-focus-visible:text-white">
          <Icon name={productIcon[item.slug] ?? "spark"} className="h-5 w-5" />
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-[#1A2B56]">
            {item.label}
          </span>
          <span className="block text-xs text-[#5b6b82]">{blurb[item.slug]}</span>
        </span>
      </>
    );

    if (href) {
      return desktop ? (
        <Link
          key={item.slug}
          href={href}
          role="menuitem"
          tabIndex={-1}
          onClick={close}
          style={{ "--i": i } as React.CSSProperties}
          className={classDesktop}
        >
          {bodyDesktop}
        </Link>
      ) : (
        <Link
          key={item.slug}
          href={href}
          onClick={close}
          className={classMobile}
        >
          {item.label}
        </Link>
      );
    }

    return desktop ? (
      <EligibilityLink
        key={item.slug}
        role="menuitem"
        tabIndex={-1}
        onClick={close}
        style={{ "--i": i } as React.CSSProperties}
        className={classDesktop}
      >
        {bodyDesktop}
      </EligibilityLink>
    ) : (
      <EligibilityLink key={item.slug} onClick={close} className={classMobile}>
        {item.label}
      </EligibilityLink>
    );
  });
}

const calcCard: Record<string, { title: string; icon: IconName }> = {
  personal: { title: "Personal Loan", icon: "user" },
  business: { title: "Business Loan", icon: "briefcase" },
  home: { title: "Home Loan", icon: "home" },
  lap: { title: "Loan on Property", icon: "building" },
  more: { title: "More", icon: "spark" },
};

function CalculatorMenu({
  close,
  desktop = false,
  drawer = false,
}: {
  close: () => void;
  desktop?: boolean;
  drawer?: boolean;
}) {
  return calculatorMenu.map((item, i) => {
    const key = item.key ?? "more";
    const onClick = () => {
      if (item.key) selectCalculatorProduct(item.key);
      close();
    };
    if (!desktop)
      return (
        <Link
          key={key}
          href="/#calculator"
          onClick={onClick}
          className={drawer ? drawerItem : menuItem}
        >
          {item.label}
        </Link>
      );
    const card = calcCard[key];
    return (
      <Link
        key={key}
        href="/#calculator"
        role="menuitem"
        tabIndex={-1}
        aria-label={item.label}
        onClick={onClick}
        style={{ "--i": i } as React.CSSProperties}
        className={`nav-item group flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#eef5fd] ${itemFocus}`}
      >
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#eaf6ff] text-[#1A2B56] transition-colors group-hover:bg-[#40B5FF] group-hover:text-white group-focus-visible:bg-[#40B5FF] group-focus-visible:text-white">
          <Icon name={card.icon} className="h-5 w-5" />
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-[#1A2B56]">{card.title}</span>
          <span className="block text-xs text-[#5b6b82]">EMI calculator</span>
        </span>
      </Link>
    );
  });
}

// finkubylogo-4 is the navy header wordmark (same box size as logo-2).
const LOGO_BOX = "block h-11 w-[5.5rem] shrink-0 sm:h-16 sm:w-32";
const LOGO_LIGHT = "/finkubylogo-4.png";

function MobileMenu({
  closing,
  onClose,
  onExited,
  logoSrc = LOGO_LIGHT,
}: {
  closing: boolean;
  onClose: () => void;
  onExited: () => void;
  logoSrc?: string;
}) {
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const menu = (
    <div className="fixed inset-0 z-[80] 2xl:hidden">
      <button
        type="button"
        aria-label="Close menu"
        className={`mobile-menu-backdrop absolute inset-0 bg-[#1A2B56]/35 ${closing ? "is-closing" : ""}`}
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`mobile-menu-drawer absolute inset-y-0 left-0 flex w-[min(15.5rem,78vw)] flex-col rounded-r-3xl bg-white text-[#1A2B56] shadow-[12px_0_40px_rgba(6,22,51,0.2)] ring-1 ring-[#e3eaf4] ${closing ? "is-closing" : ""}`}
        onAnimationEnd={(event) => {
          if (
            closing &&
            event.target === event.currentTarget &&
            event.animationName === "mobile-menu-drawer-out"
          ) {
            onExited();
          }
        }}
      >
        <div className="relative z-10 flex h-[48px] shrink-0 items-center gap-1.5 px-2 sm:h-[88px] sm:gap-2 sm:px-3">
          <button
            type="button"
            aria-label="Back"
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              onClose();
            }}
            className="flex shrink-0 items-center justify-center p-1 text-[#1A2B56]"
          >
            <Icon name="arrowLeft" className="h-6 w-6" />
          </button>
          <Link
            href="/"
            aria-label="Finkuby Technologies home"
            onClick={onClose}
            className={`${LOGO_BOX} relative overflow-hidden`}
          >
            <Image
              src={LOGO_LIGHT}
              alt="Finkuby Technologies"
              fill
              sizes="128px"
              draggable={false}
              className="object-contain object-left"
            />
          </Link>
        </div>
        <nav
          aria-label="Mobile"
          className="flex flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-4 pt-3 pb-5"
        >
          <section className="grid gap-0.5" aria-label="Company">
            <Link href="/about" onClick={onClose} className={drawerItem}>
              About Us
            </Link>
            <Link href="/partners" onClick={onClose} className={drawerItem}>
              Become a Partner
            </Link>
          </section>

          <section aria-labelledby="drawer-products-label" className="grid gap-0.5">
            <p id="drawer-products-label" className={drawerLabel}>
              Products
            </p>
            <ProductsMenu close={onClose} drawer />
          </section>

          <section aria-labelledby="drawer-calculator-label" className="grid gap-0.5">
            <p id="drawer-calculator-label" className={drawerLabel}>
              EMI Calculator
            </p>
            <CalculatorMenu close={onClose} drawer />
          </section>
        </nav>
      </div>
    </div>
  );

  // Always portal: MobileMenu only mounts after a client click, so document.body exists.
  return createPortal(menu, document.body);
}

function HeaderLogo({
  preload,
  logoSrc,
  interactive = true,
}: {
  preload: boolean;
  logoSrc: string;
  interactive?: boolean;
}) {
  const pathname = usePathname();

  return (
    <Link
      href="/"
      aria-label="Finkuby Technologies home"
      tabIndex={interactive ? undefined : -1}
      aria-hidden={interactive ? undefined : true}
      className={`${LOGO_BOX} relative z-10 overflow-hidden self-center ${
        interactive ? "pointer-events-auto" : "pointer-events-none"
      }`}
      onClick={(event) => {
        if (!interactive) {
          event.preventDefault();
          return;
        }
        if (pathname !== "/") return;
        event.preventDefault();
        history.replaceState(history.state, "", "/");
        smoothScrollTo(document.documentElement);
      }}
    >
      <Image
        src={logoSrc || LOGO_LIGHT}
        alt="Finkuby Technologies"
        fill
        sizes="128px"
        preload={preload}
        draggable={false}
        className="object-contain object-left"
      />
    </Link>
  );
}

/**
 * Home / loan hero header shell: fixed on all viewports. Transparent at the top,
 * white bar as soon as the user scrolls (mobile + desktop).
 *
 * `onDark`: use light nav text + logo while transparent (navy loan heroes).
 */
export function HeroHeader({
  logoSrc = LOGO_LIGHT,
  onDark = false,
  darkLogoSrc = "/finkubylogo-3.png",
}: {
  logoSrc?: string;
  onDark?: boolean;
  darkLogoSrc?: string;
}) {
  const [scrolled, setScrolled] = useState(false);
  const tipRef = useRef<HTMLDivElement>(null);

  // Transparent only while the top sentinel is in view; white as soon as it leaves.
  // IntersectionObserver + scroll fallback (iOS / DevTools can miss one or the other).
  useEffect(() => {
    const tip = tipRef.current;
    const readY = () =>
      Math.max(
        window.scrollY || 0,
        document.documentElement.scrollTop || 0,
        document.body.scrollTop || 0,
      );
    const syncScroll = () => setScrolled(readY() > 4);

    let io: IntersectionObserver | undefined;
    if (tip) {
      io = new IntersectionObserver(
        ([entry]) => setScrolled(!entry.isIntersecting),
        { root: null, threshold: 0 },
      );
      io.observe(tip);
    }

    syncScroll();
    window.addEventListener("scroll", syncScroll, { passive: true });
    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", syncScroll);
    };
  }, []);

  const overDark = onDark && !scrolled;

  return (
    <>
      {/* 1px scroll probe — -mb-px collapses its layout so body white doesn’t show as a top hairline. */}
      <div
        ref={tipRef}
        aria-hidden
        className="pointer-events-none h-px w-full shrink-0 -mb-px"
      />
      <header
        className={`fixed inset-x-0 top-0 z-[70] border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled
            ? "border-[#e3eaf4] bg-white shadow-[0_10px_28px_rgba(26,43,86,0.08)]"
            : "border-transparent bg-transparent shadow-none"
        }`}
        data-past-hero={scrolled ? "" : undefined}
      >
        <SiteHeader
          variant={scrolled ? "solid" : overDark ? "hero-dark" : "hero"}
          logoSrc={overDark ? darkLogoSrc : logoSrc}
        />
      </header>
    </>
  );
}

/**
 * Site header.
 * - `hero`: transparent over the home hero. Render it only once per page.
 * - `solid`: white bar for inner pages.
 */
export function SiteHeader({
  variant,
  logoSrc = LOGO_LIGHT,
}: {
  variant: Variant;
  /** Header wordmark (navy). Over the footer it swaps to the white wordmark. */
  logoSrc?: string;
}) {
  const [menu, setMenu] = useState<"closed" | "open" | "closing">("closed");
  const menuOpen = menu === "open";
  const menuVisible = menu !== "closed";
  const closeMenu = () => {
    setMenu((now) => (now === "open" ? "closing" : now));
  };
  const toggleMenu = () => {
    setMenu((now) => (now === "open" ? "closing" : "open"));
  };
  const hero = variant === "hero" || variant === "hero-dark";
  const heroDark = variant === "hero-dark";
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const [section, setSection] = useState<NavKey | null>(null);

  // On the home page the current link follows the section in the middle of the screen.
  useEffect(() => {
    if (pathname !== "/") return;
    const map: Record<string, NavKey> = {
      products: "products",
      calculator: "calculator",
    };
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          const key = map[entry.target.id];
          if (entry.isIntersecting) setSection(key);
          else setSection((now) => (now === key ? null : now));
        }),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    Object.keys(map).forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [pathname]);

  const active: NavKey | null =
    pathname === "/partners" ? "partners" : pathname === "/" ? section : null;
  const page = pathname === "/partners" ? "page" : "location";
  const cur = (key: NavKey) => (active === key ? page : undefined);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMenu();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // If the close animation never fires (reduced motion / browser quirks), unlock the menu.
  useEffect(() => {
    if (menu !== "closing") return;
    const timer = window.setTimeout(() => setMenu("closed"), 400);
    return () => window.clearTimeout(timer);
  }, [menu]);

  const menuButtonClass = `flex shrink-0 items-center justify-center p-1 ${
    heroDark ? "text-white" : "text-[#1A2B56]"
  }`;

  return (
    <div
      ref={rootRef}
      className="relative mx-auto flex h-[48px] w-full items-center gap-1.5 pr-2 pl-2 sm:h-[88px] sm:gap-2 sm:pr-4 sm:pl-8 md:gap-0 lg:pr-5 lg:pl-12"
    >
      <GooeyNav
        rootRef={rootRef}
        color={blob[variant].color}
        particleColors={blob[variant].particles}
        activeKey={active}
      />

      <button
        type="button"
        aria-label={menuVisible ? "Close menu" : "Open menu"}
        aria-expanded={menuVisible}
        onClick={toggleMenu}
        className={`${menuButtonClass} relative z-10 -ml-0.5 touch-manipulation md:hidden`}
      >
        <Icon name="menu" className="pointer-events-none h-7 w-7" />
      </button>

      <HeaderLogo
        preload={hero}
        logoSrc={logoSrc}
        interactive={!menuVisible}
      />

      <nav
        aria-label="Primary"
        className="ml-6 hidden min-w-0 flex-1 items-center justify-end gap-5 md:flex lg:ml-10 lg:mr-10 lg:gap-7 xl:mr-14"
      >
        <Dropdown
          label="Products"
          variant={variant}
          dataNav={hero ? "products" : undefined}
          columns={2}
          current={active === "products"}
        >
          {(close) => <ProductsMenu close={close} desktop />}
        </Dropdown>
        <div className="hidden xl:block">
          <Dropdown
            label="EMI Calculator"
            variant={variant}
            columns={2}
            current={active === "calculator"}
          >
            {(close) => <CalculatorMenu close={close} desktop />}
          </Dropdown>
        </div>
        <Link
          href="/partners"
          data-goo=""
          aria-current={cur("partners")}
          className={`${navLink(variant)} hidden 2xl:inline-flex`}
        >
          Become a Partner
        </Link>
      </nav>

      <div className="relative z-10 ml-auto flex items-center gap-2 sm:gap-3 lg:gap-4">
        <Link
          href={LOGIN_URL}
          className={`inline-flex items-center rounded-full px-3.5 py-1.5 text-sm font-semibold whitespace-nowrap md:border-0 md:px-1 md:py-2 ${
            heroDark
              ? "border border-white/40 text-white md:border-0"
              : "border border-[#1A2B56] text-[#1A2B56]"
          }`}
        >
          Login
        </Link>
        <span className="hidden md:inline-flex">
          <ApplyButton
            href={ELIGIBILITY_URL}
            plain
            fallbackClassName={
              heroDark
                ? "rounded-full bg-white px-4 py-2 text-sm font-semibold whitespace-nowrap text-[#1A2B56] sm:px-5 sm:py-2.5"
                : "rounded-full bg-[#1A2B56] px-4 py-2 text-sm font-semibold whitespace-nowrap text-white sm:px-5 sm:py-2.5"
            }
          >
            Get started
          </ApplyButton>
        </span>
        {/* Tablet / small desktop: menu stays on the right until the full nav fits. */}
        <button
          type="button"
          aria-label={menuVisible ? "Close menu" : "Open menu"}
          aria-expanded={menuVisible}
          onClick={toggleMenu}
          className={`${menuButtonClass} relative z-10 hidden md:flex 2xl:hidden`}
        >
          <Icon name="menu" className="h-7 w-7" />
        </button>
      </div>

      {menuVisible ? (
        <MobileMenu
          closing={menu === "closing"}
          onClose={closeMenu}
          onExited={() => setMenu("closed")}
          logoSrc={logoSrc}
        />
      ) : null}
    </div>
  );
}
