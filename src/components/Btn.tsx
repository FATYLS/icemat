"use client";

import type { ReactNode } from "react";
import { useScrollTo } from "./SmoothScroll";

type Props = { href: string; children: ReactNode; variant?: "ghost" | "dark" };

/** Bouton pilule : le texte roule vers le haut au survol, la flèche pivote. */
export function Btn({ href, children, variant }: Props) {
  const scrollTo = useScrollTo();
  return (
    <a
      className={`btn${variant ? " " + variant : ""}`}
      href={href}
      onClick={(e) => {
        if (href.startsWith("#")) {
          e.preventDefault();
          scrollTo(href);
        }
      }}
    >
      <span className="t">
        <span>{children}</span>
        <span aria-hidden="true">{children}</span>
      </span>
      <svg aria-hidden="true"><use href="#arrow" /></svg>
    </a>
  );
}
