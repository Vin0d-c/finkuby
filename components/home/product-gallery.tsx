"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
  type RefObject,
} from "react";
import CircularGallery from "@/components/CircularGallery";
import { EligibilityLink } from "@/components/eligibility-link";
import { Icon } from "@/components/ui";
import { useInView, useWebglSlot } from "@/components/webgl-slots";
import { selectEligibilityLoan } from "@/lib/eligibility-selection";
import {
  ELIGIBILITY_URL,
  productPageHref,
  products,
  type Product,
} from "@/lib/site";
import { useRouter } from "next/navigation";

const MOBILE_MQ = "(max-width: 767px)";

function subscribeMobile(onChange: () => void) {
  const mq = window.matchMedia(MOBILE_MQ);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

function useIsMobile() {
  return useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_MQ).matches,
    () => false,
  );
}

// Cards are drawn at W×H CSS px (matching the gallery's 0.78 aspect) and rasterised at SCALE for sharpness.
const W = 312;
const H = 400;
const SCALE = 2.5;
const RADIUS = 0.08;

// Muted, dusty tone per product (light → deep gradient), with a dark shade of the same hue for text.
const palette: Record<string, { from: string; to: string; ink: string }> = {
  "personal-loan": { from: "#f7e6da", to: "#e6c3ab", ink: "#4e2c1b" },
  "home-loan": { from: "#f1e5f4", to: "#d6bde1", ink: "#45284f" },
  "business-loan": { from: "#e8e7f8", to: "#c3c0e8", ink: "#2b2960" },
  "used-car-loan": { from: "#e7f1df", to: "#c2d9b1", ink: "#2a421e" },
  "loan-against-property": { from: "#e3eff6", to: "#bad3e4", ink: "#1c3f57" },
  "credit-cards": { from: "#f6eedb", to: "#e0cc9e", ink: "#4f3c13" },
};

type GalleryItem = { image: string; text: string; alt: string };

function svgImage(svg: SVGSVGElement, color: string) {
  const markup = svg.outerHTML
    .replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512"')
    .replace('stroke-width="1.8"', 'stroke-width="1.3"')
    .replaceAll("currentColor", color);
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;
  });
}

