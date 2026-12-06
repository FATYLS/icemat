"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Wordmark } from "./Wordmark";
import { Btn } from "./Btn";
import { prefersReducedMotion } from "./SmoothScroll";
import { BEAT_WINDOWS, FILM_SECONDS, FRAME_COUNT, frameSrc } from "@/lib/data";

gsap.registerPlugin(ScrollTrigger);

const FADE = 0.035;

/** Le film : une séquence de 121 images dessinée sur un canvas, qui avance avec le scroll. */
export function Film() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const loader = useRef<HTMLDivElement>(null);
  const pct = useRef<HTMLElement>(null);
  const hudBar = useRef<HTMLElement>(null);
  const timecode = useRef<HTMLSpanElement>(null);
  const cue = useRef<HTMLDivElement>(null);
  const cubo = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cv = canvas.current!;
    const beats = Array.from(section.current!.querySelectorAll<HTMLDivElement>(".beat"));
    const ctx = cv.getContext("2d")!;
    const frames: HTMLImageElement[] = [];
    let loaded = 0;
    let lastFrame = 0;
    let drawnFrame = -1;
    let drawnImg: HTMLImageElement | null = null;
    let cuboDropped = false;

    const ready = (im?: HTMLImageElement) => !!im && im.complete && im.naturalWidth > 0;

    const draw = (f: number) => {
      f = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(f)));
      lastFrame = f;
      let im: HTMLImageElement | undefined = frames[f];
      if (!ready(im)) for (let k = f; k >= 0; k--) if (ready(frames[k])) { im = frames[k]; break; }
      if (!im || !ready(im) || (f === drawnFrame && im === drawnImg)) return;
      drawnFrame = f;
      drawnImg = im;
      const W = cv.width, H = cv.height;
      const r = Math.max(W / im.naturalWidth, H / im.naturalHeight);
      const w = im.naturalWidth * r, h = im.naturalHeight * r;
      const ox = window.innerWidth < 640 ? (W - w) * 0.72 : (W - w) / 2;
      ctx.drawImage(im, ox, (H - h) / 2, w, h);
    };

    const resize = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = window.innerWidth * d;
      cv.height = window.innerHeight * d;
      drawnFrame = -1;
      draw(lastFrame);
    };

    for (let i = 0; i < FRAME_COUNT; i++) {
      const im = new Image();
      im.decoding = "async";
      im.onload = im.onerror = () => {
        loaded++;
        if (pct.current) pct.current.textContent = String(Math.round((loaded / FRAME_COUNT) * 100));
        if (i === 0 || i === lastFrame) { drawnFrame = -1; draw(lastFrame); }
        if (loaded === FRAME_COUNT) loader.current?.classList.add("done");
      };
      im.src = frameSrc(i);
      frames[i] = im;
    }
    const safety = setTimeout(() => loader.current?.classList.add("done"), 9000);

    const update = (p: number) => {
      draw(p * (FRAME_COUNT - 1));
      cv.style.opacity = String(Math.min(1, Math.max(0, (p - 0.06) / 0.08)));
      if (hudBar.current) hudBar.current.style.transform = `scaleX(${p})`;
      if (timecode.current) timecode.current.textContent = `00:${String(Math.floor(p * FILM_SECONDS)).padStart(2, "0")}`;
      if (cue.current) cue.current.style.opacity = p < 0.03 ? "1" : "0";
      beats.forEach((b, i) => {
        const [a, e] = BEAT_WINDOWS[i];
        let o = 0;
        if (p >= a && p <= e) {
          o = Math.min(1, (p - a) / FADE, (e - p) / FADE);
          if (i === 0 && p < a + FADE) o = 1;
          if (i === BEAT_WINDOWS.length - 1) o = Math.min(1, (p - a) / FADE);
        }
        b.style.opacity = String(o);
        b.style.translate = `0 ${(1 - o) * 30}px`;
        b.style.pointerEvents = o > 0.5 ? "auto" : "none";
      });
      if (!cuboDropped && p >= BEAT_WINDOWS[4][0] && cubo.current && !prefersReducedMotion()) {
        cuboDropped = true;
        gsap.from(cubo.current, { y: -window.innerHeight * 0.7, rotation: -50, duration: 1.3, ease: "bounce.out" });
      }
    };

    window.addEventListener("resize", resize);
    resize();
    update(0);

    let cleanupScroll: () => void;
    if (prefersReducedMotion()) {
      const onScroll = () => {
        const el = section.current!;
        const r = el.getBoundingClientRect();
        update(Math.min(1, Math.max(0, -r.top / (el.offsetHeight - window.innerHeight))));
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();
      cleanupScroll = () => window.removeEventListener("scroll", onScroll);
    } else {
      const proxy = { p: 0 };
      const st = ScrollTrigger.create({
        trigger: section.current,
        start: "top top",
        end: "bottom bottom",
        scrub: true,
        onUpdate: (s) => {
          gsap.to(proxy, { p: s.progress, duration: 0.25, ease: "power1.out", overwrite: true, onUpdate: () => update(proxy.p) });
        },
      });
      cleanupScroll = () => st.kill();
    }

    return () => {
      clearTimeout(safety);
      window.removeEventListener("resize", resize);
      cleanupScroll();
      frames.forEach((im) => { im.onload = im.onerror = null; });
    };
  }, []);

  return (
    <section className="film" id="film" ref={section} aria-label="Film : le matcha versé sur la glace">
      <div className="stage">
        <canvas id="cv" ref={canvas} aria-hidden="true" />
        <div className="vign" />
        <div className="load" ref={loader}><div><b ref={pct}>0</b>chargement du film</div></div>

        <div className="beat b0">
          <span className="cap">icemat · Paris 11e</span>
          <h2 className="serif">le froid<br />commence ici.</h2>
        </div>
        <div className="beat b1">
          <span className="cap">01 · le lait</span>
          <h2 className="serif">d&apos;abord,<br /><em>le calme.</em></h2>
          <p>Du lait froid, de la glace taillée à la main. Rien ne bouge.</p>
        </div>
        <div className="beat b2">
          <span className="cap">02 · la chute</span>
          <h2 className="serif">puis le matcha<br /><em>tombe.</em></h2>
          <p>Fouetté à la minute, versé d&apos;un seul geste.</p>
        </div>
        <div className="beat b3">
          <span className="cap">03 · l&apos;éclosion</span>
          <h2 className="serif">et tout<br /><em>s&apos;ouvre.</em></h2>
          <p>Le vert d&apos;Uji dessine des nuages dans le lait. On le regarde avant de le boire.</p>
        </div>
        <div className="beat b4">
          <Wordmark as="h1" cubo ref={cubo} />
          <div className="row">
            <Btn href="#carte">Commander</Btn>
            <Btn href="#bar" variant="ghost">Venir au bar</Btn>
          </div>
        </div>

        <div className="cue" ref={cue}>Fais défiler<i /></div>
        <div className="hud" aria-hidden="true">
          <span ref={timecode}>00:00</span>
          <span className="prog"><i ref={hudBar} /></span>
          <span>00:{String(FILM_SECONDS).padStart(2, "0")}</span>
        </div>
      </div>
    </section>
  );
}
