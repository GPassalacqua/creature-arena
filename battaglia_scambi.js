/* battaglia_scambi.js - Combattimenti a Turni, Oggetti, Quest e Scambi */
let nemicoCorrente = null;

function calcolaMoltiplicatore(elAtt, elDif) {
  const vantaggi = {
    Fuoco: "Natura", Natura: "Acqua", Acqua: "Fuoco",
    Ghiaccio: "Vento", Vento: "Deserto", Deserto: "Ghiaccio"
  };
  return vantaggi[elAtt] === elDif ? 1.4 : 1.0;
}

function registraVittoriaQuestEMonete() {
  if (typeof statoAvventura === "undefined") return;
  statoAvventura.monete += 25;
  const q = statoAvventura.questAttiva;
  if (q && (!q.tipoReq || (nemicoCorrente && nemicoCorrente.elemento === q.tipoReq))) {
    q.progresso += 1;
    aggiungiLogGioco("Guadagnate +25 Monete e +1 progresso Quest (" + q.progresso + "/" + q.target + ")!");
  } else {
    aggiungiLogGioco("Guadagnate +25 Monete!");
  }
  salvaAvventura();
}

function avviaIncontroOminide(idCreatura) {
  const base = CATALOGO_CREATURE.find((c) => c.id === idCreatura) || CATALOGO_CREATURE.at(0);
  const liv = Math.max(1, miaSquadra.at(0).livello + Math.floor(Math.random() * 2));
  const hpMax = base.hp + (liv * 10);

  nemicoCorrente = {
    idBase: base.id, nome: base.nome, elemento: base.elemento,
    img: base.img, livello: liv, hp: hpMax, hpMax: hpMax, att: base.att + (liv * 3)
  };

  document.getElementById("vista-mappa").classList.add("nascosto");
  const box = document.getElementById("vista-battaglia");
  box.classList.remove("nascosto");
  aggiungiLogGioco("Sfida nella Casa degli Ominidi contro " + base.nome + " Lv." + liv + "!");
  renderSchermoBattaglia("Cosa vuoi fare?", "magia", null);
}

function avviaIncontroSelvatico(idZona, nomePunto) {
  const candidati = CATALOGO_CREATURE.filter((c) => c.zona === idZona);
  const base = candidati.at(Math.floor(Math.random() * candidati.length)) || CATALOGO_CREATURE.at(0);
  const liv = Math.max(1, miaSquadra.at(0).livello + Math.floor(Math.random() * 2));
  const hpMax = base.hp + (liv * 10);

  nemicoCorrente = {
    idBase: base.id, nome: base.nome, elemento: base.elemento,
    img: base.img, livello: liv, hp: hpMax, hpMax: hpMax, att: base.att + (liv * 3)
  };

  document.getElementById("vista-mappa").classList.add("nascosto");
  const box = document.getElementById("vista-battaglia");
  box.classList.remove("nascosto");
  aggiungiLogGioco("Incontrato " + base.nome + " Lv." + liv + " presso " + nomePunto + "!");
  renderSchermoBattaglia("Cosa vuoi fare?", null, null);
}

