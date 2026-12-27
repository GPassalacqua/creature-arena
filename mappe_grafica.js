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
  let elementiSvg = "";
  if (idZona === "bosco") {
    elementiSvg = `
      <path d="M 40 460 Q 250 320 420 260 T 760 70" fill="none" stroke="#a16207" stroke-width="28" stroke-linecap="round" opacity="0.7"/>
      <rect x="135" y="135" width="14" height="30" fill="#78350f"/>
      <circle cx="142" cy="115" r="34" fill="#14532d"/><circle cx="165" cy="128" r="24" fill="#166534"/>
      <rect x="633" y="385" width="16" height="34" fill="#78350f"/>
      <circle cx="640" cy="365" r="38" fill="#14532d"/><circle cx="610" cy="382" r="24" fill="#15803d"/>
      <circle cx="240" cy="410" r="20" fill="#22c55e" opacity="0.65"/>
      <circle cx="530" cy="110" r="18" fill="#22c55e" opacity="0.65"/>
    `;
  } else if (idZona === "vulcano") {
    elementiSvg = `
      <path d="M 60 440 Q 320 350 450 230 T 750 80" fill="none" stroke="#450a0a" stroke-width="28" stroke-linecap="round"/>
      <polygon points="140,160 190,70 240,160" fill="#292524"/>
      <polygon points="580,410 640,310 700,410" fill="#292524"/>
      <circle cx="380" cy="120" r="24" fill="#f97316" opacity="0.6"/>
    `;
  } else if (idZona === "ghiaccio") {
    elementiSvg = `
      <path d="M 50 430 Q 280 300 460 250 T 750 90" fill="none" stroke="#bae6fd" stroke-width="24" stroke-linecap="round" opacity="0.5"/>
      <polygon points="150,150 180,75 210,150" fill="#e0f2fe" opacity="0.85"/>
      <polygon points="600,390 635,300 670,390" fill="#e0f2fe" opacity="0.85"/>
    `;
  } else if (idZona === "deserto") {
    elementiSvg = `
      <path d="M 0 380 Q 220 310 440 370 T 800 340 L 800 500 L 0 500 Z" fill="#b45309" opacity="0.55"/>
      <path d="M 60 440 Q 300 320 500 240 T 740 100" fill="none" stroke="#fde68a" stroke-width="20" stroke-linecap="round" opacity="0.45"/>
      <rect x="165" y="100" width="12" height="55" rx="5" fill="#15803d"/>
      <rect x="615" y="320" width="12" height="55" rx="5" fill="#15803d"/>
    `;
  } else {
    elementiSvg = `
      <path d="M 60 150 Q 180 120 300 150 T 540 150" fill="none" stroke="#ffffff" stroke-width="6" opacity="0.25" stroke-linecap="round"/>
      <path d="M 220 360 Q 360 330 500 360 T 740 360" fill="none" stroke="#ffffff" stroke-width="6" opacity="0.25" stroke-linecap="round"/>
    `;
  }

  contenitore.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 800 500" preserveAspectRatio="none" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">${elementiSvg}</svg>`);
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

