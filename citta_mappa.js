/* citta_mappa.js - Gestione Piazza Citta, Zone di Caccia, Donazioni, Amici Online e Squadra */
let zonaCorrente = "citta";
let miaSquadra = JSON.parse(localStorage.getItem("alleanzaPetSquadra") || "null");

if (!Array.isArray(miaSquadra) || miaSquadra.length === 0) {
  miaSquadra = [{ uid: Date.now(), idBase: "c05", livello: 1, xp: 0, hpAttuali: 95 }];
  localStorage.setItem("alleanzaPetSquadra", JSON.stringify(miaSquadra));
}

/* LISTA AMICI ONLINE (Salvata in localStorage per ricordare i nuovi amici aggiunti) */
let amiciOnline = JSON.parse(localStorage.getItem("alleanzaPetAmici") || "null");
if (!Array.isArray(amiciOnline)) {
  amiciOnline = [
    { nome: "Marco_99", zonaId: "citta", zona: "Piazza Citta", petPrincipale: "Acid Ant" },
    { nome: "Elena_IT", zonaId: "bosco", zona: "Bosco Antico", petPrincipale: "Beetle Bull" },
    { nome: "AlexTrade", zonaId: "mare", zona: "Distesa Marina", petPrincipale: "Asticello" }
  ];
  localStorage.setItem("alleanzaPetAmici", JSON.stringify(amiciOnline));
}

/* GIOCATORI PRESENTI NELLE VARIE ZONE (Amici + Sconosciuti) */
const GIOCATORI_NEL_MONDO = [
  { nome: "Marco_99", zonaId: "citta", petPrincipale: "Acid Ant", x: 24, y: 68 },
  { nome: "Luca92", zonaId: "citta", petPrincipale: "Fai", x: 76, y: 65 },
  { nome: "Elena_IT", zonaId: "bosco", petPrincipale: "Beetle Bull", x: 35, y: 58 },
  { nome: "DarkHunter", zonaId: "bosco", petPrincipale: "Burmese", x: 78, y: 62 },
  { nome: "AlexTrade", zonaId: "mare", petPrincipale: "Asticello", x: 28, y: 60 },
  { nome: "Sara_Fire", zonaId: "vulcano", petPrincipale: "Abdou", x: 45, y: 55 },
  { nome: "FrostKing", zonaId: "ghiaccio", petPrincipale: "Blue Wolf", x: 60, y: 65 },
  { nome: "SabbiaNera", zonaId: "deserto", petPrincipale: "Anubi", x: 32, y: 52 },
  { nome: "SkyWalker", zonaId: "cielo", petPrincipale: "Kosmos", x: 65, y: 58 },
  { nome: "AbissoBlu", zonaId: "abissi", petPrincipale: "BorGullet", x: 42, y: 62 }
];

function aggiungiNuovoAmico(nomeGiocatore, zonaId, petPrincipale) {
  if (amiciOnline.some((a) => a.nome === nomeGiocatore)) return;
  const infoZona = ZONE_GIOCO.find((z) => z.id === zonaId);
  amiciOnline.push({
    nome: nomeGiocatore,
    zonaId: zonaId,
    zona: infoZona ? infoZona.nome : "In giro",
    petPrincipale: petPrincipale
  });
  localStorage.setItem("alleanzaPetAmici", JSON.stringify(amiciOnline));
  disegnaAmiciOnline();
  cambiaZona(zonaCorrente);
  aggiungiLogGioco("Hai aggiunto " + nomeGiocatore + " agli Amici Online!");
}

