/* mappe_grafica.js - Mappa Illustrata Citta (Casette, Negozio, Quest) e Biomi */

const ELENCO_QUEST = [
  { id: "q1", titolo: "Esploratore del Bosco", obiettivo: "Cattura o sconfiggi 2 pet di tipo Natura", tipoReq: "Natura", target: 2, premio: 80 },
  { id: "q2", titolo: "Domatore delle Fiamme", obiettivo: "Cattura o sconfiggi 2 pet di tipo Fuoco", tipoReq: "Fuoco", target: 2, premio: 100 },
  { id: "q3", titolo: "Signore delle Maree", obiettivo: "Cattura o sconfiggi 3 pet di tipo Acqua", tipoReq: "Acqua", target: 3, premio: 120 },
  { id: "q4", titolo: "Guardiano dei Venti", obiettivo: "Cattura o sconfiggi 2 pet di tipo Vento", tipoReq: "Vento", target: 2, premio: 110 },
  { id: "q5", titolo: "Cacciatore dei Ghiacci", obiettivo: "Cattura o sconfiggi 3 pet di tipo Ghiaccio", tipoReq: "Ghiaccio", target: 3, premio: 130 },
  { id: "q6", titolo: "Nomade delle Dune", obiettivo: "Cattura o sconfiggi 3 pet di tipo Deserto", tipoReq: "Deserto", target: 3, premio: 130 }
];

let statoAvventura = JSON.parse(localStorage.getItem("alleanzaPetAvventura") || "null");
if (!statoAvventura || !statoAvventura.questAttiva || !statoAvventura.questAttiva.tipoReq) {
  statoAvventura = {
    monete: statoAvventura ? statoAvventura.monete : 100,
    pozioni: statoAvventura ? statoAvventura.pozioni : 2,
    superSfere: statoAvventura ? statoAvventura.superSfere : 1,
    questAttiva: { ...ELENCO_QUEST[0], progresso: 0 }
  };
  localStorage.setItem("alleanzaPetAvventura", JSON.stringify(statoAvventura));
}

function salvaAvventura() {
  localStorage.setItem("alleanzaPetAvventura", JSON.stringify(statoAvventura));
}