function creaScenografiaColpo(tipoEffetto) {
  if (!tipoEffetto) return `<div style="font-weight:bold; font-size:1.4em; color:#facc15;">VS</div>`;
  const el = String(tipoEffetto).toLowerCase();

  if (el.includes("fuoco") || el.includes("fiamme")) {
    return `<svg width="110" height="85" viewBox="0 0 120 90">
      <path d="M60 8 C80 28 96 44 88 68 C82 82 38 82 32 68 C24 44 40 28 60 8 Z" fill="#dc2626"/>
      <path d="M60 22 C74 36 82 50 76 68 C72 77 48 77 44 68 C38 50 46 36 60 22 Z" fill="#f97316"/>
      <path d="M60 36 C68 46 72 56 68 68 C65 73 55 73 52 68 C48 56 52 46 60 36 Z" fill="#fde047"/>
    </svg>`;
  }
  if (el.includes("acqua") || el.includes("ghiaccio")) {
    return `<svg width="110" height="85" viewBox="0 0 120 90">
      <circle cx="60" cy="45" r="34" fill="none" stroke="#38bdf8" stroke-width="5" stroke-dasharray="14 8"/>
      <polygon points="60,10 72,38 102,45 72,52 60,80 48,52 18,45 48,38" fill="#bae6fd"/>
      <circle cx="60" cy="45" r="12" fill="#0284c7"/>
    </svg>`;
  }
  if (el.includes("magia") || el.includes("vento") || el.includes("cielo")) {
    return `<svg width="110" height="85" viewBox="0 0 120 90">
      <circle cx="60" cy="45" r="36" fill="none" stroke="#c084fc" stroke-width="4" stroke-dasharray="10 6"/>
      <polygon points="60,8 70,34 98,34 75,50 84,78 60,60 36,78 45,50 22,34 50,34" fill="#a855f7"/>
      <circle cx="60" cy="45" r="10" fill="#fef08a"/>
    </svg>`;
  }
  return `<svg width="110" height="85" viewBox="0 0 120 90">
    <polygon points="60,6 72,30 100,20 82,42 108,56 78,62 86,84 60,68 34,84 42,62 12,56 38,42 20,20 48,30" fill="#ea580c"/>
    <polygon points="60,18 68,35 88,28 75,44 92,53 71,57 76,72 60,61 44,72 49,57 28,53 45,44 32,28 52,35" fill="#facc15"/>
  </svg>`;
}

