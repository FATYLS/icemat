import { forwardRef } from "react";

type Props = { cubo?: boolean; className?: string; as?: "span" | "h1" };

/** Logo « icemat » : le point du i est un glaçon (petit carré, ou Cubo en grand). */
export const Wordmark = forwardRef<HTMLSpanElement, Props>(function Wordmark({ cubo = false, className = "", as = "span" }, cuboRef) {
  const Tag = as;
  return (
    <Tag className={`wm ${className}`} aria-label="icemat">
      <span aria-hidden="true">ı</span>
      {cubo ? (
        <span className="tit cb" ref={cuboRef} aria-hidden="true">
          <svg viewBox="0 0 120 130"><use href="#cubo" /></svg>
        </span>
      ) : (
        <span className="tit" aria-hidden="true" />
      )}
      <span aria-hidden="true">cemat</span>
    </Tag>
  );
});
