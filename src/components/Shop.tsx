import Image from "next/image";
import { PRODUCTS, eur } from "@/lib/data";
import { AddButton } from "./AddButton";

export function Shop() {
  return (
    <section className="wrap shop" id="boutique">
      <div className="box">
        <div className="vis">
          <Image src="/img/tin.jpg" alt="Boîte de matcha posée sur un bloc de glace, une cuillère de poudre à côté" fill sizes="(max-width:1000px) 100vw, 55vw" />
          <span className="lab">Matcha de cérémonie · 30 g</span>
        </div>
        <div className="tx">
          <div>
            <span className="cap">la boutique</span>
            <h2 className="serif" style={{ marginTop: 14 }}>chez toi</h2>
            <p>La même poudre qu&apos;au bar, en petites boîtes pour qu&apos;elle reste fraîche. Et de quoi refaire le geste à la maison.</p>
          </div>
          <div id="prods">
            {PRODUCTS.map((p) => (
              <div className="prod" key={p.name}>
                <div className="th"><Image src={`/img/${p.img}.jpg`} alt="" fill sizes="72px" /></div>
                <div><h3>{p.name}</h3><p>{p.desc}</p></div>
                <span className="pr">{eur(p.price)}</span>
                <AddButton name={p.name} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
