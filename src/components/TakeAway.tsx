import Image from "next/image";

const STATS: [string, string][] = [["47 cl", "Verre réutilisable, paille inox"], ["−10 %", "À chaque retour du verre"], ["45 min", "Livré à vélo dans Paris, environ"]];

export function TakeAway() {
  return (
    <section className="wrap go" id="emporter">
      <div className="tl">
        <div className="ph"><Image src="/img/street.jpg" alt="Une main tient un verre de matcha glacé devant une façade haussmannienne" fill sizes="(max-width:1000px) 100vw, 50vw" /></div>
        <div className="tx">
          <div>
            <span className="cap" style={{ color: "var(--sage)" }}>à emporter</span>
            <h2 className="serif" style={{ marginTop: 14 }}>Paris,<br /><em>sur glace.</em></h2>
            <p>Ton verre icemat est consigné : rapporte-le et ta boisson suivante est à −10 %. Les glaçons voyagent à part pour que rien ne fonde.</p>
          </div>
          <div className="stats">{STATS.map(([b, s]) => <div key={b}><b>{b}</b><span>{s}</span></div>)}</div>
        </div>
      </div>
    </section>
  );
}