function renderSchermoBattaglia(messaggioTurno, effettoVisivo, chiColpito) {
  const box = document.getElementById("vista-battaglia");
  const mioPet = miaSquadra.at(0);
  const mioBase = CATALOGO_CREATURE.find((c) => c.id === mioPet.idBase) || CATALOGO_CREATURE.at(0);
  const stMio = calcolaStadio(mioPet.livello);
  const stNem = calcolaStadio(nemicoCorrente.livello);
  const numPoz = typeof statoAvventura !== "undefined" ? statoAvventura.pozioni : 0;
  const numSfere = typeof statoAvventura !== "undefined" ? statoAvventura.superSfere : 0;

  const animMio = chiColpito === "mio" ? "transform:translateX(-8px) rotate(-4deg); box-shadow:0 0 22px #ef4444;" : (chiColpito === "nemico" ? "transform:translateX(14px);" : "");
  const animNem = chiColpito === "nemico" ? "transform:translateX(8px) rotate(4deg); box-shadow:0 0 24px #f97316;" : (chiColpito === "mio" ? "transform:translateX(-14px);" : "");

  box.innerHTML = `<div style="display:flex; justify-content:space-around; align-items:center; height:64%; text-align:center; background:radial-gradient(circle at center, #1e293b 0%, #090d16 100%); border-radius:12px; margin-bottom:6px;">
      <div style="border:3px solid ${stMio.bordo}; padding:14px; border-radius:12px; background:#0f172a; min-width:170px; transition:all 0.25s ease; ${animMio}">
        <img src="${mioBase.img}" alt="${mioBase.nome}" style="width:90px; height:90px; object-fit:contain; transform:scale(${stMio.scala});">
        <h4>${mioBase.nome} (Lv.${mioPet.livello})</h4>
        <small data-ui>${mioBase.elemento} | ${stMio.titolo}</small>
        <p style="margin-top:6px; color:#4ade80; font-weight:bold;">HP: ${mioPet.hpAttuali}</p>
      </div>
      <div style="min-width:115px; display:flex; align-items:center; justify-content:center;">${creaScenografiaColpo(effettoVisivo)}</div>
      <div style="border:3px solid ${stNem.bordo}; padding:14px; border-radius:12px; background:#0f172a; min-width:170px; transition:all 0.25s ease; ${animNem}">
        <img src="${nemicoCorrente.img}" alt="${nemicoCorrente.nome}" style="width:90px; height:90px; object-fit:contain; transform:scale(${stNem.scala});">
        <h4>${nemicoCorrente.nome} (Lv.${nemicoCorrente.livello})</h4>
        <small data-ui>${nemicoCorrente.elemento} | ${stNem.titolo}</small>
        <p style="margin-top:6px; color:#f87171; font-weight:bold;">HP: ${nemicoCorrente.hp} / ${nemicoCorrente.hpMax}</p>
      </div>
    </div>
    <div style="text-align:center; padding:10px; background:#0f172a; border-radius:10px;">
      <p data-ui style="margin-bottom:10px; color:#e2e8f0;">${messaggioTurno}</p>
      <div style="display:flex; gap:6px; justify-content:center; flex-wrap:wrap;">
        <button data-ui onclick="azioneBattaglia('base')" style="padding:7px 12px; background:#0284c7; color:#fff; border:none; border-radius:6px; cursor:pointer;">Attacco Base</button>
        <button data-ui onclick="azioneBattaglia('elemento')" style="padding:7px 12px; background:#d97706; color:#fff; border:none; border-radius:6px; cursor:pointer;">Colpo ${mioBase.elemento}</button>
        <button data-ui onclick="azioneBattaglia('cattura')" style="padding:7px 12px; background:#16a34a; color:#fff; border:none; border-radius:6px; cursor:pointer;">Cattura Pet</button>
        <button onclick="azioneBattaglia('pozione')" style="padding:7px 12px; background:#059669; color:#fff; border:none; border-radius:6px; cursor:pointer;"><span data-ui>Pozione</span> (${numPoz})</button>
        <button onclick="azioneBattaglia('supersfera')" style="padding:7px 12px; background:#7c3aed; color:#fff; border:none; border-radius:6px; cursor:pointer;"><span data-ui>Super Sfera</span> (${numSfere})</button>
        <button data-ui onclick="cambiaZona(zonaCorrente)" style="padding:7px 12px; background:#64748b; color:#fff; border:none; border-radius:6px; cursor:pointer;">Fuggi</button>
      </div>
    </div>`;
  if (typeof applicaLinguaInterfaccia === "function") applicaLinguaInterfaccia();
}
function azioneBattaglia(tipo) {
  const mioPet = miaSquadra.at(0);
  const mioBase = CATALOGO_CREATURE.find((c) => c.id === mioPet.idBase) || CATALOGO_CREATURE.at(0);

  if (tipo === "pozione") {
    if (typeof statoAvventura === "undefined" || statoAvventura.pozioni <= 0) {
      renderSchermoBattaglia("Non hai piu Pozioni! Comprale nel Negozio in Citta.", null, null);
      return;
    }
    statoAvventura.pozioni -= 1;
    salvaAvventura();
    const hpMax = mioBase.hp + (mioPet.livello * 12);
    mioPet.hpAttuali = Math.min(hpMax, mioPet.hpAttuali + 60);
    salvaSquadra();
    turnoNemico("Usata Pozione! Recuperati +60 HP.", "magia");
    return;
  }

  if (mioPet.hpAttuali <= 0) {
    renderSchermoBattaglia("Il tuo pet e esausto! Torna in Piazza Citta per curarlo.", null, null);
    return;
  }

  if (tipo === "cattura" || tipo === "supersfera") {
    let bonusSfera = 1.0;
    if (tipo === "supersfera") {
      if (typeof statoAvventura === "undefined" || statoAvventura.superSfere <= 0) {
        renderSchermoBattaglia("Non hai piu Super Sfere! Comprale in Citta.", null, null);
        return;
      }
      statoAvventura.superSfere -= 1;
      salvaAvventura();
      bonusSfera = 2.0;
    }

    const percVita = nemicoCorrente.hp / nemicoCorrente.hpMax;
    const prob = Math.min(0.95, Math.max(0.15, (1 - percVita) * bonusSfera));
    if (Math.random() < prob) {
      const nuovoPet = {
        uid: Date.now(), idBase: nemicoCorrente.idBase,
        livello: nemicoCorrente.livello, xp: 0, hpAttuali: nemicoCorrente.hpMax
      };
      let msgCattura = "";
      if (miaSquadra.length < 4) {
        miaSquadra.push(nuovoPet);
        salvaSquadra();
        msgCattura = "CATTURATO " + nemicoCorrente.nome + " Lv." + nemicoCorrente.livello + " (aggiunto alla Squadra)!";
      } else if (typeof mioDeposito !== "undefined") {
        mioDeposito.push(nuovoPet);
        salvaDeposito();
        disegnaSquadra();
        msgCattura = "CATTURATO " + nemicoCorrente.nome + " Lv." + nemicoCorrente.livello + " (inviato al Deposito)!";
      }
      aggiungiLogGioco(msgCattura);
      registraVittoriaQuestEMonete();
      alert(msgCattura);
      cambiaZona(zonaCorrente);
      return;
    }
    turnoNemico("Cattura fallita! Indeboliscilo ancora.", "magia");
    return;
  }

  const mult = tipo === "elemento" ? calcolaMoltiplicatore(mioBase.elemento, nemicoCorrente.elemento) : 1.0;
  const danno = Math.round((mioBase.att + mioPet.livello * 3) * mult);
  const effettoScelto = tipo === "elemento" ? mioBase.elemento : "esplosione";
  nemicoCorrente.hp = Math.max(0, nemicoCorrente.hp - danno);

  renderSchermoBattaglia("Colpo di " + mioBase.nome + " (" + danno + " danni)!", effettoScelto, "nemico");

  if (nemicoCorrente.hp === 0) {
    setTimeout(() => {
      mioPet.xp += 40;
      if (mioPet.xp >= 100) {
        mioPet.xp = 0;
        mioPet.livello += 1;
        mioPet.hpAttuali = mioBase.hp + (mioPet.livello * 12);
        aggiungiLogGioco(mioBase.nome + " sale al Livello " + mioPet.livello + "!");
      }
      salvaSquadra();
      registraVittoriaQuestEMonete();
      aggiungiLogGioco("Sconfitto " + nemicoCorrente.nome + "!");
      cambiaZona(zonaCorrente);
    }, 650);
    return;
  }
  setTimeout(() => {
    turnoNemico("Inflitti " + danno + " danni!", nemicoCorrente.elemento);
  }, 550);
}

