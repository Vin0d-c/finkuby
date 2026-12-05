"use client";

import { useId, useLayoutEffect, useRef } from "react";
import { BorderShine } from "@/components/h/border-shine";
import { createLendingScene, INTRO } from "@/components/h/lending-hands/rig";

/** Longest frame step we let the clock take, so tab switches never skip the hand-off. */
const MAX_STEP = 1 / 12;

/**
 * Hero lending animation: a lender's hand passes a banknote to a borrower's hand.
 * Both hands are articulated SVG rigs drawn in code (see `lending-hands/rig.ts`).
 */
export function HandTransfer() {
  const rootRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  // Gradient ids must be valid in `url(#…)`, so drop the punctuation React adds.
  const uid = `lh${useId().replace(/[^a-zA-Z0-9]/g, "")}`;

  useLayoutEffect(() => {
    const root = rootRef.current;
    const svg = svgRef.current;
    if (!root || !svg) return;

    const scene = createLendingScene(svg, uid);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let t = 0;
    let frame = 0;
    let last = 0;
    let onScreen = true;
    let idleTick = 0;

    const size = () => scene.resize(root.clientWidth, root.clientHeight);
    size();

    if (reduced.matches) {
      // No motion: show the finished hand-off as a still.
      scene.render(INTRO + 1);
      const ro = new ResizeObserver(() => {
        size();
        scene.render(INTRO + 1);
      });
      ro.observe(root);
      return () => ro.disconnect();
    }

    scene.render(0);

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      const dt = last ? Math.min((now - last) / 1000, MAX_STEP) : 0;
      last = now;
      t += dt;
      // Once the hand-off is done only a slow breathing drift remains,
      // which reads just as smoothly at half the frame rate.
      if (t > INTRO && (idleTick++ & 1)) return;
      scene.render(t);
    };

    const start = () => {
      if (frame || !onScreen || document.hidden) return;
      last = 0;
      frame = requestAnimationFrame(tick);
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
      else stop();
    });
    io.observe(root);

    const ro = new ResizeObserver(() => {
      size();
      scene.render(t);
    });
    ro.observe(root);

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    start();

    return () => {
      stop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      svg.replaceChildren();
    };
  }, [uid]);

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
    >
      <BorderShine />
      <svg
        ref={svgRef}
        className="absolute inset-0 h-full w-full select-none"
        preserveAspectRatio="xMaxYMid slice"
        focusable="false"
      />
    </div>
  );
}
