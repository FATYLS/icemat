import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="giant" aria-hidden="true"><Wordmark cubo /></div>
        <div className="legal"><span>© 2026 icemat · marque fictive, prix et adresse d&apos;exemple</span><span>Film et photos générés par IA</span></div>
      </div>
    </footer>
  );
}
