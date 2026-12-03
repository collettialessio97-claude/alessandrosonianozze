/* Questionario "Dati della coppia"
   - salva le risposte sul dispositivo (si può riprendere più tardi)
   - righe ripetibili per programma e colori
   - all'invio compone un config.js pronto da incollare in inviti/<coppia>/config.js */
(() => {
  const CHIAVE = "questionario-invito";
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];

  if ($("[data-inviato]")) { try { localStorage.removeItem(CHIAVE); } catch (e) {} return; }
  const form = $("[data-questionario]");
  if (!form) return;

  const ICONE = [["anelli", "Anelli"], ["calice", "Calice"], ["piatto", "Piatto"], ["torta", "Torta"], ["brindisi", "Brindisi"]];
  const PROGRAMMA_BASE = [
    { ora: "", titolo: "Cerimonia", icona: "anelli" },
    { ora: "", titolo: "Aperitivo", icona: "calice" },
    { ora: "", titolo: "Cena", icona: "piatto" },
    { ora: "", titolo: "Taglio della torta", icona: "torta" },
    { ora: "", titolo: "Festa", icona: "brindisi" }
  ];
  const COLORI_BASE = [["Verde salvia", "#A3B09A"], ["Avorio", "#E9DFCB"], ["Beige", "#C9B79C"]];
  const MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"];
  const GIORNI = ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"];

  const campo = n => $$(`[data-q="${n}"]`, form);
  const valore = n => { const els = campo(n); if (!els.length) return ""; const e = els[0];
    if (e.type === "radio") return (els.find(x => x.checked) || {}).value || "";
    if (e.type === "checkbox") return e.checked; return e.value.trim(); };

  /* ---------- righe ripetibili ---------- */
  const boxProg = $("[data-programma]", form), boxCol = $("[data-colori]", form);
  const rigaProgramma = (p = { ora: "", titolo: "", icona: "calice" }) => {
    const r = document.createElement("div"); r.className = "riga-ripetuta";
    r.innerHTML = `<input type="time" aria-label="Orario" data-p="ora"><input type="text" aria-label="Momento" placeholder="Es. Cerimonia" data-p="titolo">
      <select aria-label="Icona" data-p="icona">${ICONE.map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select>
      <button type="button" class="togli" aria-label="Togli">×</button>`;
    $("[data-p=ora]", r).value = p.ora || ""; $("[data-p=titolo]", r).value = p.titolo || ""; $("[data-p=icona]", r).value = p.icona || "calice";
    boxProg.appendChild(r);
  };
  const rigaColore = ([nome, hex] = ["", "#C9B79C"]) => {
    const r = document.createElement("div"); r.className = "riga-colore";
    r.innerHTML = `<input type="color" aria-label="Colore" data-c="hex"><input type="text" aria-label="Nome del colore" placeholder="Es. Verde salvia" data-c="nome">
      <button type="button" class="togli" aria-label="Togli">×</button>`;
    $("[data-c=hex]", r).value = hex; $("[data-c=nome]", r).value = nome;
    boxCol.appendChild(r);
  };
  const programma = () => $$(".riga-ripetuta", boxProg).map(r => ({ ora: $("[data-p=ora]", r).value, titolo: $("[data-p=titolo]", r).value.trim(), icona: $("[data-p=icona]", r).value })).filter(p => p.titolo);
  const colori = () => $$(".riga-colore", boxCol).map(r => [$("[data-c=nome]", r).value.trim(), $("[data-c=hex]", r).value.toUpperCase()]).filter(c => c[0]);

  $("[data-aggiungi-programma]", form).addEventListener("click", () => { rigaProgramma(); salva(); });
  $("[data-aggiungi-colore]", form).addEventListener("click", () => { if ($$(".riga-colore", boxCol).length < 8) rigaColore(); salva(); });
  form.addEventListener("click", e => { if (e.target.matches(".togli")) { e.target.parentNode.parentNode.removeChild(e.target.parentNode); salva(); } });

  /* ---------- salvataggio sul dispositivo ---------- */
  const salva = () => {
    const dati = { campi: {}, programma: $$(".riga-ripetuta", boxProg).map(r => ({ ora: $("[data-p=ora]", r).value, titolo: $("[data-p=titolo]", r).value, icona: $("[data-p=icona]", r).value })), colori: $$(".riga-colore", boxCol).map(r => [$("[data-c=nome]", r).value, $("[data-c=hex]", r).value]) };
    $$("[data-q]", form).forEach(e => { const n = e.dataset.q; dati.campi[n] = valore(n); });
    ["q-nome", "q-email", "q-tel"].forEach(id => dati.campi["#" + id] = document.getElementById(id).value);
    try { localStorage.setItem(CHIAVE, JSON.stringify(dati)); } catch (e) {}
  };
  let salvati = null;
  try { salvati = JSON.parse(localStorage.getItem(CHIAVE) || "null"); } catch (e) {}
  if (salvati) {
    Object.entries(salvati.campi || {}).forEach(([n, v]) => {
      if (n.startsWith("#")) { const el = document.getElementById(n.slice(1)); if (el) el.value = v; return; }
      campo(n).forEach(e => { if (e.type === "radio") e.checked = e.value === v; else if (e.type === "checkbox") e.checked = !!v; else e.value = v; });
    });
  }
  (salvati && salvati.programma && salvati.programma.length ? salvati.programma : PROGRAMMA_BASE).forEach(rigaProgramma);
  (salvati && salvati.colori && salvati.colori.length ? salvati.colori : COLORI_BASE).forEach(rigaColore);

  /* numero d'ordine dal link dell'email (…/pages/dati-coppia?ordine=%231001) */
  const ordine = new URLSearchParams(location.search).get("ordine");
  if (ordine) campo("ordine")[0].value = ordine;

  /* ---------- iniziali automatiche ---------- */
  const iniz = { i1: false, i2: false };
  ["i1", "i2"].forEach(k => campo(k)[0].addEventListener("input", () => iniz[k] = true));
  if (valore("i1")) iniz.i1 = true; if (valore("i2")) iniz.i2 = true;
  const aggIniziali = () => {
    [["s1", "i1"], ["s2", "i2"]].forEach(([s, i]) => { if (!iniz[i]) campo(i)[0].value = (valore(s)[0] || "").toUpperCase(); });
  };

  /* ---------- parti condizionali ---------- */
  const condizioni = () => {
    $("[data-se-dress]", form).hidden = valore("nodress") === true;
    $("[data-se-regalo]", form).hidden = valore("regalo") === "No";
    $("[data-se-brano]", form).hidden = valore("musica") !== "Abbiamo un brano";
  };

  /* ---------- barra di avanzamento ---------- */
  const barra = $("[data-avanzamento]", form);
  const avanzamento = () => {
    const obbl = $$("[required]", form).filter(e => e.type !== "checkbox");
    const fatti = obbl.filter(e => e.value.trim()).length;
    if (barra) barra.style.width = `${Math.round(fatti / obbl.length * 100)}%`;
  };

  form.addEventListener("input", () => { aggIniziali(); condizioni(); avanzamento(); salva(); });
  form.addEventListener("change", () => { condizioni(); salva(); });
  aggIniziali(); condizioni(); avanzamento();

  /* ---------- config.js ---------- */
  const q = v => JSON.stringify(v);
  const dataLunga = s => { if (!s) return ""; const [a, m, g] = s.split("-").map(Number); return `${g} ${MESI[m - 1]} ${a}`; };
  const whatsapp = s => { let n = (s || "").replace(/[^\d+]/g, "").replace(/^\+/, "").replace(/^00/, ""); if (n && n.length <= 10 && n[0] === "3") n = "39" + n; return n; };
  const componiConfig = () => {
    const data = valore("data"), ora = valore("ora");
    const [a, m, g] = (data || "2000-01-01").split("-").map(Number);
    const giorno = data ? GIORNI[new Date(a, m - 1, g).getDay()] : "";
    const luogo = valore("luogo"), zona = valore("zona"), indirizzo = valore("indirizzo");
    const prog = programma().map(p => `    { ora: ${q(p.ora)}, titolo: ${q(p.titolo)}, icona: ${q(p.icona)} }`).join(",\n");
    const senzaDress = valore("nodress") === true, senzaRegalo = valore("regalo") === "No";
    const col = colori().map(c => `[${q(c[0])}, ${q(c[1])}]`).join(", ");
    const musica = valore("musica");
    const s1 = valore("s1"), s2 = valore("s2");
    const da = (v, nota) => v ? q(v) : `"" /* ${nota} */`;
    return `/* ==================== DATI DELL'INVITO ====================
   Generato dal modulo "Dati della coppia" – ordine ${valore("ordine")}
   Controlla i campi con TODO prima di pubblicare.            */
const INVITO = {
  sposi: [${q(s1)}, ${q(s2)}],
  iniziali: [${q(valore("i1") || s1[0] || "")}, ${q(valore("i2") || s2[0] || "")}],
  data: ${q(`${data}T${ora || "16:00"}:00`)},${ora ? "" : "               // TODO: orario non indicato"}
  giornoSettimana: ${q(giorno)},
  luogo: {
    nome: ${q(luogo)},
    indirizzo: ${q(indirizzo)},
    zona: ${q(zona)},
    descrizione: ${da(valore("descrizione"), "TODO: da scrivere")},
    query: ${q([luogo, indirizzo || zona].filter(Boolean).join(", "))},
    foto: ${valore("foto") === "Illustrazione" ? '"",' : '"luogo.jpg",                      // TODO: foto in arrivo dagli sposi'}
    creditiFoto: ""
  },${valore("luogo2") ? `\n  // Secondo luogo indicato: ${valore("luogo2").replace(/\*\//g, "")}` : ""}
  citazioneApertura: ${da(valore("cit1"), "TODO: da scrivere")},
  testoInvito: ${da(valore("testo"), "TODO: da scrivere")},
  programma: [
${prog}
  ],
  dressCode: {${senzaDress ? "                                 // TODO: gli sposi NON vogliono il dress code: nascondere la sezione" : ""}
    titolo: ${q(valore("dctitolo"))},
    testo: ${q(valore("dctesto"))},
    colori: [${senzaDress ? "" : col}]
  },
  rsvp: { entro: ${q(dataLunga(valore("rsvp")))}, whatsapp: ${q(whatsapp(valore("wa")))} },
  appsScript: "",                                       // link /exec dello script degli sposi
  fotoLink: "foto.html",
  regalo: {${senzaRegalo ? "                                    // TODO: gli sposi NON vogliono la lista nozze: nascondere la sezione" : ""}
    testo: ${da(valore("regalotesto"), "TODO: da scrivere")},
    iban: ${q(valore("iban").toUpperCase())},
    intestatario: ${q(valore("intestatario"))},
    causale: ${q(valore("causale"))}
  },
  citazioneChiusura: ${da(valore("cit2"), "TODO: da scrivere")},
  musica: ${musica === "Niente musica" ? '""' : '"musica.mp3"'}${musica === "Abbiamo un brano" ? `                                 // brano richiesto: ${valore("brano").replace(/\*\//g, "")}` : musica === "Sceglietela voi" ? "                                 // TODO: scegliere un brano libero da diritti" : ""}
};
`;
  };

  form.addEventListener("submit", e => {
    if (!form.checkValidity()) return;
    $("[data-campo-programma]", form).value = programma().map(p => `${p.ora || "A seguire"} – ${p.titolo} (${p.icona})`).join("\n");
    $("[data-campo-colori]", form).value = valore("nodress") === true ? "" : colori().map(c => `${c[0]} ${c[1]}`).join(", ");
    $("[data-config]", form).value = componiConfig();
    const b = $("[type=submit]", form); b.disabled = true; b.textContent = "Invio…";
  });
})();
