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
    renderMappaCittaIllustrata(mappa);
    disegnaGiocatoriSuMappa(mappa, idZona);
    if (typeof applicaLinguaInterfaccia === "function") applicaLinguaInterfaccia();
    return;
  }

  renderSfondoBioma(mappa, idZona);

  const posizioni = [
    { x: 25, y: 35 }, { x: 70, y: 30 }, { x: 50, y: 72 }
  ];
  dati.punti.forEach((nomePunto, idx) => {
    const pos = posizioni.at(idx % posizioni.length);
    const btn = document.createElement("button");
    btn.className = "punto-caccia";
    btn.setAttribute("data-ui", "");
    btn.style.left = pos.x + "%";
    btn.style.top = pos.y + "%";
    btn.textContent = nomePunto;
    btn.onclick = () => avviaIncontroSelvatico(idZona, nomePunto);
    mappa.appendChild(btn);
  });

  disegnaGiocatoriSuMappa(mappa, idZona);
  if (typeof applicaLinguaInterfaccia === "function") applicaLinguaInterfaccia();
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