function turnoNemico(esitoMio, effettoNemico) {
  const mioPet = miaSquadra.at(0);
  mioPet.hpAttuali = Math.max(0, mioPet.hpAttuali - nemicoCorrente.att);
  salvaSquadra();
  renderSchermoBattaglia(esitoMio + " Il nemico risponde con " + nemicoCorrente.att + " danni.", effettoNemico || "esplosione", "mio");
}

function popolaScambiCitta() {
  const box = document.getElementById("lista-giocatori-citta");
  if (!box) return;
  box.innerHTML = `<div style="font-size:0.8em; color:#cbd5e1; padding:4px;">
    <button data-ui onclick="generaCodiceScambio()" style="width:100%; padding:5px; background:#0284c7; color:#fff; border:none; border-radius:5px; cursor:pointer; margin-bottom:4px; font-weight:bold;">Esporta Codice Pet</button>
    <button data-ui onclick="importaCodiceScambio()" style="width:100%; padding:5px; background:#16a34a; color:#fff; border:none; border-radius:5px; cursor:pointer; font-weight:bold;">Riscatta Pet Ricevuto</button>
  </div>`;
  if (typeof applicaLinguaInterfaccia === "function") applicaLinguaInterfaccia();
}

function generaCodiceScambio() {
  if (miaSquadra.length <= 1) { alert("Devi avere almeno 2 pet in squadra per scambiarne uno!"); return; }
  const pet = miaSquadra.pop();
  salvaSquadra();
  const codice = btoa(JSON.stringify(pet));
  prompt("Copia questo codice e invialo nella chat privata al giocatore:", codice);
  aggiungiLogGioco("Generato codice scambio per un pet.");
}

function importaCodiceScambio() {
  const codice = prompt("Incolla il codice pet ricevuto in chat:");
  if (!codice) return;
  try {
    const pet = JSON.parse(atob(codice.trim()));
    if (pet && pet.idBase) {
      pet.uid = Date.now();
      if (miaSquadra.length < 4) {
        miaSquadra.push(pet);
        salvaSquadra();
        aggiungiLogGioco("Ricevuto nuovo pet in Squadra tramite scambio!");
      } else if (typeof mioDeposito !== "undefined") {
        mioDeposito.push(pet);
        salvaDeposito();
        disegnaSquadra();
        aggiungiLogGioco("Ricevuto nuovo pet tramite scambio (inviato al Deposito)!");
      }
    }
  } catch (e) { alert("Codice scambio non valido."); }
}

window.addEventListener("DOMContentLoaded", popolaScambiCitta);
