import Image from "next/image";
import { DRINKS, eur } from "@/lib/data";
import { AddButton } from "./AddButton";

export function Menu() {
  return (
    <section className="wrap" id="carte">
      <div className="head"><h2 className="serif">la carte</h2><span className="cap">Tout est servi sur glace</span></div>
      <div className="cards">
        {DRINKS.map((d) => (
          <article className="card" key={d.name}>
            <div className="ph"><Image src={`/img/${d.img}.jpg`} alt={d.name} fill sizes="(max-width:640px) 78vw, (max-width:1000px) 50vw, 25vw" /></div>
            <div className="ft">
              <div><h3>{d.name}</h3><p>{d.desc}</p></div>
              <span className="pr">{eur(d.price)}</span>
              <AddButton name={d.name} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
