/* ==================== DATI DELL'INVITO ====================
   Per un nuovo invito si cambia solo questo blocco.          */
const INVITO = {
  sposi: ["Alessandro", "Sonia"],
  iniziali: ["A", "S"],                       // sulla ceralacca
  data: "2027-07-16T16:00:00",                // TODO: orario cerimonia
  giornoSettimana: "Venerdì",
  luogo: {
    nome: "Antico Podere Tota Virginia",
    indirizzo: "Baudana, Serralunga d'Alba (CN)",
    zona: "Serralunga d'Alba",
    descrizione: "Un podere tra le vigne delle Langhe, dove diremo il nostro sì circondati dalle colline che amiamo.",
    query: "Antico Podere Tota Virginia, Serralunga d'Alba",
    foto: "luogo.jpg",                       // foto nella cartella; "" = illustrazione
    creditiFoto: ""                          // es. "Foto: Nome Autore, CC BY-SA 4.0"
  },
  citazioneApertura: "Tra i filari e la luce d'estate\nabbiamo scelto il nostro per sempre",
  testoInvito: "Venerdì 16 luglio 2027 ci promettiamo amore tra le colline delle Langhe. Sarà una giornata di sole, vino e persone care: e voi ne fate parte.",
  programma: [                                 // orario opzionale: "" = "A seguire"
    { ora: "16:00", titolo: "Cerimonia", icona: "anelli" },
    { ora: "",      titolo: "Aperitivo tra le vigne", icona: "calice" },
    { ora: "",      titolo: "Cena", icona: "piatto" },
    { ora: "",      titolo: "Taglio della torta", icona: "torta" },
    { ora: "",      titolo: "Festa", icona: "brindisi" }
  ],
  dressCode: {
    titolo: "Eleganza naturale",
    testo: "Ispiratevi ai colori delle colline: toni chiari e naturali, perfetti per una giornata all'aperto.",
    colori: [["Verde salvia", "#A3B09A"], ["Avorio", "#E9DFCB"], ["Bianco", "#FFFFFF"], ["Beige", "#C9B79C"], ["Verde bosco", "#5F6F55"]]
  },
  rsvp: { entro: "31 maggio 2027", whatsapp: "" },     // whatsapp: riserva se manca appsScript
  // Link dello script Google degli sposi (conferme nel foglio + foto nel Drive).
  // Si ottiene seguendo docs/guida-sposi.md. Vuoto = conferme via WhatsApp e foto disattivate.
  appsScript: "",
  fotoLink: "foto.html",                                // pagina di caricamento foto (il QR punta qui)
  regalo: {
    testo: "Il regalo più bello è avervi con noi. Se desiderate farci un pensiero, ci aiuterete a realizzare il nostro viaggio di nozze.",
    iban: "IT00 X000 0000 0000 0000 0000 000",           // TODO
    intestatario: "Alessandro e Sonia",
    causale: "Regalo di nozze"
  },
  citazioneChiusura: "E quando il sole\nscenderà dietro le vigne\nsapremo che è solo\nl'inizio",
  musica: "musica.mp3"                                 // file nella stessa cartella; "" = niente musica
};
