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
  renderSchermoBattaglia("Cosa vuoi fare?");
}

function renderSchermoBattaglia(messaggioTurno) {
  const box = document.getElementById("vista-battaglia");
  const mioPet = miaSquadra.at(0);
  const mioBase = CATALOGO_CREATURE.find((c) => c.id === mioPet.idBase) || CATALOGO_CREATURE.at(0);
  const stMio = calcolaStadio(mioPet.livello);
  const stNem = calcolaStadio(nemicoCorrente.livello);
  const numPoz = typeof statoAvventura !== "undefined" ? statoAvventura.pozioni : 0;
  const numSfere = typeof statoAvventura !== "undefined" ? statoAvventura.superSfere : 0;

  box.innerHTML = `<div style="display:flex; justify-content:space-around; align-items:center; height:64%; text-align:center;">
      <div style="border:3px solid ${stMio.bordo}; padding:14px; border-radius:12px; background:#0f172a; min-width:170px;">
        <img src="${mioBase.img}" alt="${mioBase.nome}" style="width:90px; height:90px; object-fit:contain; transform:scale(${stMio.scala});">
        <h4>${mioBase.nome} (Lv.${mioPet.livello})</h4>
        <small data-ui>${mioBase.elemento} | ${stMio.titolo}</small>
        <p style="margin-top:6px; color:#4ade80; font-weight:bold;">HP: ${mioPet.hpAttuali}</p>
      </div>
      <div style="font-weight:bold; font-size:1.3em; color:#facc15;">VS</div>
      <div style="border:3px solid ${stNem.bordo}; padding:14px; border-radius:12px; background:#0f172a; min-width:170px;">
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
      renderSchermoBattaglia("Non hai piu Pozioni! Comprale nel Negozio in Citta.");
      return;
    }
    statoAvventura.pozioni -= 1;
    salvaAvventura();
    const hpMax = mioBase.hp + (mioPet.livello * 12);
    mioPet.hpAttuali = Math.min(hpMax, mioPet.hpAttuali + 60);
    salvaSquadra();
    turnoNemico("Usata Pozione! Recuperati +60 HP.");
    return;
  }

  if (mioPet.hpAttuali <= 0) {
    renderSchermoBattaglia("Il tuo pet e esausto! Torna in Piazza Citta per curarlo.");
    return;
  }

    if (tipo === "cattura" || tipo === "supersfera") {
    let bonusSfera = 1.0;
    if (tipo === "supersfera") {
      if (typeof statoAvventura === "undefined" || statoAvventura.superSfere <= 0) {
        renderSchermoBattaglia("Non hai piu Super Sfere! Comprale in Citta.");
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
        msgCattura = "CATTURATO " + nemicoCorrente.nome + " Lv." + nemicoCorrente.livello + " (Squadra piena 4/4: inviato al Deposito)!";
      }
      aggiungiLogGioco(msgCattura);
      registraVittoriaQuestEMonete();
      alert(msgCattura);
      cambiaZona(zonaCorrente);
      return;
    }
    turnoNemico("Cattura fallita! Indeboliscilo ancora.");
    return;
  }

  const mult = tipo === "elemento" ? calcolaMoltiplicatore(mioBase.elemento, nemicoCorrente.elemento) : 1.0;
  const danno = Math.round((mioBase.att + mioPet.livello * 3) * mult);
  nemicoCorrente.hp = Math.max(0, nemicoCorrente.hp - danno);

  if (nemicoCorrente.hp === 0) {
    mioPet.xp += 40;
    if (mioPet.xp >= 100) {
      mioPet.xp = 0;
      mioPet.livello += 1;
      mioPet.hpAttuali = mioBase.hp + (mioPet.livello * 12);
      aggiungiLogGioco(mioBase.nome + " sale al Livello " + mioPet.livello + "!");
    }
    salvaSquadra();
    registraVittoriaQuestEMonete();
    aggiungiLogGioco("Sconfitto " + nemicoCorrente.nome + " selvatico!");
    cambiaZona(zonaCorrente);
    return;
  }
  turnoNemico("Inflitti " + danno + " danni!");
}

function turnoNemico(esitoMio) {
  const mioPet = miaSquadra.at(0);
  mioPet.hpAttuali = Math.max(0, mioPet.hpAttuali - nemicoCorrente.att);
  salvaSquadra();
  renderSchermoBattaglia(esitoMio + " Il nemico risponde con " + nemicoCorrente.att + " danni.");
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
