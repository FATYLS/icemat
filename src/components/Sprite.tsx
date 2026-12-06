/** Symboles SVG partagés : flèche, plus et Cubo, la mascotte glaçon. */
export function Sprite() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <symbol id="arrow" viewBox="0 0 24 24">
        <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </symbol>
      <symbol id="plus" viewBox="0 0 24 24">
        <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </symbol>
      <symbol id="cubo" viewBox="0 0 120 130">
        <ellipse cx="60" cy="124" rx="38" ry="5" fill="#000" opacity=".15" />
        <rect x="10" y="12" width="100" height="100" rx="28" fill="#fff" stroke="#121512" strokeWidth="4" />
        <path d="M14 82q46 26 92 0v4q0 22-24 22H38q-24 0-24-22z" fill="#cdeefa" />
        <path d="M28 36q8-12 26-12" stroke="#cdeefa" strokeWidth="8" strokeLinecap="round" fill="none" />
        <ellipse cx="45" cy="62" rx="6" ry="8" fill="#121512" />
        <ellipse cx="77" cy="62" rx="6" ry="8" fill="#121512" />
        <path d="M52 78q9 8 18 0" stroke="#121512" strokeWidth="4" strokeLinecap="round" fill="none" />
        <ellipse cx="33" cy="76" rx="7" ry="4.5" fill="#f4b7aa" />
        <ellipse cx="89" cy="76" rx="7" ry="4.5" fill="#f4b7aa" />
      </symbol>
    </svg>
  );
}
