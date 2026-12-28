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

  const paroleOminidi = ["anubi", "yeti", "golem", "magus", "knight", "ninja", "monk", "druid", "elf", "fairy", "orc", "troll", "witch", "wizard", "warrior", "spirit", "shadow", "human", "paladin", "samurai"];
  let ominidi = CATALOGO_CREATURE.filter((c) => {
    if (c.isOminide) return true;
    const n = (c.nome || "").toLowerCase();
    const el = (c.elemento || "").toLowerCase();
    return el === "ominide" || el === "magia" || paroleOminidi.some((p) => n.includes(p));
  });
  if (ominidi.length === 0) {
    ominidi = CATALOGO_CREATURE.filter((c, idx) => idx % 5 === 0);
  }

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
    return `<div style="display:flex; align-items:center; justify-content:space-between; background:#1e293b; padding:6px 8px; border-radius:8px; border:1px solid #facc15;">
      <span><img src="${b.img}" style="width:26px; height:26px; vertical-align:middle; margin-right:6px;"><strong>${b.nome}</strong> Lv.${p.livello}</span>
      <button type="button" onclick="spostaInDeposito(${idx})" style="background:#64748b; color:#fff; border:none; padding:3px 7px; border-radius:5px; cursor:pointer; font-size:0.78em;" data-ui>Deposita</button>
    </div>`;
  }).join("");

  const htmlDeposito = mioDeposito.length === 0
    ? `<p data-ui style="color:#94a3b8; font-size:0.82em;">Nessun pet nel deposito. Cattura nuovi pet oltre il 4&#176; posto!</p>`
    : mioDeposito.map((p, idx) => {
        const b = CATALOGO_CREATURE.find((c) => c.id === p.idBase) || CATALOGO_CREATURE.at(0);
        return `<div style="display:flex; align-items:center; justify-content:space-between; background:#1e293b; padding:6px 8px; border-radius:8px; border:1px solid #475569;">
          <span><img src="${b.img}" style="width:26px; height:26px; vertical-align:middle; margin-right:6px;"><strong>${b.nome}</strong> Lv.${p.livello}</span>
          <button type="button" onclick="spostaInSquadra(${idx})" style="background:#16a34a; color:#fff; border:none; padding:3px 7px; border-radius:5px; cursor:pointer; font-size:0.78em;" data-ui>In Squadra</button>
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
    <div style="width:680px; max-width:94vw; max-height:86vh; overflow-y:auto; background:#0f172a; border:2px solid #38bdf8; border-radius:16px; padding:18px; color:#f8fafc;">
      <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:10px; margin-bottom:12px;">
        <strong style="color:#38bdf8; font-size:1.1em;" data-ui>Gestione Squadra (Max 4) &amp; Collezione (${catturatiSet.size} / ${CATALOGO_CREATURE.length})</strong>
        <button type="button" onclick="document.getElementById('modale-deposito-pet').classList.add('nascosto')" style="background:#ef4444; color:#fff; border:none; border-radius:50%; width:26px; height:26px; cursor:pointer;">&#10006;</button>
      </div>
      <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px; margin-bottom:16px;">
        <div><h4 style="color:#facc15; margin-bottom:6px; font-size:0.9em;" data-ui>Squadra Attiva (${miaSquadra.length}/4)</h4><div style="display:flex; flex-direction:column; gap:6px;">${htmlSquadra}</div></div>
        <div><h4 style="color:#38bdf8; margin-bottom:6px; font-size:0.9em;" data-ui>Deposito Pet (${mioDeposito.length})</h4><div style="display:flex; flex-direction:column; gap:6px;">${htmlDeposito}</div></div>
      </div>
      <h4 style="color:#4ade80; margin-bottom:8px; font-size:0.95em;" data-ui>Miscritpedia Completa (77 Creature)</h4>
      <div style="display:grid; grid-template-columns:repeat(auto-fill, minmax(92px, 1fr)); gap:8px;">${htmlCatalogo}</div>
    </div>
  `;
  if (typeof applicaLinguaInterfaccia === "function") applicaLinguaInterfaccia();
}