function apriCasaOminidi() {
  const pan = document.getElementById("pannello-citta-dettaglio");
  if (!pan) return;
  pan.classList.remove("nascosto");

  const nomiOminidi = [
    "anubi", "yeti", "alien gorilla", "ameonna", "arpia",
    "bogfoot", "abdou", "ayesha", "asha", "alden", "amrou"
  ];
  let ominidi = CATALOGO_CREATURE.filter((c) => {
    if (c.isOminide) return true;
    const n = (c.nome || "").toLowerCase();
    const el = (c.elemento || "").toLowerCase();
    return el === "ominide" || el === "magia" || nomiOminidi.some((p) => n.includes(p));
  });

  const listaHtml = ominidi.map((c) => `
    <div style="display:flex; align-items:center; justify-content:space-between; background:#1e293b; padding:6px 8px; border-radius:8px; border:1px solid #38bdf8;">
      <div style="display:flex; align-items:center; gap:8px;">
        <img src="${c.img}" alt="${c.nome}" style="width:34px; height:34px; object-fit:contain;">
        <div><strong>${c.nome}</strong><br><small style="color:#94a3b8;">${c.elemento} | HP ${c.hp}</small></div>
      </div>
      <button type="button" onclick="avviaIncontroOminide('${c.id}')" style="background:#0284c7; color:#fff; border:none; padding:5px 9px; border-radius:6px; cursor:pointer; font-weight:bold;" data-ui>Sfida</button>
    </div>
  `).join("");

  pan.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
      <strong data-ui style="color:#38bdf8;">Casa degli Ominidi (${ominidi.length})</strong>
      <button type="button" onclick="document.getElementById('pannello-citta-dettaglio').classList.add('nascosto')" style="background:#334155; color:#fff; border:none; border-radius:50%; width:24px; height:24px; cursor:pointer;">X</button>
    </div>
    <p data-ui style="font-size:0.8em; color:#cbd5e1; margin-bottom:8px;">Qui vivono solo pet ominidi e spiriti antichi:</p>
    <div style="max-height:220px; overflow-y:auto; display:flex; flex-direction:column; gap:6px;">${listaHtml}</div>
  `;
  if (typeof applicaLinguaInterfaccia === "function") applicaLinguaInterfaccia();
}

function renderMappaCittaIllustrata(contenitore) {
  contenitore.innerHTML = `
    <svg viewBox="0 0 800 500" preserveAspectRatio="none" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">
      <rect width="800" height="500" fill="#1e3a2f"/>
      <path d="M 0 250 L 800 250 M 400 0 L 400 500" stroke="#64748b" stroke-width="38" stroke-linecap="round"/>
      <path d="M 0 250 L 800 250 M 400 0 L 400 500" stroke="#94a3b8" stroke-width="30" stroke-dasharray="12 8"/>
      <circle cx="400" cy="250" r="105" fill="#475569" stroke="#cbd5e1" stroke-width="6"/>
      <circle cx="400" cy="250" r="24" fill="#0284c7" stroke="#bae6fd" stroke-width="4"/>
      <g transform="translate(80,60)"><rect x="10" y="30" width="70" height="50" rx="4" fill="#fef3c7" stroke="#92400e" stroke-width="2"/><polygon points="5,32 45,5 85,32" fill="#dc2626"/></g>
      <g transform="translate(620,65)"><rect x="10" y="30" width="75" height="52" rx="4" fill="#e0f2fe" stroke="#0369a1" stroke-width="2"/><polygon points="5,32 47,5 90,32" fill="#2563eb"/></g>
      <g transform="translate(90,355)"><rect x="10" y="30" width="70" height="48" rx="4" fill="#fce7f3" stroke="#9d174d" stroke-width="2"/><polygon points="5,32 45,6 85,32" fill="#db2777"/></g>
      <g transform="translate(615,355)"><rect x="10" y="30" width="75" height="48" rx="4" fill="#dcfce7" stroke="#166534" stroke-width="2"/><polygon points="5,32 47,6 90,32" fill="#16a34a"/></g>
    </svg>
    <div style="position:absolute; top:12px; left:12px; background:rgba(15,23,42,0.9); border:1px solid #facc15; padding:6px 12px; border-radius:10px; font-size:0.82em; z-index:25;">
      <strong style="color:#facc15;"><span data-ui>Monete</span>: <span id="ui-monete">${statoAvventura.monete}</span></strong> |
      <span><span data-ui>Pozioni</span>: <span id="ui-pozioni">${statoAvventura.pozioni}</span></span> |
      <span><span data-ui>Super Sfere</span>: <span id="ui-sfere">${statoAvventura.superSfere}</span></span>
    </div>
    <button type="button" id="btn-edificio-clinica" style="position:absolute; top:22%; left:50%; transform:translate(-50%,-50%); background:#16a34a; color:#fff; border:2px solid #bbf7d0; border-radius:12px; padding:8px 14px; font-weight:bold; cursor:pointer; z-index:25;">+ <span data-ui>Clinica Pet (Cura Gratis)</span></button>
    <button type="button" id="btn-edificio-negozio" style="position:absolute; top:50%; left:22%; transform:translate(-50%,-50%); background:#d97706; color:#fff; border:2px solid #fde68a; border-radius:12px; padding:8px 14px; font-weight:bold; cursor:pointer; z-index:25;"><span data-ui>Negozio Oggetti</span></button>
    <button type="button" id="btn-edificio-quest" style="position:absolute; top:50%; left:78%; transform:translate(-50%,-50%); background:#7c3aed; color:#fff; border:2px solid #ddd6fe; border-radius:12px; padding:8px 14px; font-weight:bold; cursor:pointer; z-index:25;"><span data-ui>Bacheca Quest</span></button>
    <button type="button" id="btn-edificio-ominidi" style="position:absolute; top:78%; left:81%; transform:translate(-50%,-50%); background:#0284c7; color:#fff; border:2px solid #bae6fd; border-radius:12px; padding:8px 14px; font-weight:bold; cursor:pointer; z-index:25;"><span data-ui>Casa degli Ominidi</span></button>
    <div id="pannello-citta-dettaglio" class="nascosto" style="position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); width:360px; max-width:92%; background:#0f172a; border:2px solid #38bdf8; border-radius:14px; padding:16px; z-index:40;"></div>
  `;

  document.getElementById("btn-edificio-ominidi").onclick = apriCasaOminidi;
  document.getElementById("btn-edificio-clinica").onclick = () => {
    miaSquadra.forEach((p) => { const b = CATALOGO_CREATURE.find((c) => c.id === p.idBase); if (b) p.hpAttuali = b.hp + (p.livello * 12); });
    salvaSquadra();
    aggiungiLogGioco("Squadra completamente curata alla Clinica Pet!");
  };
  document.getElementById("btn-edificio-negozio").onclick = () => {
    const pan = document.getElementById("pannello-citta-dettaglio");
    pan.classList.remove("nascosto");
    pan.innerHTML = `<div style="display:flex; justify-content:space-between; margin-bottom:10px;"><strong data-ui style="color:#facc15;">Negozio dell'Alleanza</strong><button type="button" onclick="document.getElementById('pannello-citta-dettaglio').classList.add('nascosto')" style="background:#334155; color:#fff; border:none; border-radius:50%; width:24px; height:24px; cursor:pointer;">X</button></div>
      <div style="display:flex; flex-direction:column; gap:8px; font-size:0.85em;">
        <div style="display:flex; justify-content:space-between; background:#1e293b; padding:8px; border-radius:8px;"><div><strong data-ui>Pozione Cura (+60 HP)</strong><br><small>30 Monete</small></div><button type="button" onclick="compraOggettoCitta('pozione', 30)" style="background:#16a34a; color:#fff; border:none; padding:5px 10px; border-radius:6px; cursor:pointer;" data-ui>Compra</button></div>
        <div style="display:flex; justify-content:space-between; background:#1e293b; padding:8px; border-radius:8px;"><div><strong data-ui>Super Sfera Cattura</strong><br><small>50 Monete</small></div><button type="button" onclick="compraOggettoCitta('sfera', 50)" style="background:#0284c7; color:#fff; border:none; padding:5px 10px; border-radius:6px; cursor:pointer;" data-ui>Compra</button></div>
      </div>`;
    if (typeof applicaLinguaInterfaccia === "function") applicaLinguaInterfaccia();
  };
  document.getElementById("btn-edificio-quest").onclick = () => {
    const q = statoAvventura.questAttiva;
    const pan = document.getElementById("pannello-citta-dettaglio");
    pan.classList.remove("nascosto");
    pan.innerHTML = `<div style="display:flex; justify-content:space-between; margin-bottom:10px;"><strong data-ui style="color:#c084fc;">Bacheca Missioni (Quest)</strong><button type="button" onclick="document.getElementById('pannello-citta-dettaglio').classList.add('nascosto')" style="background:#334155; color:#fff; border:none; border-radius:50%; width:24px; height:24px; cursor:pointer;">X</button></div>
      <div style="background:#1e293b; padding:10px; border-radius:8px; font-size:0.86em;"><strong data-ui style="color:#4ade80;">${q.titolo}</strong><p data-ui style="margin:6px 0;">${q.obiettivo}</p><p style="color:#facc15;">Progresso: ${q.progresso} / ${q.target} - Premio: ${q.premio} Monete</p>
      ${q.progresso >= q.target ? `<button type="button" onclick="riscattaPremioQuest()" style="margin-top:8px; width:100%; background:#16a34a; color:#fff; border:none; padding:7px; border-radius:6px; font-weight:bold; cursor:pointer;" data-ui>Riscatta Premio!</button>` : `<small data-ui style="color:#94a3b8;">Esplora le zone per completare la missione.</small>`}</div>`;
    if (typeof applicaLinguaInterfaccia === "function") applicaLinguaInterfaccia();
  };
}

function compraOggettoCitta(tipo, costo) {
  if (statoAvventura.monete < costo) {
    alert("Monete insufficienti!");
    return;
  }
  statoAvventura.monete -= costo;
  if (tipo === "pozione") statoAvventura.pozioni += 1;
  if (tipo === "sfera") statoAvventura.superSfere += 1;
  salvaAvventura();
  const elM = document.getElementById("ui-monete");
  const elP = document.getElementById("ui-pozioni");
  const elS = document.getElementById("ui-sfere");
  if (elM) elM.textContent = statoAvventura.monete;
  if (elP) elP.textContent = statoAvventura.pozioni;
  if (elS) elS.textContent = statoAvventura.superSfere;
  aggiungiLogGioco("Acquistato oggetto nel Negozio della Citta!");
}

function riscattaPremioQuest() {
  const q = statoAvventura.questAttiva;
  if (q.progresso < q.target) return;
  statoAvventura.monete += q.premio;
  const idxAttuale = ELENCO_QUEST.findIndex((item) => item.id === q.id);
  const prossima = ELENCO_QUEST[(idxAttuale + 1) % ELENCO_QUEST.length];
  statoAvventura.questAttiva = { ...prossima, progresso: 0 };
  salvaAvventura();
  aggiungiLogGioco("Quest completata! Ricevute +" + q.premio + " Monete! Nuova quest: " + prossima.titolo);
  cambiaZona("citta");
}

/* seconda parte */
function renderSfondoBioma(contenitore, idZona) {
  const quercia = (x, y, s = 1) => `
    <g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="4" cy="40" rx="38" ry="12" fill="rgba(0,0,0,0.38)"/>
      <path d="M -10 38 L -7 -6 L 7 -6 L 10 38 Z" fill="#451a03"/>
      <path d="M -3 38 L -2 -4 L 3 -4 L 4 38 Z" fill="#78350f"/>
      <circle cx="-24" cy="-20" r="25" fill="#052e16"/>
      <circle cx="24" cy="-18" r="24" fill="#14532d"/>
      <circle cx="-14" cy="-34" r="24" fill="#166534"/>
      <circle cx="14" cy="-32" r="23" fill="#15803d"/>
      <circle cx="0" cy="-42" r="26" fill="#16a34a"/>
      <circle cx="-8" cy="-48" r="14" fill="#4ade80" opacity="0.45"/>
    </g>`;

  const pino = (x, y, s = 1, neve = false) => `
    <g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="3" cy="40" rx="30" ry="9" fill="rgba(0,0,0,0.35)"/>
      <rect x="-6" y="8" width="12" height="32" fill="#451a03"/>
      <polygon points="0,-54 -36,16 36,16" fill="${neve ? "#0f766e" : "#052e16"}"/>
      <polygon points="0,-72 -28,-6 28,-6" fill="${neve ? "#0284c7" : "#14532d"}"/>
      <polygon points="0,-88 -20,-28 20,-28" fill="${neve ? "#38bdf8" : "#15803d"}"/>
      ${neve ? '<polygon points="0,-88 -12,-52 0,-58 12,-52" fill="#f8fafc"/>' : ''}
    </g>`;

  const cespuglio = (x, y, s = 1, fiori = true) => `
    <g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="0" cy="12" rx="28" ry="8" fill="rgba(0,0,0,0.32)"/>
      <circle cx="-16" cy="2" r="15" fill="#14532d"/>
      <circle cx="16" cy="3" r="14" fill="#166534"/>
      <circle cx="0" cy="-6" r="18" fill="#15803d"/>
      <circle cx="-5" cy="-10" r="11" fill="#22c55e" opacity="0.6"/>
      ${fiori ? '<circle cx="-11" cy="-3" r="3" fill="#f43f5e"/><circle cx="9" cy="1" r="3" fill="#facc15"/><circle cx="1" cy="-12" r="2.8" fill="#fb7185"/>' : ''}
    </g>`;

  const roccia = (x, y, s = 1, col = "#64748b", muschio = false) => `
    <g transform="translate(${x},${y}) scale(${s})">
      <ellipse cx="2" cy="16" rx="36" ry="10" fill="rgba(0,0,0,0.38)"/>
      <polygon points="-34,14 -22,-18 6,-24 28,-12 36,14" fill="${col}"/>
      <polygon points="-22,-18 6,-24 10,14 -34,14" fill="rgba(255,255,255,0.16)"/>
      <polygon points="6,-24 28,-12 36,14 10,14" fill="rgba(0,0,0,0.22)"/>
      ${muschio ? '<path d="M -22 -15 Q -4 -25 18 -14 Q 6 -6 -22 -15 Z" fill="#22c55e" opacity="0.85"/>' : ''}
    </g>`;

  const baseFiumeLaghetto = `
    <path d="M 0 580 Q 340 490 660 560 T 1400 470" fill="none" stroke="#0369a1" stroke-width="64" opacity="0.72"/>
    <path d="M 0 580 Q 340 490 660 560 T 1400 470" fill="none" stroke="#38bdf8" stroke-width="24" stroke-dasharray="30 18" opacity="0.55"/>
    <ellipse cx="980" cy="240" rx="140" ry="85" fill="#0369a1" stroke="#7dd3fc" stroke-width="5" opacity="0.85"/>
    <g transform="translate(1150, 120)">
      <path d="M 10 110 Q 10 15 85 15 Q 160 15 160 110 Z" fill="#1e293b" stroke="#64748b" stroke-width="5"/>
      <path d="M 42 110 Q 42 45 85 45 Q 128 45 128 110 Z" fill="#020617"/>
    </g>`;

  let svg = baseFiumeLaghetto;

  if (idZona === "bosco") {
    svg += `
      <ellipse cx="450" cy="360" rx="260" ry="150" fill="#15803d" opacity="0.35"/>
      <ellipse cx="1020" cy="650" rx="310" ry="170" fill="#166534" opacity="0.4"/>
      <path d="M 80 820 Q 360 660 560 540 T 1180 280" fill="none" stroke="#78350f" stroke-width="32" stroke-linecap="round" opacity="0.55"/>
      <rect x="495" y="515" width="52" height="72" rx="4" fill="#92400e" stroke="#451a03" stroke-width="3"/>
      ${quercia(120, 130, 1.3)} ${pino(250, 105, 1.15)} ${quercia(385, 165, 1.05)}
      ${pino(550, 125, 1.25)} ${quercia(715, 145, 1.2)} ${pino(855, 110, 1.0)}
      ${quercia(110, 410, 1.2)} ${pino(215, 680, 1.25)} ${quercia(410, 745, 1.35)}
      ${pino(675, 715, 1.2)} ${quercia(915, 675, 1.3)} ${pino(1135, 635, 1.35)}
      ${quercia(1295, 420, 1.15)} ${pino(1310, 760, 1.25)} ${quercia(880, 460, 1.05)}
      ${roccia(745, 315, 1.25, "#475569", true)} ${roccia(800, 334, 0.9, "#334155", true)}
      ${roccia(180, 510, 1.05, "#57534e", true)} ${roccia(1050, 440, 1.2, "#44403c", true)}
      ${cespuglio(445, 345, 1.25, true)} ${cespuglio(495, 362, 1.0, false)}
      ${cespuglio(305, 255, 1.05, true)} ${cespuglio(630, 245, 1.15, true)}
      ${cespuglio(150, 790, 1.2, false)} ${cespuglio(560, 790, 1.25, true)}
      ${cespuglio(825, 445, 1.05, true)} ${cespuglio(1210, 340, 1.15, true)}
    `;
  } else if (idZona === "vulcano") {
    svg = `
      <path d="M 0 580 Q 340 490 660 560 T 1400 470" fill="none" stroke="#450a0a" stroke-width="62"/>
      <path d="M 0 580 Q 340 490 660 560 T 1400 470" fill="none" stroke="#f97316" stroke-width="20" stroke-dasharray="36 16"/>
      <ellipse cx="980" cy="240" rx="135" ry="80" fill="#991b1b" stroke="#facc15" stroke-width="5"/>
      <polygon points="140,265 255,75 325,75 440,265" fill="#1c1917"/>
      <polygon points="255,75 325,75 308,125 272,125" fill="#ef4444"/>
      <polygon points="835,345 955,125 1025,125 1145,345" fill="#1c1917"/>
      <polygon points="955,125 1025,125 1008,175 972,175" fill="#ef4444"/>
      ${roccia(515, 220, 1.45, "#292524", false)} ${roccia(755, 315, 1.55, "#1c1917", false)}
      ${roccia(280, 720, 1.65, "#292524", false)} ${roccia(950, 710, 1.55, "#1c1917", false)}
      ${roccia(1220, 240, 1.45, "#292524", false)} ${roccia(455, 345, 1.25, "#44403c", false)}
    `;
  } else if (idZona === "ghiaccio") {
    svg += `
      <polygon points="130,265 250,65 370,265" fill="#bae6fd"/><polygon points="250,65 310,265 370,265" fill="#7dd3fc"/>
      <polygon points="550,245 670,55 790,245" fill="#e0f2fe"/><polygon points="670,55 730,245 790,245" fill="#bae6fd"/>
      <polygon points="230,785 350,605 470,785" fill="#bae6fd"/>
      <polygon points="870,765 1000,575 1130,765" fill="#e0f2fe"/>
      ${pino(160, 420, 1.15, true)} ${pino(1180, 650, 1.2, true)} ${pino(620, 730, 1.1, true)}
      ${roccia(755, 315, 1.35, "#38bdf8", false)} ${roccia(445, 345, 1.15, "#7dd3fc", false)}
    `;
  } else if (idZona === "deserto") {
    const cactus = (x, y, s = 1) => `
      <g transform="translate(${x},${y}) scale(${s})">
        <ellipse cx="0" cy="18" rx="22" ry="7" fill="rgba(0,0,0,0.3)"/>
        <rect x="-8" y="-50" width="16" height="68" rx="8" fill="#15803d"/>
        <path d="M -8 -20 L -26 -20 L -26 -42" stroke="#16a34a" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M 8 -10 L 26 -10 L 26 -32" stroke="#16a34a" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`;
    svg += `
      <path d="M 50 220 Q 260 140 480 220 T 920 210" fill="none" stroke="#f59e0b" stroke-width="45" opacity="0.35"/>
      <path d="M 120 750 Q 420 660 720 750 T 1320 730" fill="none" stroke="#f59e0b" stroke-width="55" opacity="0.35"/>
      ${cactus(220, 210, 1.2)} ${cactus(455, 345, 1.15)} ${cactus(650, 190, 1.0)}
      ${cactus(280, 720, 1.3)} ${cactus(890, 710, 1.25)} ${cactus(1260, 660, 1.15)}
      ${roccia(755, 315, 1.45, "#9a3412", false)} ${roccia(520, 740, 1.35, "#7c2d12", false)}
      ${roccia(1190, 230, 1.45, "#9a3412", false)}
    `;
  } else if (idZona === "mare" || idZona === "abissi") {
    const corallo = (x, y, col) => `
      <g transform="translate(${x},${y})">
        <path d="M 0 20 L 0 -18 M 0 -4 L -16 -22 M 0 -10 L 16 -24" stroke="${col}" stroke-width="8" stroke-linecap="round"/>
      </g>`;
    svg += `
      ${corallo(200, 340, "#f43f5e")} ${corallo(580, 230, "#f59e0b")} ${corallo(850, 680, "#ec4899")} ${corallo(1160, 450, "#a855f7")}
      ${roccia(240, 210, 1.4, "#334155", false)} ${roccia(455, 345, 1.2, "#475569", false)}
      ${roccia(755, 315, 1.5, "#1e293b", false)} ${roccia(320, 730, 1.6, "#334155", false)}
      ${roccia(960, 710, 1.5, "#1e293b", false)} ${roccia(1240, 230, 1.4, "#334155", false)}
    `;
  } else {
    const nuvola = (x, y, s = 1) => `
      <g transform="translate(${x},${y}) scale(${s})" opacity="0.82">
        <circle cx="-25" cy="5" r="22" fill="#f8fafc"/><circle cx="25" cy="5" r="22" fill="#f8fafc"/>
        <circle cx="0" cy="-8" r="28" fill="#ffffff"/><rect x="-25" y="5" width="50" height="22" fill="#f8fafc"/>
      </g>`;
    svg += `
      ${nuvola(220, 180, 1.3)} ${nuvola(640, 150, 1.2)} ${nuvola(320, 720, 1.4)} ${nuvola(940, 690, 1.3)}
      ${roccia(755, 315, 1.3, "#64748b", false)} ${cespuglio(455, 345, 1.2, true)}
    `;
  }

  contenitore.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 1400 900" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">${svg}</svg>`);
}

function vendiPet(daDove, indice) {
  const lista = daDove === "squadra" ? miaSquadra : mioDeposito;
  if (daDove === "squadra" && miaSquadra.length <= 1) {
    alert("Devi tenere almeno 1 pet in squadra!");
    return;
  }
  const pet = lista.at(indice);
  if (!pet) return;
  const base = CATALOGO_CREATURE.find((c) => c.id === pet.idBase) || CATALOGO_CREATURE.at(0);
  const prezzo = 20 + (pet.livello * 15);

  if (!confirm("Vuoi vendere " + base.nome + " (Lv." + pet.livello + ") per " + prezzo + " Monete?")) return;

  lista.splice(indice, 1);
  if (daDove === "squadra") salvaSquadra();
  else { salvaDeposito(); disegnaSquadra(); }

  statoAvventura.monete += prezzo;
  salvaAvventura();
  const elM = document.getElementById("ui-monete");
  if (elM) elM.textContent = statoAvventura.monete;

  aggiungiLogGioco("Venduto " + base.nome + " Lv." + pet.livello + " per +" + prezzo + " Monete!");
  apriDepositoEMiscritpedia();
}

function liberaPet(daDove, indice) {
  const lista = daDove === "squadra" ? miaSquadra : mioDeposito;
  if (daDove === "squadra" && miaSquadra.length <= 1) {
    alert("Devi tenere almeno 1 pet in squadra!");
    return;
  }
  const pet = lista.at(indice);
  if (!pet) return;
  const base = CATALOGO_CREATURE.find((c) => c.id === pet.idBase) || CATALOGO_CREATURE.at(0);

  if (!confirm("Vuoi liberare " + base.nome + " (Lv." + pet.livello + ") nella natura? (+10 XP al tuo Pet 1°)")) return;

  lista.splice(indice, 1);
  if (miaSquadra.length > 0) {
    miaSquadra.at(0).xp = (miaSquadra.at(0).xp || 0) + 10;
  }
  salvaSquadra();
  if (daDove !== "squadra") salvaDeposito();

  aggiungiLogGioco("Hai liberato " + base.nome + " nella natura! (+10 XP al Pet principale)");
  apriDepositoEMiscritpedia();
}

function apriDepositoEMiscritpedia() {
  let mod = document.getElementById("modale-deposito-pet");
  if (!mod) {
    mod = document.createElement("div");
    mod.id = "modale-deposito-pet";
    mod.style.cssText = "position:fixed; inset:0; background:rgba(0,0,0,0.78); display:flex; align-items:center; justify-content:center; z-index:1200;";
    document.body.appendChild(mod);
  }
  mod.classList.remove("nascosto");

  const catturatiSet = new Set([...miaSquadra, ...mioDeposito].map((p) => p.idBase));

  const htmlSquadra = miaSquadra.map((p, idx) => {
    const b = CATALOGO_CREATURE.find((c) => c.id === p.idBase) || CATALOGO_CREATURE.at(0);
    const prezzo = 20 + (p.livello * 15);
    return `<div style="display:flex; align-items:center; justify-content:space-between; background:#1e293b; padding:6px 8px; border-radius:8px; border:1px solid #facc15; gap:4px;">
      <span><img src="${b.img}" style="width:26px; height:26px; vertical-align:middle; margin-right:6px;"><strong>${b.nome}</strong> Lv.${p.livello}</span>
      <div style="display:flex; gap:3px;">
        <button type="button" onclick="spostaInDeposito(${idx})" style="background:#64748b; color:#fff; border:none; padding:3px 5px; border-radius:5px; cursor:pointer; font-size:0.72em;" data-ui>Deposita</button>
        <button type="button" onclick="vendiPet('squadra', ${idx})" style="background:#d97706; color:#fff; border:none; padding:3px 5px; border-radius:5px; cursor:pointer; font-size:0.72em;">Vendi (${prezzo})</button>
        <button type="button" onclick="liberaPet('squadra', ${idx})" style="background:#0284c7; color:#fff; border:none; padding:3px 5px; border-radius:5px; cursor:pointer; font-size:0.72em;">Libera</button>
      </div>
    </div>`;
  }).join("");

  const htmlDeposito = mioDeposito.length === 0
    ? `<p data-ui style="color:#94a3b8; font-size:0.82em;">Nessun pet nel deposito. Cattura nuovi pet oltre il 4° posto!</p>`
    : mioDeposito.map((p, idx) => {
        const b = CATALOGO_CREATURE.find((c) => c.id === p.idBase) || CATALOGO_CREATURE.at(0);
        const prezzo = 20 + (p.livello * 15);
        return `<div style="display:flex; align-items:center; justify-content:space-between; background:#1e293b; padding:6px 8px; border-radius:8px; border:1px solid #475569; gap:4px;">
          <span><img src="${b.img}" style="width:26px; height:26px; vertical-align:middle; margin-right:6px;"><strong>${b.nome}</strong> Lv.${p.livello}</span>
          <div style="display:flex; gap:3px;">
            <button type="button" onclick="spostaInSquadra(${idx})" style="background:#16a34a; color:#fff; border:none; padding:3px 5px; border-radius:5px; cursor:pointer; font-size:0.72em;" data-ui>Squadra</button>
            <button type="button" onclick="vendiPet('deposito', ${idx})" style="background:#d97706; color:#fff; border:none; padding:3px 5px; border-radius:5px; cursor:pointer; font-size:0.72em;">Vendi (${prezzo})</button>
            <button type="button" onclick="liberaPet('deposito', ${idx})" style="background:#0284c7; color:#fff; border:none; padding:3px 5px; border-radius:5px; cursor:pointer; font-size:0.72em;">Libera</button>
          </div>
        </div>`;
      }).join("");

  const htmlCatalogo = CATALOGO_CREATURE.map((c) => {
    const preso = catturatiSet.has(c.id);
    return `<div style="text-align:center; padding:6px; border-radius:8px; background:#1e293b; border:1px solid ${preso ? "#22c55e" : "#334155"}; opacity:${preso ? "1" : "0.38"};">
      <img src="${c.img}" style="width:38px; height:38px; object-fit:contain; filter:${preso ? "none" : "grayscale(100%)"};">
      <div style="font-size:0.74em; font-weight:bold; margin-top:2px;">${c.nome}</div>
      <div style="font-size:0.68em; color:#94a3b8;">${c.elemento}</div>
    </div>`;
  }).join("");

  mod.innerHTML = `
    <div style="width:760px; max-width:96vw; max-height:86vh; overflow-y:auto; background:#0f172a; border:2px solid #38bdf8; border-radius:16px; padding:18px; color:#f8fafc;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:10px; margin-bottom:12px;">
        <strong style="color:#38bdf8; font-size:1.05em;" data-ui>Gestione Squadra (Max 4) &amp; Collezione (${catturatiSet.size} / ${CATALOGO_CREATURE.length}) &bull; Monete: ${statoAvventura.monete}</strong>
        <button type="button" onclick="document.getElementById('modale-deposito-pet').classList.add('nascosto')" style="background:#ef4444; color:#fff; border:none; border-radius:50%; width:26px; height:26px; cursor:pointer;">X</button>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:16px;">
        <div><h4 style="color:#facc15; margin-bottom:6px; font-size:0.9em;" data-ui>Squadra Attiva (${miaSquadra.length}/4)</h4><div style="display:flex; flex-direction:column; gap:6px;">${htmlSquadra}</div></div>
        <div><h4 style="color:#38bdf8; margin-bottom:6px; font-size:0.9em;" data-ui>Deposito Pet (${mioDeposito.length})</h4><div style="display:flex; flex-direction:column; gap:6px;">${htmlDeposito}</div></div>
      </div>
      <h4 style="color:#4ade80; margin-bottom:8px; font-size:0.95em;" data-ui>Miscritpedia Completa (${CATALOGO_CREATURE.length} Creature)</h4>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(92px, 1fr)); gap:8px;">${htmlCatalogo}</div>
    </div>
  `;
  if (typeof applicaLinguaInterfaccia === "function") applicaLinguaInterfaccia();
}



