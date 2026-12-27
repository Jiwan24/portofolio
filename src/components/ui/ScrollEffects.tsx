"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function ScrollEffects() {
  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !("IntersectionObserver" in window)
    ) {
      return;
    }

    const root = document.documentElement;
    const lenis = new Lenis({
      autoRaf: true,
      stopInertiaOnNavigate: true,
    });

    root.classList.add("reveal-ready");

    const observed = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
          observed.delete(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const scan = () => {
      for (const element of observed) {
        if (element.isConnected && !element.classList.contains("is-visible")) {
          continue;
        }
        observer.unobserve(element);
        observed.delete(element);
      }

      document
        .querySelectorAll("[data-reveal]:not(.is-visible)")
        .forEach((element) => {
          if (observed.has(element)) return;
          observed.add(element);
          observer.observe(element);
        });
    };

    scan();

    // Route changes and filtered grids mount new reveal targets after load.
    const mutations = new MutationObserver(scan);
    mutations.observe(document.body, { childList: true, subtree: true });

    return () => {
      mutations.disconnect();
      observer.disconnect();
      root.classList.remove("reveal-ready");
      lenis.destroy();
    };
  }, []);

  return null;
}
