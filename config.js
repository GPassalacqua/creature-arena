/* config.js - Impostazioni Ambiente (Locale / Altervista), Donazioni e Chat Smartphone */
const MODO_LOCALE = true;

const URL_CHAT_RENDER = "https:" + "//ml-chat-it.onrender.com/";
const URL_GIOCO_SERVER = MODO_LOCALE ? "" : URL_CHAT_RENDER;

const ENTI_DONAZIONE = [
  {
    id: "sanita",
    titolo: "Sanita",
    ente: "Medici Senza Frontiere",
    colore: "#16a34a",
    dominio: "medicisenzafrontiere.it"
  },
  {
    id: "conoscenza",
    titolo: "Conoscenza",
    ente: "Wikipedia",
    colore: "#dc2626",
    dominio: "donate.wikimedia.org"
  },
  {
    id: "pace",
    titolo: "Pace",
    ente: "Emergency",
    colore: "#2563eb",
    dominio: "emergency.it"
  }
];

function apriDonazione(dominio) {
  window.open("https:" + "//" + dominio, "_blank", "noopener");
}

/* GESTIONE FINESTRELLA LATERALE STILE SMARTPHONE */
document.addEventListener("DOMContentLoaded", () => {
  const btnApri = document.getElementById("btn-apri-chat");
  const btnChiudi = document.getElementById("btn-chiudi-chat");
  const finestra = document.getElementById("finestra-smartphone");
  const frameChat = document.getElementById("frame-chat");

  if (!btnApri || !btnChiudi || !finestra || !frameChat) return;

  btnApri.addEventListener("click", () => {
    const isNascosta = finestra.classList.contains("nascosto");
    if (isNascosta) {
      if (!frameChat.src) {
        frameChat.src = URL_CHAT_RENDER;
      }
      finestra.classList.remove("nascosto");
      btnApri.innerHTML = "&#128172; Chiudi Chat";
    } else {
      finestra.classList.add("nascosto");
      btnApri.innerHTML = "&#128172; Chat";
    }
  });

  btnChiudi.addEventListener("click", () => {
    finestra.classList.add("nascosto");
    btnApri.innerHTML = "&#128172; Chat";
  });
});
