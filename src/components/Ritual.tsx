import Image from "next/image";
import { RITUAL } from "@/lib/data";

/** Trois plans plein écran qui se recouvrent au scroll (position: sticky). */
export function Ritual() {
  return (
    <section className="rit" id="rituel" aria-label="Le rituel">
      {RITUAL.map((s) => (
        <article className="rp" key={s.n}>
          <Image src={`/img/${s.img}.jpg`} alt={s.alt} fill sizes="100vw" />
          <span className="num" aria-hidden="true">{s.n}</span>
          <div className="tx">
            <span className="cap">{s.label}</span>
            <h2 className="serif">{s.title}<br /><em>{s.accent}</em></h2>
            <p>{s.text}</p>
            <div className="chips">{s.chips.map((c) => <span key={c}>{c}</span>)}</div>
          </div>
        </article>
      ))}
    </section>
  );
}
