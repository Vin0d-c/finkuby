"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import GooeyNav from "@/components/ui/reactbits/GooeyNav";
import { ApplyButton } from "@/components/apply-button";
import { EligibilityLink } from "@/components/eligibility-link";
import GlassSurface from "@/components/ui/reactbits/GlassSurface";
import { useEffect, useRef, useState } from "react";
import { selectCalculatorProduct } from "@/lib/calculator-selection";
import { smoothScrollTo } from "@/lib/smooth-scroll";
import {
  calculatorMenu,
  productMenu,
  productPageHref,
  products,
} from "@/lib/site";
import { Icon, type IconName } from "@/components/ui";

type Variant = "hero" | "solid";

// The gooey blob (GooeyNav) provides the hover/selected background; text flips to navy on it.
const linkTone: Record<Variant, string> = {
  hero: "text-white data-[goo-on]:text-[#0b2347]",
  solid: "text-[#0b2347]",
};

const blob: Record<Variant, { color: string; particles: string[] }> = {
  hero: { color: "#eaf6ff", particles: ["#3ab6fc", "#eaf6ff", "#9ed6ff"] },
  solid: { color: "#c6e6ff", particles: ["#3ab6fc", "#9ed6ff", "#16529c"] },
};

type NavKey = "about" | "products" | "calculator" | "partners";

