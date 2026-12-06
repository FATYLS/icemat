"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "./SmoothScroll";

gsap.registerPlugin(ScrollTrigger);

/** Animations d'entrée et parallaxes des sections qui suivent le film. */
export function PageMotion() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".rp").forEach((r) => {
        const img = r.querySelector("img");
        if (img) gsap.fromTo(img, { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: r, start: "top bottom", end: "bottom top", scrub: true } });
        gsap.from(r.querySelectorAll(".tx > *"), { y: 50, opacity: 0, stagger: 0.08, duration: 1, ease: "power3.out", scrollTrigger: { trigger: r, start: "top 40%" } });
      });
      gsap.utils.toArray<HTMLElement>(".after .head h2, .go h2, .shop h2, .barsec h2").forEach((h) =>
        gsap.from(h, { yPercent: 30, opacity: 0, duration: 1.1, ease: "power4.out", scrollTrigger: { trigger: h, start: "top 88%" } }),
      );
      gsap.from(".card", { y: 60, opacity: 0, stagger: 0.08, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".cards", start: "top 85%" } });
      gsap.from(".go .stats > div", { y: 40, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: ".go .stats", start: "top 90%" } });
      gsap.from(".prod", { x: 50, opacity: 0, stagger: 0.1, duration: 0.9, ease: "power3.out", scrollTrigger: { trigger: "#prods", start: "top 88%" } });
      gsap.fromTo(".go .ph img, .shop .vis img", { scale: 1.15 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".go", start: "top bottom", end: "bottom top", scrub: true } });
      gsap.fromTo(".barsec .tl img", { scale: 1.2 }, { scale: 1, ease: "none", scrollTrigger: { trigger: ".barsec", start: "top bottom", end: "bottom bottom", scrub: true } });
    });
    const refresh = () => ScrollTrigger.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh);
    return () => {
      window.removeEventListener("load", refresh);
      ctx.revert();
    };
  }, []);
  return null;
}