function disegnaGiocatoriSuMappa(contenitore, idZona) {
  const presenti = GIOCATORI_NEL_MONDO.filter((g) => g.zonaId === idZona);
  presenti.forEach((g) => {
    const isAmico = amiciOnline.some((a) => a.nome === g.nome);
    const el = document.createElement("div");
    el.className = "giocatore-mappa " + (isAmico ? "amico" : "sconosciuto");
    el.style.left = g.x + "%";
    el.style.top = g.y + "%";

    const iniziale = g.nome.charAt(0).toUpperCase();
    const stella = isAmico ? "&#9733; " : "";
    const azioneHtml = isAmico
      ? `<button type="button" class="btn-mappa-azione btn-mappa-chat" onclick="apriChatConAmico('${g.nome}')">Chat</button>`
      : `<button type="button" class="btn-mappa-azione btn-mappa-aggiungi" onclick="aggiungiNuovoAmico('${g.nome}', '${g.zonaId}', '${g.petPrincipale}')">+ Amico</button>`;

    el.innerHTML = `
      <div class="avatar-cerchio">${iniziale}</div>
      <div>
        <div class="nome-giocatore">${stella}${g.nome}</div>
        <small style="color:#94a3b8; font-size:0.75em;">Pet: ${g.petPrincipale}</small>
      </div>
      ${azioneHtml}
    `;
    contenitore.appendChild(el);
  });
}

function disegnaAmiciOnline() {
  const box = document.getElementById("lista-amici-online");
  if (!box) return;
  box.innerHTML = "";

  if (amiciOnline.length === 0) {
    box.innerHTML = "<div style='color:#94a3b8; font-size:0.8em; padding:6px;'>Nessun amico online al momento.</div>";
    return;
  }

  amiciOnline.forEach((amico) => {
    const item = document.createElement("div");
    item.className = "amico-item";
    item.innerHTML = `
      <div class="amico-info">
        <span class="stato-online" title="Online"></span>
        <div>
          <strong>${amico.nome}</strong>
          <span class="amico-zona">${amico.zona} &bull; ${amico.petPrincipale}</span>
        </div>
      </div>
      <button type="button" class="btn-zona" style="padding:3px 7px; font-size:0.75em;" onclick="apriChatConAmico('${amico.nome}')">Chat</button>
    `;
    box.appendChild(item);
  });
}

function apriChatConAmico(nomeAmico) {
  const finestra = document.getElementById("finestra-smartphone");
  const btnApri = document.getElementById("btn-apri-chat");
  const frameChat = document.getElementById("frame-chat");

  if (finestra && finestra.classList.contains("nascosto")) {
    if (frameChat && !frameChat.src && typeof URL_CHAT_RENDER !== "undefined") {
      frameChat.src = URL_CHAT_RENDER;
    }
    finestra.classList.remove("nascosto");
    if (btnApri) btnApri.innerHTML = "&#128172; Chiudi Chat";
  }
  aggiungiLogGioco("Apertura chat per negoziare con " + nomeAmico + ".");
}

function salvaSquadra() {
  localStorage.setItem("alleanzaPetSquadra", JSON.stringify(miaSquadra));
  disegnaSquadra();
}

function aggiungiLogGioco(testo) {
  const box = document.getElementById("log-eventi-gioco");
  if (!box) return;
  const p = document.createElement("div");
  p.setAttribute("data-ui", "");
  p.style.marginBottom = "4px";
  p.textContent = "> " + testo;
  box.prepend(p);
  if (typeof applicaLinguaInterfaccia === "function") applicaLinguaInterfaccia();
}

function inizializzaBarraDonazioni() {
  const box = document.getElementById("barra-donazioni");
  if (!box || typeof ENTI_DONAZIONE === "undefined") return;
  box.innerHTML = "";
  ENTI_DONAZIONE.forEach((e) => {
    const btn = document.createElement("button");
    btn.className = "btn-dona";
    btn.style.backgroundColor = e.colore;
    btn.textContent = e.titolo + " (" + e.ente + ")";
    btn.onclick = () => apriDonazione(e.dominio);
    box.appendChild(btn);
  });
}

