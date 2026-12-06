"use client";

import { Wordmark } from "./Wordmark";
import { useScrollTo } from "./SmoothScroll";

const LINKS: [string, string][] = [["#rituel", "Le rituel"], ["#carte", "La carte"], ["#boutique", "Boutique"], ["#bar", "Le bar"]];

export function Nav() {
  const scrollTo = useScrollTo();
  const go = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollTo(href);
  };
  return (
    <header className="nav">
      <div className="wrap">
        <a className="logo" href="#top" onClick={(e) => go(e, "#top")} aria-label="icemat, haut de page">
          <Wordmark />
        </a>
        <nav className="lk cap" aria-label="Navigation">
          {LINKS.map(([href, label]) => (
            <a key={href} href={href} onClick={(e) => go(e, href)}>{label}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
