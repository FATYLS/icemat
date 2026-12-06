import Image from "next/image";
import { Btn } from "./Btn";

export function BarSection() {
  return (
    <section className="wrap barsec" id="bar">
      <div className="tl">
        <Image src="/img/bar.jpg" alt="Comptoir du bar en inox et bois clair, mur de carreaux verts" fill sizes="100vw" />
        <div className="in">
          <div>
            <h2 className="serif">au comptoir</h2>
            <div className="info"><div><b>12 rue Oberkampf</b>Paris 11e</div><div><b>Mardi au dimanche</b>9 h – 19 h</div></div>
          </div>
          <Btn href="#top">Revoir le film</Btn>
        </div>
      </div>
    </section>
  );
}