function disegnaBarraZone() {
  const nav = document.getElementById("barra-zone");
  if (!nav) return;
  nav.innerHTML = "";
  ZONE_GIOCO.forEach((z) => {
    const btn = document.createElement("button");
    btn.className = "btn-zona" + (z.id === zonaCorrente ? " attiva" : "");
    btn.textContent = z.nome;
    btn.style.background = z.sfondo;
    if (z.id === zonaCorrente) {
      btn.style.border = "2px solid #facc15";
      btn.style.boxShadow = "0 0 8px rgba(250, 204, 21, 0.6)";
    }
    btn.onclick = () => cambiaZona(z.id);
    nav.appendChild(btn);
  });

  const btnGuida = document.createElement("button");
  btnGuida.type = "button";
  btnGuida.className = "btn-guida-barra";
  btnGuida.innerHTML = '&#128214; <span data-ui>Guida</span>';
  btnGuida.onclick = () => {
    const vecchio = Array.from(document.querySelectorAll("button")).find(
      (b) => b !== btnGuida && b.textContent.includes("Guida")
    );
    if (vecchio) vecchio.click();
  };
  nav.appendChild(btnGuida);
}

let posEsploratore = { x: 220, y: 240 };

function cambiaZona(idZona) {
  zonaCorrente = idZona;
  document.getElementById("vista-battaglia").classList.add("nascosto");
  document.getElementById("vista-scambio").classList.add("nascosto");
  const mappa = document.getElementById("vista-mappa");
  mappa.classList.remove("nascosto");
  disegnaBarraZone();

  const dati = ZONE_GIOCO.find((z) => z.id === idZona) || ZONE_GIOCO.at(0);
  const badgeZona = document.getElementById("badge-zona");
  badgeZona.textContent = dati.nome;
  badgeZona.setAttribute("data-ui", "");
  mappa.style.background = dati.sfondo;
  mappa.innerHTML = "";

  if (idZona === "citta") {
    mappa.style.overflow = "hidden";
    renderMappaCittaIllustrata(mappa);
    disegnaGiocatoriSuMappa(mappa, idZona);
    if (typeof applicaLinguaInterfaccia === "function") applicaLinguaInterfaccia();
    return;
  }

  mappa.style.overflow = "auto";
  const mondo = document.createElement("div");
  mondo.id = "mondo-esplorabile";
  mondo.style.cssText = "position:relative; width:1400px; height:900px; background:" + dati.sfondo + "; cursor:crosshair; user-select:none;";

  mondo.innerHTML = `
    <svg viewBox="0 0 1400 900" style="position:absolute; inset:0; width:100%; height:100%; pointer-events:none;">
      <path d="M 0 580 Q 340 490 660 560 T 1400 470" fill="none" stroke="#0284c7" stroke-width="58" opacity="0.65"/>
      <path d="M 0 580 Q 340 490 660 560 T 1400 470" fill="none" stroke="#7dd3fc" stroke-width="18" stroke-dasharray="28 18" opacity="0.55"/>
      <ellipse cx="980" cy="240" rx="135" ry="82" fill="#0369a1" stroke="#38bdf8" stroke-width="5" opacity="0.82"/>
      <g transform="translate(260,150)"><rect x="22" y="45" width="16" height="36" fill="#78350f"/><circle cx="30" cy="30" r="38" fill="#14532d"/><circle cx="54" cy="40" r="26" fill="#166534"/></g>
      <g transform="translate(560,190)"><rect x="22" y="45" width="16" height="36" fill="#78350f"/><circle cx="30" cy="30" r="42" fill="#14532d"/><circle cx="8" cy="42" r="24" fill="#15803d"/></g>
      <circle cx="440" cy="350" r="24" fill="#15803d"/><circle cx="465" cy="356" r="19" fill="#22c55e"/>
      <polygon points="710,330 745,275 790,285 815,335 760,348" fill="#475569" stroke="#94a3b8" stroke-width="3"/>
      <g transform="translate(1150, 120)">
        <path d="M 10 110 Q 10 15 85 15 Q 160 15 160 110 Z" fill="#1e293b" stroke="#64748b" stroke-width="5"/>
        <path d="M 42 110 Q 42 45 85 45 Q 128 45 128 110 Z" fill="#020617"/>
      </g>
    </svg>
  `;

  const luoghi = [
    { nome: (dati.punti && dati.punti.at(0)) || "Cespuglio Fitto", x: 455, y: 345, colore: "#16a34a" },
    { nome: (dati.punti && dati.punti.at(1)) || "Albero Antico", x: 290, y: 185, colore: "#15803d" },
    { nome: "Rocce Muschiate", x: 755, y: 315, colore: "#475569" },
    { nome: "Laghetto Cristallino", x: 980, y: 240, colore: "#0284c7" },
    { nome: "Riva del Fiume", x: 520, y: 555, colore: "#0369a1" },
    { nome: (dati.punti && dati.punti.at(2)) || "Caverna Oscura", x: 1235, y: 205, colore: "#7c3aed" }
  ];

  luoghi.forEach((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "punto-caccia";
    btn.setAttribute("data-ui", "");
    btn.style.cssText = `position:absolute; left:${p.x}px; top:${p.y}px; transform:translate(-50%,-50%); background:${p.colore}; color:#fff; border:2px solid #facc15; padding:6px 12px; border-radius:12px; font-weight:bold; cursor:pointer; box-shadow:0 4px 12px rgba(0,0,0,0.55); z-index:12;`;
    btn.textContent = p.nome;
    btn.onclick = (e) => {
      e.stopPropagation();
      muoviEsploratoreVerso(p.x, p.y, () => avviaIncontroSelvatico(idZona, p.nome));
    };
    mondo.appendChild(btn);
  });

  const pedina = document.createElement("div");
  pedina.id = "pedina-esploratore";
  pedina.style.cssText = `position:absolute; left:${posEsploratore.x}px; top:${posEsploratore.y}px; transform:translate(-50%,-50%); width:34px; height:34px; border-radius:50%; background:#facc15; color:#0f172a; border:3px solid #fff; font-weight:bold; display:flex; align-items:center; justify-content:center; box-shadow:0 4px 12px rgba(0,0,0,0.7); transition:left 0.45s ease, top 0.45s ease; z-index:20; pointer-events:none;`;
  pedina.textContent = "TU";
  mondo.appendChild(pedina);

  mondo.onclick = (e) => {
    const rect = mondo.getBoundingClientRect();
    const nx = Math.max(30, Math.min(1370, Math.round(e.clientX - rect.left)));
    const ny = Math.max(30, Math.min(870, Math.round(e.clientY - rect.top)));
    muoviEsploratoreVerso(nx, ny, null);
  };

  mappa.appendChild(mondo);
  disegnaGiocatoriSuMappa(mondo, idZona);
  if (typeof applicaLinguaInterfaccia === "function") applicaLinguaInterfaccia();
}

