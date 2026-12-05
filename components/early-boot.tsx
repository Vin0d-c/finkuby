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
    function list(query: string, matches: boolean): MediaQueryList {
      const listeners = new Set<(event: MediaQueryListEvent) => void>();
      return {
        media: query,
        matches,
        onchange: null,
        addListener(fn) {
          listeners.add(fn);
        },
        removeListener(fn) {
          listeners.delete(fn);
        },
        addEventListener(type, fn) {
          if (type === "change") listeners.add(fn as (event: MediaQueryListEvent) => void);
        },
        removeEventListener(type, fn) {
          listeners.delete(fn as (event: MediaQueryListEvent) => void);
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
