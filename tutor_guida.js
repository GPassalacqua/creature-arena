/* tutor_guida.js - Guida Interattiva Multilingua per Alleanza Pet */
const PASSI_TUTOR = [
  {
    titolo: "1. Benvenuto in Alleanza Pet!",
    testo: "Esplora le 8 zone dalla barra in alto. Ogni bioma nasconde creature selvatiche di elementi diversi pronte a essere catturate."
  },
  {
    titolo: "2. Combattimento e Cattura",
    testo: "Clicca sui punti di caccia per sfidare un pet selvatico. Indeboliscilo con gli attacchi e usa Cattura Pet quando ha pochi HP per aumentare le probabilita!"
  },
  {
    titolo: "3. Crescita ed Evoluzioni",
    testo: "Vincendo gli scontri guadagni XP. Al Livello 5 il tuo pet diventa Giovane, al Livello 10 Adulto e al Livello 15 Leggendario!"
  },
  {
    titolo: "4. Piazza Citta, Amici e Chat Scambi",
    testo: "Torna in Piazza Citta per curare gratis la squadra. Clicca + Amico sui giocatori nella mappa e apri la Chat Smartphone per negoziare scambi con i codici!"
  }
];

let indicePassoTutor = 0;

function creaInterfacciaTutor() {
  const btnGuida = document.createElement("button");
  btnGuida.id = "btn-apri-tutor";
  btnGuida.type = "button";
  btnGuida.innerHTML = '&#63; <span data-ui>Guida</span>';
  btnGuida.style.cssText = `
    flex: 1; background: #16a34a; color: #fff; border: 1px solid #4ade80;
    border-radius: 5px; padding: 5px 8px; font-size: 0.8em;
    font-weight: bold; cursor: pointer;
  `;

  const boxRapidi = document.getElementById("pulsanti-rapidi-destra");
  if (boxRapidi) {
    boxRapidi.prepend(btnGuida);
  } else {
    document.body.appendChild(btnGuida);
  }

  const modale = document.createElement("div");
  modale.id = "finestra-tutor";
  modale.className = "nascosto";
  modale.style.cssText = `
    position: fixed; top: 50%; left: 40%; transform: translate(-50%, -50%);
    width: 440px; max-width: 90vw; background: #0f172a; color: #f8fafc;
    border: 2px solid #38bdf8; border-radius: 16px; padding: 20px;
    box-shadow: 0 20px 50px rgba(0,0,0,0.85); z-index: 1100;
  `;

  modale.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid #334155; padding-bottom:10px; margin-bottom:14px;">
      <strong data-ui style="color:#38bdf8; font-size:1.1em;">Tutor di Gioco - Alleanza Pet</strong>
      <button id="btn-chiudi-tutor" type="button" style="background:#334155; color:#fff; border:none; border-radius:50%; width:26px; height:26px; cursor:pointer;">&#10006;</button>
    </div>
    <div id="contenuto-passo-tutor" style="min-height:110px; line-height:1.5; font-size:0.92em;"></div>
    <div style="background:#1e293b; border:1px solid #334155; border-radius:8px; padding:8px 10px; margin:12px 0; font-size:0.8em; color:#cbd5e1;">
      <strong data-ui style="color:#facc15;">Vantaggi Elementali (+40% Danno):</strong><br>
      <span data-ui>Fuoco &gt; Natura &gt; Acqua &gt; Fuoco</span> &nbsp;|&nbsp; <span data-ui>Ghiaccio &gt; Vento &gt; Deserto &gt; Ghiaccio</span>
    </div>
    <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px;">
      <button id="btn-tutor-prev" type="button" style="padding:7px 12px; background:#334155; color:#fff; border:none; border-radius:6px; cursor:pointer;">&#9664; <span data-ui>Indietro</span></button>
      <span id="indicatore-passo-tutor" style="font-size:0.82em; color:#94a3b8;"></span>
      <button id="btn-tutor-next" type="button" data-ui style="padding:7px 14px; background:#0284c7; color:#fff; border:none; border-radius:6px; cursor:pointer; font-weight:bold;">Avanti</button>
    </div>
  `;

  document.body.appendChild(btnGuida);
  document.body.appendChild(modale);

  function aggiornaVistaTutor() {
    const passo = PASSI_TUTOR[indicePassoTutor];
    document.getElementById("contenuto-passo-tutor").innerHTML = `
      <h4 data-ui style="color:#4ade80; margin-bottom:8px;">${passo.titolo}</h4>
      <p data-ui style="color:#e2e8f0;">${passo.testo}</p>
    `;
    document.getElementById("indicatore-passo-tutor").textContent =
      `${indicePassoTutor + 1} / ${PASSI_TUTOR.length}`;
    document.getElementById("btn-tutor-prev").disabled = indicePassoTutor === 0;
    document.getElementById("btn-tutor-next").textContent =
      indicePassoTutor === PASSI_TUTOR.length - 1 ? "Ho capito!" : "Avanti";

    if (typeof applicaLinguaInterfaccia === "function") {
      applicaLinguaInterfaccia();
    }
  }

  btnGuida.onclick = () => {
    modale.classList.toggle("nascosto");
    aggiornaVistaTutor();
  };

  document.getElementById("btn-chiudi-tutor").onclick = () => {
    modale.classList.add("nascosto");
    localStorage.setItem("alleanzaPetTutorVisto", "true");
  };

  document.getElementById("btn-tutor-prev").onclick = () => {
    if (indicePassoTutor > 0) {
      indicePassoTutor--;
      aggiornaVistaTutor();
    }
  };

  document.getElementById("btn-tutor-next").onclick = () => {
    if (indicePassoTutor < PASSI_TUTOR.length - 1) {
      indicePassoTutor++;
      aggiornaVistaTutor();
    } else {
      modale.classList.add("nascosto");
      localStorage.setItem("alleanzaPetTutorVisto", "true");
    }
  };

  if (!localStorage.getItem("alleanzaPetTutorVisto")) {
    modale.classList.remove("nascosto");
    aggiornaVistaTutor();
  } else if (typeof applicaLinguaInterfaccia === "function") {
    applicaLinguaInterfaccia();
  }
}

window.addEventListener("DOMContentLoaded", creaInterfacciaTutor);