function muoviEsploratoreVerso(nx, ny, callbackArrivo) {
  posEsploratore = { x: nx, y: ny };
  const pedina = document.getElementById("pedina-esploratore");
  const mappa = document.getElementById("vista-mappa");
  if (pedina) { pedina.style.left = nx + "px"; pedina.style.top = ny + "px"; }
  if (mappa) {
    mappa.scrollTo({ left: Math.max(0, nx - mappa.clientWidth / 2), top: Math.max(0, ny - mappa.clientHeight / 2), behavior: "smooth" });
  }
  if (typeof callbackArrivo === "function") setTimeout(callbackArrivo, 480);
}

function calcolaStadio(livello) {
  if (livello >= 15) return STADI_EVOLUZIONE.at(3);
  if (livello >= 10) return STADI_EVOLUZIONE.at(2);
  if (livello >= 5) return STADI_EVOLUZIONE.at(1);
  return STADI_EVOLUZIONE.at(0);
}

let mioDeposito = JSON.parse(localStorage.getItem("alleanzaPetDeposito") || "[]");

function salvaDeposito() {
  localStorage.setItem("alleanzaPetDeposito", JSON.stringify(mioDeposito));
}

function impostaPetAttivo(indice) {
  if (indice <= 0 || indice >= miaSquadra.length) return;
  const scelto = miaSquadra.splice(indice, 1)[0];
  miaSquadra.unshift(scelto);
  salvaSquadra();

  const base = CATALOGO_CREATURE.find((c) => c.id === scelto.idBase);
  if (base) aggiungiLogGioco(base.nome + " ora e il tuo Pet principale!");

  // AGGIUNGI QUESTE 4 RIGHE QUI:
  const boxBattaglia = document.getElementById("vista-battaglia");
  if (boxBattaglia && !boxBattaglia.classList.contains("nascosto") && typeof renderSchermoBattaglia === "function") {
    renderSchermoBattaglia("Hai mandato in campo " + (base ? base.nome : "il nuovo Pet") + "!");
  }
}

