"use client";

import { createContext, useCallback, useContext, useEffect, useRef, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type ScrollTo = (target: string | number, opts?: { duration?: number }) => void;
const ScrollCtx = createContext<ScrollTo>(() => {});

export const useScrollTo = () => useContext(ScrollCtx);

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Défilement fluide (Lenis) synchronisé avec ScrollTrigger. Désactivé si l'utilisateur réduit les animations. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.08 });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollTo = useCallback<ScrollTo>((target, opts) => {
    const el = typeof target === "number" || target === "#top" ? 0 : document.querySelector<HTMLElement>(target);
    if (el === null) return;
    const duration = opts?.duration ?? (el === 0 ? 2.5 : 1.4);
    if (lenisRef.current) lenisRef.current.scrollTo(el, { duration });
    else if (el === 0) window.scrollTo({ top: 0 });
    else el.scrollIntoView();
  }, []);

  return <ScrollCtx.Provider value={scrollTo}>{children}</ScrollCtx.Provider>;
}
