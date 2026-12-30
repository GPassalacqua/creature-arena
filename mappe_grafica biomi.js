function renderSfondoBioma(contenitore, idZona) {
  const quercia = (x, y, s = 1) => `
    <g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="0" cy="36" rx="34" ry="10" fill="rgba(0,0,0,0.32)"/>
      <rect x="-8" y="-4" width="16" height="40" rx="4" fill="#5c2d16"/>
      <circle cx="-22" cy="-22" r="24" fill="#14532d"/>
      <circle cx="22" cy="-18" r="22" fill="#166534"/>
      <circle cx="0" cy="-34" r="28" fill="#15803d"/>
      <circle cx="-8" cy="-40" r="13" fill="#22c55e" opacity="0.45"/>
    </g>`;

  const pino = (x, y, s = 1) => `
    <g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="0" cy="38" rx="28" ry="8" fill="rgba(0,0,0,0.3)"/>
      <rect x="-6" y="10" width="12" height="28" fill="#451a03"/>
      <polygon points="0,-52 -32,14 32,14" fill="#14532d"/>
      <polygon points="0,-68 -26,-8 26,-8" fill="#166534"/>
      <polygon points="0,-82 -18,-30 18,-30" fill="#15803d"/>
    </g>`;

  const cespuglio = (x, y, s = 1, bacche = false) => `
    <g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="0" cy="10" rx="26" ry="7" fill="rgba(0,0,0,0.28)"/>
      <circle cx="-15" cy="0" r="14" fill="#166534"/>
      <circle cx="15" cy="2" r="13" fill="#15803d"/>
      <circle cx="0" cy="-6" r="16" fill="#22c55e"/>
      ${bacche ? '<circle cx="-8" cy="-4" r="2.8" fill="#ef4444"/><circle cx="7" cy="1" r="2.8" fill="#ef4444"/><circle cx="0" cy="-11" r="2.8" fill="#facc15"/>' : ''}
    </g>`;

  const roccia = (x, y, s = 1, col = "#64748b", muschio = false) => `
    <g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="0" cy="15" rx="34" ry="9" fill="rgba(0,0,0,0.35)"/>
      <polygon points="-32,12 -20,-16 4,-22 26,-10 34,12" fill="${col}"/>
      <polygon points="-20,-16 4,-22 8,12 -32,12" fill="rgba(255,255,255,0.14)"/>
      ${muschio ? '<path d="M -20 -14 Q -4 -23 16 -14 Q 6 -7 -20 -14 Z" fill="#4ade80" opacity="0.8"/>' : ''}
    </g>`;

  const baseFiumeLaghetto = `
    <path d="M 0 580 Q 340 490 660 560 T 1400 470" fill="none" stroke="#0284c7" stroke-width="58" opacity="0.65"/>
    <path d="M 0 580 Q 340 490 660 560 T 1400 470" fill="none" stroke="#7dd3fc" stroke-width="18" stroke-dasharray="28 18" opacity="0.55"/>
    <ellipse cx="980" cy="240" rx="135" ry="82" fill="#0369a1" stroke="#38bdf8" stroke-width="5" opacity="0.82"/>
    <g transform="translate(1150, 120)">
      <path d="M 10 110 Q 10 15 85 15 Q 160 15 160 110 Z" fill="#1e293b" stroke="#64748b" stroke-width="5"/>
      <path d="M 42 110 Q 42 45 85 45 Q 128 45 128 110 Z" fill="#020617"/>
    </g>`;

  let elementiSvg = baseFiumeLaghetto;

  if (idZona === "bosco") {
    elementiSvg += `
      <path d="M 80 820 Q 360 660 560 540 T 1180 280" fill="none" stroke="#78350f" stroke-width="34" stroke-linecap="round" opacity="0.45"/>
      <rect x="495" y="515" width="52" height="72" rx="4" fill="#78350f" stroke="#451a03" stroke-width="3"/>
      ${quercia(140, 140, 1.25)} ${pino(260, 110, 1.1)} ${quercia(380, 175, 1.0)}
      ${pino(560, 130, 1.2)} ${quercia(720, 150, 1.15)} ${pino(850, 110, 0.95)}
      ${quercia(120, 410, 1.15)} ${pino(220, 690, 1.2)} ${quercia(410, 740, 1.3)}
      ${pino(680, 720, 1.15)} ${quercia(920, 680, 1.25)} ${pino(1140, 640, 1.3)}
      ${quercia(1290, 420, 1.1)} ${pino(1310, 760, 1.2)}
      ${roccia(745, 315, 1.2, "#475569", true)} ${roccia(795, 332, 0.85, "#334155", true)}
      ${roccia(180, 510, 1.0, "#57534e", true)} ${roccia(1050, 440, 1.15, "#44403c", true)}
      ${cespuglio(445, 345, 1.2, true)} ${cespuglio(490, 360, 0.95, false)}
      ${cespuglio(310, 260, 1.0, true)} ${cespuglio(630, 250, 1.1, true)}
      ${cespuglio(150, 790, 1.15, false)} ${cespuglio(560, 790, 1.2, true)}
      ${cespuglio(830, 440, 1.0, true)} ${cespuglio(1210, 340, 1.1, true)}
    `;
  } else if (idZona === "vulcano") {
    elementiSvg = `
      <path d="M 0 580 Q 340 490 660 560 T 1400 470" fill="none" stroke="#450a0a" stroke-width="58"/>
      <path d="M 0 580 Q 340 490 660 560 T 1400 470" fill="none" stroke="#f97316" stroke-width="18" stroke-dasharray="34 18"/>
      <polygon points="150,260 260,80 320,80 430,260" fill="#1c1917"/>
      <polygon points="260,80 320,80 305,120 275,120" fill="#ef4444"/>
      <polygon points="840,340 960,130 1020,130 1140,340" fill="#1c1917"/>
      <polygon points="960,130 1020,130 1005,175 975,175" fill="#ef4444"/>
      ${roccia(520, 220, 1.4, "#292524", false)} ${roccia(755, 315, 1.5, "#1c1917", false)}
      ${roccia(280, 720, 1.6, "#292524", false)} ${roccia(950, 710, 1.5, "#1c1917", false)}
      ${roccia(1220, 240, 1.4, "#292524", false)}
    `;
  } else if (idZona === "ghiaccio") {
    elementiSvg += `
      <polygon points="140,260 250,70 360,260" fill="#bae6fd"/><polygon points="250,70 305,260 360,260" fill="#7dd3fc"/>
      <polygon points="560,240 670,60 780,240" fill="#e0f2fe"/><polygon points="670,60 725,240 780,240" fill="#bae6fd"/>
      <polygon points="240,780 350,610 460,780" fill="#bae6fd"/>
      <polygon points="880,760 1000,580 1120,760" fill="#e0f2fe"/>
      ${roccia(755, 315, 1.3, "#38bdf8", false)} ${roccia(445, 345, 1.1, "#7dd3fc", false)}
    `;
  } else if (idZona === "deserto") {
    const cactus = (x, y, s = 1) => `
      <g transform="translate(${x},${y}) scale(${s})">
        <rect x="-8" y="-50" width="16" height="68" rx="8" fill="#15803d"/>
        <path d="M -8 -20 L -26 -20 L -26 -42" stroke="#16a34a" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 8 -10 L 26 -10 L 26 -32" stroke="#16a34a" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`;
    elementiSvg += `
      ${cactus(220, 210, 1.15)} ${cactus(455, 345, 1.1)} ${cactus(650, 190, 0.95)}
      ${cactus(280, 720, 1.25)} ${cactus(890, 710, 1.2)} ${cactus(1260, 660, 1.1)}
      ${roccia(755, 315, 1.4, "#9a3412", false)} ${roccia(520, 740, 1.3, "#7c2d12", false)}
      ${roccia(1190, 230, 1.4, "#9a3412", false)}
    `;
  } else if (idZona === "mare" || idZona === "abissi") {
    elementiSvg += `
      ${roccia(240, 210, 1.4, "#334155", false)} ${roccia(455, 345, 1.2, "#475569", false)}
      ${roccia(755, 315, 1.5, "#1e293b", false)} ${roccia(320, 730, 1.6, "#334155", false)}
      ${roccia(960, 710, 1.5, "#1e293b", false)} ${roccia(1240, 230, 1.4, "#334155", false)}
    `;
  } else {
    elementiSvg += `
      ${quercia(220, 200, 1.1)} ${quercia(640, 190, 1.0)} ${quercia(320, 730, 1.15)} ${quercia(940, 700, 1.1)}
      ${roccia(755, 315, 1.3, "#64748b", false)} ${cespuglio(455, 345, 1.2, false)}
    `;
  }

  contenitore.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 1400 900" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">${elementiSvg}</svg>`);
}