function spostaInDeposito(indice) {
  if (miaSquadra.length <= 1) {
    alert("Devi tenere almeno 1 pet in squadra!");
    return;
  }
  const rimosso = miaSquadra.splice(indice, 1)[0];
  mioDeposito.push(rimosso);
  salvaSquadra();
  salvaDeposito();
  apriDepositoEMiscritpedia();
}

function spostaInSquadra(indiceDep) {
  if (miaSquadra.length >= 4) {
    alert("La squadra attiva e piena (max 4 pet)! Sposta prima un pet nel Deposito.");
    return;
  }
  const recuperato = mioDeposito.splice(indiceDep, 1)[0];
  miaSquadra.push(recuperato);
  salvaSquadra();
  salvaDeposito();
  apriDepositoEMiscritpedia();
}

function disegnaSquadra() {
  const slot = document.getElementById("slot-squadra");
  if (!slot) return;
  slot.innerHTML = "";

  miaSquadra.forEach((p, idx) => {
    const base = CATALOGO_CREATURE.find((c) => c.id === p.idBase) || CATALOGO_CREATURE.at(0);
    const st = calcolaStadio(p.livello);
    const isAttivo = idx === 0;
    const card = document.createElement("div");
    card.className = "card-pet-mini";
    card.style.cursor = "pointer";
    card.style.borderColor = isAttivo ? "#facc15" : st.bordo;
    card.style.boxShadow = isAttivo ? "0 0 10px rgba(250, 204, 21, 0.45)" : "none";
    card.title = isAttivo ? "Pet Attivo in battaglia" : "Clicca per renderlo il Pet Attivo";
    card.onclick = () => impostaPetAttivo(idx);

    const badgeAttivo = isAttivo ? `<span style="background:#facc15; color:#0f172a; padding:1px 5px; border-radius:4px; font-size:0.75em; font-weight:bold; margin-left:4px;">1&#176;</span>` : "";
    card.innerHTML = `<img src="${base.img}" alt="${base.nome}" style="width:34px; height:34px; object-fit:contain; transform:scale(${st.scala});">`
      + `<div><strong>${base.nome}</strong> Lv.${p.livello}${badgeAttivo}<br><small>${st.titolo} | HP ${p.hpAttuali}</small></div>`;
    slot.appendChild(card);
  });

  // Pulsante per aprire Deposito (max 4 in squadra) e Collezione 77 Pet
  const totPosseduti = miaSquadra.length + mioDeposito.length;
  const btnDep = document.createElement("button");
  btnDep.type = "button";
  btnDep.className = "btn-zona";
  btnDep.style.cssText = "margin-left:auto; background:#334155; border:1px solid #38bdf8; font-weight:bold;";
  btnDep.innerHTML = `&#128218; <span data-ui>Deposito &amp; Collezione</span> (${totPosseduti})`;
  btnDep.onclick = apriDepositoEMiscritpedia;
  slot.appendChild(btnDep);

  if (typeof applicaLinguaInterfaccia === "function") applicaLinguaInterfaccia();
}

window.addEventListener("DOMContentLoaded", () => {
  inizializzaBarraDonazioni();
  disegnaAmiciOnline();
  disegnaSquadra();
  cambiaZona("citta");
});