function navLink(variant: Variant) {
  return `relative items-center gap-1 rounded-full px-3.5 py-2 text-[15px] font-medium whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3ab6fc] ${linkTone[variant]}`;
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
            className={`nav-panel rounded-2xl bg-white p-2 text-[#0b2347] shadow-[0_24px_60px_rgba(6,22,51,0.22)] ring-1 ring-[#e3eaf4] ${columns > 1 ? "grid w-[32rem] grid-cols-2 gap-1" : "min-w-64"}`}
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

const itemFocus =
  "outline-none focus-visible:bg-[#eef5fd] focus-visible:text-[#01357c] focus-visible:ring-2 focus-visible:ring-[#3ab6fc]";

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

function ProductsMenu({ close, desktop = false }: { close: () => void; desktop?: boolean }) {
  return productMenu.map((item, i) => {
    const href = productPageHref(item.slug);
    const classDesktop = `nav-item group flex items-center gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#eef5fd] ${itemFocus}`;
    const bodyDesktop = (
      <>
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#eaf6ff] text-[#16529c] transition-colors group-hover:bg-[#3ab6fc] group-hover:text-white group-focus-visible:bg-[#3ab6fc] group-focus-visible:text-white">
          <Icon name={productIcon[item.slug] ?? "spark"} className="h-5 w-5" />
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-[#0b2347]">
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
        <Link key={item.slug} href={href} onClick={close} className={menuItem}>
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
      <EligibilityLink key={item.slug} onClick={close} className={menuItem}>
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

function CalculatorMenu({ close, desktop = false }: { close: () => void; desktop?: boolean }) {
  return calculatorMenu.map((item, i) => {
    const key = item.key ?? "more";
    const onClick = () => {
      if (item.key) selectCalculatorProduct(item.key);
      close();
    };
    if (!desktop)
      return (
        <Link key={key} href="/#calculator" onClick={onClick} className={menuItem}>
          {item.label}
        </Link>
      );
    const card = calcCard[key] ?? { title: item.label, icon: "coins" as IconName };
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
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#eaf6ff] text-[#16529c] transition-colors group-hover:bg-[#3ab6fc] group-hover:text-white group-focus-visible:bg-[#3ab6fc] group-focus-visible:text-white">
          <Icon name={card.icon} className="h-5 w-5" />
        </span>
        <span className="min-w-0">
          <span className="block text-sm font-semibold text-[#0b2347]">{card.title}</span>
          <span className="block text-xs text-[#5b6b82]">EMI calculator</span>
        </span>
      </Link>
    );
  });
}

function MobileMenu({ onClose }: { onClose: () => void }) {
  return (
    <div className="absolute inset-x-3 top-full z-30 mt-1 max-h-[calc(100svh-6rem)] overflow-y-auto rounded-3xl bg-white p-3 text-[#0b2347] shadow-[0_30px_70px_rgba(6,22,51,0.28)] ring-1 ring-[#e3eaf4] md:hidden">
      <nav aria-label="Mobile" className="grid gap-1">
        <Link href="/about" onClick={onClose} className={menuItem}>
          About us
        </Link>
        <p className="px-3.5 pt-3 pb-1 text-[11px] font-semibold tracking-[0.16em] text-[#8b95a6] uppercase">
          Products
        </p>
        <ProductsMenu close={onClose} />
        <p className="px-3.5 pt-3 pb-1 text-[11px] font-semibold tracking-[0.16em] text-[#8b95a6] uppercase">
          EMI Calculator
        </p>
        <CalculatorMenu close={onClose} />
        <Link href="/partners" onClick={onClose} className={menuItem}>
          Become a Partner
        </Link>
      </nav>
    </div>
  );
}

/**
 * Site header.
 * - `hero`: transparent over the home hero. Carries the `--nav-gap` anchor that
 *   positions the partner logo strip, so render it only once per page.
 * - `solid`: white bar for inner pages and the home page's scroll header.
 */
export function SiteHeader({ variant }: { variant: Variant }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const hero = variant === "hero";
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
    pathname === "/about" ? "about" : pathname === "/partners" ? "partners" : pathname === "/" ? section : null;
  const page = pathname === "/about" || pathname === "/partners" ? "page" : "location";
  const cur = (key: NavKey) => (active === key ? page : undefined);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <div
      ref={rootRef}
      className="relative mx-auto flex h-[76px] max-w-[1480px] items-center px-5 sm:h-[88px] sm:px-8 lg:px-12"
    >
      <GooeyNav
        rootRef={rootRef}
        color={blob[variant].color}
        particleColors={blob[variant].particles}
        activeKey={active}
      />
      {/* The link keeps the footprint of the original logo so the nav and the --nav-gap
          anchor stay exactly where they were; the logo sits at its start. Dark-background
          lockup over the hero, light-background lockup on the solid header. */}
      <Link
        href="/"
        className={`flex shrink-0 items-center ${hero ? "w-[107px] sm:w-[140px]" : "w-[97px] sm:w-[118px]"}`}
        aria-label="Finkuby Technologies home"
      >
        <Image
          src="/finkubylogo-3.png"
          alt="Finkuby Technologies"
          width={640}
          height={225}
          preload={hero}
          draggable={false}
          className={hero ? "h-10 w-auto shrink-0 sm:h-[52px]" : "h-9 w-auto shrink-0 sm:h-11"}
        />
      </Link>

      <nav
        aria-label="Primary"
        className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-5 md:flex lg:gap-8 xl:gap-10"
      >
        <Link
          href="/about"
          data-nav="about"
          data-goo=""
          aria-current={cur("about")}
          className={`inline-flex ${navLink(variant)}`}
        >
          About us
        </Link>
        <Dropdown
          label="Products"
          variant={variant}
          dataNav={hero ? "products" : undefined}
          columns={2}
          current={active === "products"}
        >
          {(close) => <ProductsMenu close={close} desktop />}
        </Dropdown>
        <Dropdown
          label="EMI Calculator"
          variant={variant}
          columns={2}
          current={active === "calculator"}
        >
          {(close) => <CalculatorMenu close={close} desktop />}
        </Dropdown>
        <Link
          href="/partners"
          data-goo=""
          aria-current={cur("partners")}
          className={`inline-flex ${navLink(variant)}`}
        >
          Become a Partner
        </Link>
      </nav>

      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <ApplyButton fallbackClassName="rounded-full bg-[#3ab6fc] px-4 py-2 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#67c8ff] sm:px-5 sm:py-2.5">
          Get started
        </ApplyButton>
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
          className={`flex h-10 w-10 items-center justify-center rounded-full md:hidden ${
            hero
              ? "text-white ring-1 ring-white/30 hover:bg-white/10"
              : "text-[#01357c] ring-1 ring-[#d6e0ee] hover:bg-[#eef5fd]"
          }`}
        >
          <Icon name={menuOpen ? "close" : "menu"} className="h-5 w-5" />
        </button>
      </div>

      {menuOpen ? <MobileMenu onClose={() => setMenuOpen(false)} /> : null}
    </div>
  );
}

/** Solid header that slides in once the visitor scrolls past most of the home hero. */
export function ScrollHeader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(window.scrollY > window.innerHeight * 0.7);
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      inert={!visible}
      className={`glass-host fixed inset-x-0 top-0 z-40 border-b border-[#e3eaf4] bg-white/60 transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <GlassSurface
        aria-hidden
        width="100%"
        height="100%"
        borderRadius={0}
        refraction={false}
        backgroundOpacity={0.55}
        className="glass-layer pointer-events-none !absolute inset-0"
      />
      <SiteHeader variant="solid" />
    </header>
  );
}
