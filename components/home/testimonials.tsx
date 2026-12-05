"use client";

import { useEffect, useRef, useState } from "react";
import { Modal } from "@/components/modal";
import { Icon } from "@/components/ui";
import { ReflectiveCardLazy } from "@/components/ui/reactbits/lazy";
import { WebglSwap } from "@/components/webgl-slots";
import { testimonials } from "@/lib/site";

const DRAG_PX = 8;

type Testimonial = (typeof testimonials)[number];

function TestimonialCard({
  item,
  compact = false,
}: {
  item: Testimonial;
  compact?: boolean;
}) {
  return (
    <figure
      className={`flex flex-col rounded-3xl bg-white ring-1 ring-[#e3eaf4] shadow-[0_20px_50px_rgba(26,43,86,0.06)] ${
        compact ? "h-auto p-5" : "h-full p-7"
      }`}
    >
      <Icon
        name="quote"
        className={compact ? "h-5 w-5 text-[#40B5FF]" : "h-8 w-8 text-[#40B5FF]"}
      />
      <blockquote
        className={`text-[#3d4f69] ${
          compact
            ? "mt-2.5 line-clamp-7 text-[13px] leading-relaxed"
            : "mt-4 flex-1 text-[15px] leading-relaxed"
        }`}
      >
        “{item.quote}”
      </blockquote>
      <figcaption
        className={`flex items-center gap-3 border-t border-[#eef2f8] ${
          compact ? "mt-4 pt-3.5" : "mt-6 pt-5"
        }`}
      >
        <span
          className={`flex shrink-0 items-center justify-center rounded-full bg-[#1A2B56] font-bold text-white ${
            compact ? "h-9 w-9 text-xs" : "h-11 w-11 text-sm"
          }`}
        >
          {item.initials}
        </span>
        <span className="min-w-0">
          <span
            className={`block font-bold text-[#1A2B56] ${
              compact ? "truncate text-[13px]" : ""
            }`}
          >
            {item.name}
          </span>
          <span
            className={`block text-[#5b6b82] ${
              compact ? "truncate text-[11px]" : "text-xs"
            }`}
          >
            {item.role} • {item.company}
          </span>
        </span>
      </figcaption>
    </figure>
  );
}

/** Metallic ReflectiveCard (WebGL, no camera) laid over the plain card while a slot is free. */
function ReflectiveOverlay({ item }: { item: Testimonial }) {
  return (
    <WebglSwap className="absolute inset-0" fallback={null}>
      <ReflectiveCardLazy width="100%" height="100%" theme="light" shade={0.55}>
        <Icon name="quote" className="h-8 w-8" />
        <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed">
          “{item.quote}”
        </blockquote>
        <p className="mt-6 text-lg font-medium">{item.name}</p>
        <p className="text-xs opacity-70">
          {item.role} • {item.company}
        </p>
      </ReflectiveCardLazy>
    </WebglSwap>
  );
}

/** Phone swipe strip — tap a card to open the full review. */
function MobileTestimonialsStrip() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const press = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState<Testimonial | null>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const card = scroller.querySelectorAll<HTMLElement>("[data-review-card]")[0];
    if (!card) return;
    const left =
      card.offsetLeft - (scroller.clientWidth - card.offsetWidth) / 2;
    scroller.scrollTo({ left, behavior: "auto" });
  }, []);

  return (
    <div className="mt-10 lg:hidden">
      <div
        ref={scrollerRef}
        className="flex touch-pan-x touch-pan-y snap-x snap-mandatory items-start gap-4 overflow-x-auto overscroll-x-contain px-[10%] py-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        style={{ WebkitOverflowScrolling: "touch" }}
        onPointerDown={(event) => {
          press.current = { x: event.clientX, y: event.clientY };
          dragged.current = false;
        }}
        onPointerMove={(event) => {
          const start = press.current;
          if (!start) return;
          if (
            Math.hypot(event.clientX - start.x, event.clientY - start.y) >
            DRAG_PX
          ) {
            dragged.current = true;
          }
        }}
        onPointerUp={() => {
          press.current = null;
        }}
        onPointerCancel={() => {
          press.current = null;
        }}
        onScroll={(event) => {
          const scroller = event.currentTarget;
          const cards = [
            ...scroller.querySelectorAll<HTMLElement>("[data-review-card]"),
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
          if (best !== active) setActive(best);
        }}
      >
        {testimonials.map((item) => (
          <button
            key={item.name}
            type="button"
            data-review-card=""
            aria-label={`Read full review by ${item.name}`}
            className="w-[80%] max-w-[20rem] shrink-0 snap-center border-0 bg-transparent p-0 text-left"
            onClick={() => {
              if (dragged.current) return;
              setOpen(item);
            }}
          >
            <TestimonialCard item={item} compact />
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-center gap-1.5" aria-hidden>
        {testimonials.map((item, index) => (
          <button
            key={item.name}
            type="button"
            aria-label={`Show review by ${item.name}`}
            onClick={() => {
              const scroller = scrollerRef.current;
              const card = scroller?.querySelectorAll<HTMLElement>(
                "[data-review-card]",
              )[index];
              if (!scroller || !card) return;
              const left =
                card.offsetLeft - (scroller.clientWidth - card.offsetWidth) / 2;
              scroller.scrollTo({ left, behavior: "smooth" });
              setActive(index);
            }}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              index === active ? "w-6 bg-[#40B5FF]" : "w-1.5 bg-[#c9d8ec]"
            }`}
          />
        ))}
      </div>

      <Modal
        open={open != null}
        onClose={() => setOpen(null)}
        labelledBy="review-full-title"
      >
        {open ? (
          <div className="pr-8">
            <Icon name="quote" className="h-7 w-7 text-[#40B5FF]" />
            <blockquote
              id="review-full-title"
              className="mt-3 text-[15px] leading-relaxed text-[#3d4f69]"
            >
              “{open.quote}”
            </blockquote>
            <div className="mt-6 flex items-center gap-3 border-t border-[#eef2f8] pt-5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#1A2B56] text-sm font-bold text-white">
                {open.initials}
              </span>
              <span>
                <span className="block font-bold text-[#1A2B56]">
                  {open.name}
                </span>
                <span className="block text-xs text-[#5b6b82]">
                  {open.role} • {open.company}
                </span>
              </span>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}

export function Testimonials() {
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? 0;

  return (
    <section
      id="testimonials"
      className="relative overflow-hidden bg-white pt-10 pb-6 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        <div className="flex w-full flex-col items-center text-center">
          <p className="w-full text-center text-base leading-relaxed text-[#40B5FF] sm:text-lg">
            Customer Reviews
          </p>
          <h2 className="font-agrandir mt-4 w-full text-center text-[clamp(1.85rem,4vw,3.25rem)] leading-[1.12] font-bold tracking-[-0.03em] text-[#1A2B56] md:whitespace-nowrap">
            Loved by Thousands of Indian Borrowers
          </h2>
        </div>

        <MobileTestimonialsStrip />

        <div
          className="mt-14 hidden gap-5 lg:grid lg:grid-cols-3"
          onPointerLeave={() => setHovered(null)}
        >
          {testimonials.map((item, index) => (
            <div
              key={item.name}
              className="relative"
              onPointerEnter={(e) => {
                if (e.pointerType === "mouse") setHovered(index);
              }}
            >
              <TestimonialCard item={item} />
              {index === active && <ReflectiveOverlay item={item} />}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
