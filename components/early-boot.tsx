"use client";

import { useLayoutEffect } from "react";

/**
 * Early client boot that used to live in next/script beforeInteractive.
 * Inline <script> in the root layout trips React 19's "Encountered a script tag"
 * overlay, so this runs via useLayoutEffect instead.
 */
export function EarlyBoot() {
  useLayoutEffect(() => {
    // Keep motion / graphics on even when Windows reports prefers-reduced-motion.
    const native = window.matchMedia.bind(window);
    type MqlListener = (event: MediaQueryListEvent) => void;
    function list(query: string, matches: boolean): MediaQueryList {
      const listeners = new Set<MqlListener>();
      const add = (fn: MqlListener | null) => {
        if (fn) listeners.add(fn);
      };
      const remove = (fn: MqlListener | null) => {
        if (fn) listeners.delete(fn);
      };
      return {
        media: query,
        matches,
        onchange: null,
        addListener(fn: MqlListener | null) {
          add(fn);
        },
        removeListener(fn: MqlListener | null) {
          remove(fn);
        },
        addEventListener(type: string, fn: EventListenerOrEventListenerObject) {
          if (type === "change" && typeof fn === "function") {
            listeners.add(fn as MqlListener);
          }
        },
        removeEventListener(type: string, fn: EventListenerOrEventListenerObject) {
          if (type === "change" && typeof fn === "function") {
            listeners.delete(fn as MqlListener);
          }
        },
        dispatchEvent() {
          return true;
        },
      } as MediaQueryList;
    }
    window.matchMedia = ((query: string) => {
      const q = String(query);
      if (q.indexOf("prefers-reduced-motion") === -1) return native(query);
      const noPref = /prefers-reduced-motion\s*:\s*no-preference/.test(q);
      const reduce =
        /prefers-reduced-motion\s*:\s*reduce/.test(q) ||
        (/\(\s*prefers-reduced-motion\s*\)/.test(q) && !noPref);
      if (noPref && !reduce) return list(q, true);
      if (reduce && !noPref) return list(q, false);
      return native(query);
    }) as typeof window.matchMedia;

    // Refresh always starts at the top: no restored scroll, no leftover #hash jump.
    try {
      const n = performance.getEntriesByType(
        "navigation",
      )[0] as PerformanceNavigationTiming | undefined;
      if (!n || n.type !== "reload") return;
      history.scrollRestoration = "manual";
      if (location.hash) {
        history.replaceState(history.state, "", location.pathname + location.search);
      }
      const top = () => window.scrollTo(0, 0);
      top();
      addEventListener("DOMContentLoaded", top);
      addEventListener("load", () => {
        top();
        requestAnimationFrame(top);
      });
    } catch {
      /* ignore */
    }
  }, []);

  return null;
}