function drawCard(product: Product, icon: HTMLImageElement, family: string) {
  const canvas = document.createElement("canvas");
  canvas.width = W * SCALE;
  canvas.height = H * SCALE;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(SCALE, SCALE);
  const font = (weight: number, size: number) => `${weight} ${size}px ${family}`;
  const { from, to, ink } = palette[product.slug] ?? palette["personal-loan"];
  const fit = (text: string, weight: number, size: number, maxWidth: number) => {
    ctx.font = font(weight, size);
    while (size > 10 && ctx.measureText(text).width > maxWidth) ctx.font = font(weight, --size);
  };
  const spacing = (value: string) => {
    if ("letterSpacing" in ctx) ctx.letterSpacing = value;
  };

  const base = ctx.createLinearGradient(0, 0, W, H);
  base.addColorStop(0, from);
  base.addColorStop(1, to);
  ctx.fillStyle = base;
  ctx.fillRect(0, 0, W, H);
  const sheen = ctx.createRadialGradient(W * 0.2, H * 0.08, 0, W * 0.2, H * 0.08, W * 0.9);
  sheen.addColorStop(0, "rgba(255, 255, 255, 0.55)");
  sheen.addColorStop(1, "rgba(255, 255, 255, 0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, W, H);

  ctx.textAlign = "center";
  ctx.fillStyle = ink;
  ctx.globalAlpha = 0.6;
  ctx.font = font(600, 9);
  spacing("2px");
  ctx.fillText("INTEREST RATE", W / 2, 40);
  spacing("0px");
  ctx.globalAlpha = 1;
  fit(product.rate, 600, 14, W - 64);
  ctx.fillText(product.rate, W / 2, 60);

  const cy = 150;
  ctx.fillStyle = "rgba(255, 255, 255, 0.42)";
  ctx.beginPath();
  ctx.arc(W / 2, cy, 58, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
  ctx.lineWidth = 1;
  ctx.stroke();
  const size = 60;
  ctx.drawImage(icon, (W - size) / 2, cy - size / 2, size, size);

  ctx.fillStyle = ink;
  spacing("-0.3px");
  fit(product.title, 700, 22, W - 48);
  ctx.fillText(product.title, W / 2, 262);
  spacing("0px");

  ctx.globalAlpha = 0.18;
  ctx.fillRect(W / 2 - 18, 282, 36, 1);
  ctx.globalAlpha = 0.6;
  ctx.font = font(600, 9);
  spacing("2px");
  ctx.fillText("UP TO", W / 2, 310);
  spacing("0px");
  ctx.globalAlpha = 1;
  const amount = product.maxLimit.replace(/^up to\s*/i, "");
  spacing("-0.4px");
  fit(amount, 800, 26, W - 48);
  ctx.fillText(amount, W / 2, 342);
  spacing("0px");

  return canvas.toDataURL("image/png");
}

/**
 * "Our Offerings": desktop keeps the curved CircularGallery and gently auto-rotates
 * cards on that arc (no scroll-lock / pin). Phones keep the HTML swipe strip.
 */
export function ProductGallery({ heading, background }: { heading: ReactNode; background: ReactNode }) {
  const router = useRouter();
  const iconsRef = useRef<HTMLDivElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const mobileStageRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const inView = useInView(desktopStageRef, "100% 0px");
  const granted = useWebglSlot(!isMobile && inView, 10);
  const [items, setItems] = useState<GalleryItem[] | null>(null);
  const [active, setActive] = useState(0);
  const [selected, setSelected] = useState<{ index: number } | undefined>();

  const goEligibility = (product: Product) => {
    const page = productPageHref(product.slug);
    if (page) {
      router.push(page);
      return;
    }
    if (product.calculator) selectEligibilityLoan(product.calculator);
    router.push(ELIGIBILITY_URL);
  };

  useEffect(() => {
    let alive = true;
    (async () => {
      const root = iconsRef.current;
      if (!root) return;
      const family = getComputedStyle(root).fontFamily;
      // Phones can hang on font loading; don't block card paint forever.
      await Promise.race([
        Promise.all(
          [600, 700, 800].map((weight) =>
            document.fonts.load(`${weight} 16px ${family}`),
          ),
        ),
        new Promise<void>((resolve) => setTimeout(resolve, 1200)),
      ]);
      if (!alive) return;
      const svgs = Array.from(root.querySelectorAll("svg"));
      const icons = await Promise.all(
        products.map((product, i) =>
          svgImage(svgs[i], (palette[product.slug] ?? palette["personal-loan"]).ink),
        ),
      );
      if (!alive) return;
      setItems(
        products.map((product, i) => ({
          image: drawCard(product, icons[i], family),
          text: product.title,
          alt: `${product.title}, ${product.rate}, ${product.maxLimit}`,
        })),
      );
    })();
    return () => {
      alive = false;
    };
  }, []);

  // A remounted gallery starts back on the first card.
  const [wasGranted, setWasGranted] = useState(granted);
  if (granted !== wasGranted) {
    setWasGranted(granted);
    if (!granted) setActive(0);
  }

  const current = products[active] ?? products[0];

  const footer = (mobile: boolean) => (
    <div className="relative flex shrink-0 flex-col items-center gap-3 px-5 pt-3 pb-[clamp(1rem,5svh,3rem)] text-center">
      <EligibilityLink
        product={current.calculator}
        className="group inline-flex items-center gap-3 rounded-full bg-[#1A2B56] py-2 pr-2 pl-6 text-sm font-semibold text-white shadow-[0_14px_28px_rgba(26,43,86,0.28)] transition-colors hover:bg-[#40B5FF] sm:text-base"
      >
        Apply Now
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#1A2B56] transition-transform group-hover:translate-x-0.5">
          <Icon name="arrowRight" className="h-4 w-4" />
        </span>
      </EligibilityLink>
      <div className="flex items-center gap-1.5" aria-hidden>
        {products.map((product, i) => (
          <button
            key={product.slug}
            type="button"
            aria-label={`Show ${product.title}`}
            onClick={() => {
              if (!mobile) {
                setSelected({ index: i });
                setActive(i);
                return;
              }
              const scroller = document.querySelector<HTMLElement>(
                "[data-mobile-offerings]",
              );
              const card = scroller?.querySelectorAll<HTMLElement>(
                "[data-offer-card]",
              )[i];
              card?.scrollIntoView({
                behavior: "smooth",
                inline: "center",
                block: "nearest",
              });
              setActive(i);
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? "w-6 bg-[#40B5FF]" : "w-1.5 bg-[#c9d8ec]"}`}
          />
        ))}
      </div>
    </div>
  );

  return (
    <>
      <div ref={iconsRef} hidden>
        {products.map((product) => (
          <Icon key={product.slug} name={product.icon} />
        ))}
      </div>

      {/* Mobile-only strip: always in the DOM so real phones never wait on WebGL/hydration branch. */}
      <div className="relative md:hidden">
        {products.map((product) => (
          <span
            key={product.slug}
            id={`product-${product.slug}`}
            className="absolute left-0 top-0"
          />
        ))}
        <div className="relative flex flex-col">
          <div className="relative -mt-8 px-5 pt-0">
            {heading}
          </div>
          <MobileOfferingsStrip
            active={active}
            onActiveChange={setActive}
            onSelect={goEligibility}
            stageRef={mobileStageRef}
          />
          {footer(true)}
        </div>
      </div>

      {/* Desktop: curved gallery that auto-rotates on the same arc (no scroll pin). */}
      <div className="relative hidden h-[min(100svh,52rem)] flex-col overflow-hidden md:flex">
        {products.map((product) => (
          <span
            key={product.slug}
            id={`product-${product.slug}-desktop`}
            className="absolute left-0 top-0"
          />
        ))}

        <div className="pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,#000_0%,#000_55%,transparent_80%)]">
          {background}
        </div>
        <div className="relative shrink-0 px-5 pt-[clamp(1.5rem,8svh,5rem)] sm:px-8">
          {heading}
        </div>

        <div
          ref={desktopStageRef}
          className="relative mt-[clamp(0rem,2svh,1.5rem)] min-h-0 w-full flex-1"
        >
          {items && granted ? (
            <CircularGallery
              items={items}
              bend={2.5}
              itemSize={1.25}
              itemAspect={W / H}
              gap={0.16}
              borderRadius={RADIUS}
              wave={0.6}
              fadeEdges={0.08}
              shadow={0.22}
              shadowColor="#7b8fc8"
              textColor="#1A2B56"
              font="bold 30px sans-serif"
              showTitles={false}
              scrollEase={0.05}
              loop
              intro={false}
              openOnClick={false}
              wheelScroll={false}
              selectedIndex={selected}
              autoScroll={1.1}
              aria-label="Our loan products"
              onActiveChange={setActive}
              onItemClick={(_item: GalleryItem, index: number) => {
                goEligibility(products[index]);
              }}
            />
          ) : null}
        </div>

        {footer(false)}
      </div>
    </>
  );
}

const MOBILE_AUTO_MS = 2400;
const MOBILE_SLIDE_MS = 520;
const MOBILE_LOOP = [...products, ...products];

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** Phone-only offerings carousel: HTML cards (no canvas/WebGL/network assets). */
function MobileOfferingsStrip({
  active,
  onActiveChange,
  onSelect,
  stageRef,
}: {
  active: number;
  onActiveChange: (index: number) => void;
  onSelect: (product: Product) => void;
  stageRef: RefObject<HTMLDivElement | null>;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const slotRef = useRef(0);
  const pauseUntil = useRef(0);
  const animRef = useRef(0);
  const animating = useRef(false);
  const n = products.length;

  const cardLeft = (index: number) => {
    const scroller = scrollerRef.current;
    if (!scroller) return 0;
    const card = scroller.querySelectorAll<HTMLElement>("[data-offer-card]")[
      index
    ];
    if (!card) return scroller.scrollLeft;
    return card.offsetLeft - (scroller.clientWidth - card.offsetWidth) / 2;
  };

  /** Keep the scroll in the first copy so the next “first” card can always slide in from the right. */
  const normalizeSlot = (slot: number) => {
    const scroller = scrollerRef.current;
    if (!scroller || slot < n) {
      slotRef.current = slot;
      onActiveChange(((slot % n) + n) % n);
      return;
    }
    const wrapped = slot - n;
    scroller.classList.remove("snap-x", "snap-mandatory");
    scroller.scrollLeft = cardLeft(wrapped);
    scroller.classList.add("snap-x", "snap-mandatory");
    slotRef.current = wrapped;
    onActiveChange(wrapped);
  };

  const scrollToSlot = (slot: number, instant = false) => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const target = cardLeft(slot);
    cancelAnimationFrame(animRef.current);
    if (instant) {
      animating.current = false;
      scroller.classList.add("snap-x", "snap-mandatory");
      scroller.scrollLeft = target;
      normalizeSlot(slot);
      return;
    }

    // Snap fights custom easing — turn it off for the glide, restore after.
    animating.current = true;
    scroller.classList.remove("snap-x", "snap-mandatory");
    const start = scroller.scrollLeft;
    const delta = target - start;
    const t0 = performance.now();
    slotRef.current = slot;
    onActiveChange(slot % n);

    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / MOBILE_SLIDE_MS);
      scroller.scrollLeft = start + delta * easeInOutCubic(t);
      if (t < 1) {
        animRef.current = requestAnimationFrame(step);
        return;
      }
      scroller.scrollLeft = target;
      animating.current = false;
      normalizeSlot(slot);
      scroller.classList.add("snap-x", "snap-mandatory");
    };
    animRef.current = requestAnimationFrame(step);
  };

  useEffect(() => {
    scrollToSlot(0, true);
    return () => cancelAnimationFrame(animRef.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- center first card once on mount
  }, []);

  // Always step forward so the first card follows the last as the next in the loop.
  useEffect(() => {
    const id = window.setInterval(() => {
      if (Date.now() < pauseUntil.current || animating.current) return;
      const scroller = scrollerRef.current;
      if (!scroller) return;
      const rect = scroller.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      scrollToSlot(slotRef.current + 1);
    }, MOBILE_AUTO_MS);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const bumpPause = () => {
    pauseUntil.current = Date.now() + MOBILE_AUTO_MS * 2;
    cancelAnimationFrame(animRef.current);
    animating.current = false;
    scrollerRef.current?.classList.add("snap-x", "snap-mandatory");
  };

  return (
    <div ref={stageRef} className="relative z-[1] w-full py-1">
      <div
        ref={scrollerRef}
        data-mobile-offerings=""
        className="flex touch-pan-x touch-pan-y snap-x snap-mandatory gap-3 overflow-x-auto px-[calc(50%-min(34vw,7.75rem))] py-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ WebkitOverflowScrolling: "touch" }}
        onPointerDown={bumpPause}
        onTouchStart={bumpPause}
        onScroll={(event) => {
          if (animating.current) return;
          const scroller = event.currentTarget;
          const cards = [
            ...scroller.querySelectorAll<HTMLElement>("[data-offer-card]"),
          ];
          if (!cards.length) return;
          const mid = scroller.scrollLeft + scroller.clientWidth / 2;
          let best = 0;
          let bestDist = Infinity;
          cards.forEach((card, index) => {
            const center = card.offsetLeft + card.offsetWidth / 2;
            const dist = Math.abs(center - mid);
            if (dist < bestDist) {
              bestDist = dist;
              best = index;
            }
          });
          slotRef.current = best;
          onActiveChange(best % n);
        }}
        onPointerUp={() => {
          // After a manual swipe into the duplicate set, snap back invisibly.
          if (animating.current) return;
          if (slotRef.current >= n) normalizeSlot(slotRef.current);
        }}
      >
        {MOBILE_LOOP.map((product, index) => {
          const tone = palette[product.slug] ?? palette["personal-loan"];
          const logical = index % n;
          const isActive = logical === active;
          const amount = product.maxLimit.replace(/^up to\s*/i, "");
          return (
            <button
              key={`${product.slug}-${index}`}
              type="button"
              data-offer-card=""
              aria-label={`${product.title}, ${product.rate}, ${product.maxLimit}`}
              aria-current={isActive ? "true" : undefined}
              onClick={() => onSelect(product)}
              className={`flex aspect-[312/400] w-[min(68vw,15.5rem)] shrink-0 snap-center touch-pan-x touch-pan-y flex-col items-center rounded-[1.25rem] px-5 pt-8 pb-7 text-center transition-[transform,opacity] duration-300 ${
                isActive
                  ? "scale-100 opacity-100"
                  : "scale-[0.92] opacity-80"
              }`}
              style={{
                background: `linear-gradient(145deg, ${tone.from}, ${tone.to})`,
                color: tone.ink,
              }}
            >
              <p className="text-[9px] font-semibold tracking-[0.16em] uppercase opacity-60">
                Interest rate
              </p>
              <p className="mt-1 text-[13px] font-semibold">{product.rate}</p>
              <span className="mt-7 grid h-[4.75rem] w-[4.75rem] place-items-center rounded-full bg-white/45 ring-1 ring-white/80">
                <Icon name={product.icon} className="h-9 w-9" />
              </span>
              <p className="mt-8 text-[1.15rem] leading-tight font-bold tracking-[-0.02em]">
                {product.title}
              </p>
              <span
                aria-hidden
                className="mt-4 block h-px w-9 bg-current opacity-20"
              />
              <p className="mt-4 text-[9px] font-semibold tracking-[0.16em] uppercase opacity-60">
                Up to
              </p>
              <p className="mt-1 text-[1.35rem] leading-none font-extrabold tracking-[-0.03em]">
                {amount}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

