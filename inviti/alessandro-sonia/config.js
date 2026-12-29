/* ==================== DATI DELL'INVITO ====================
   Per un nuovo invito si cambia solo questo blocco.          */
const INVITO = {
  sposi: ["Alessandro", "Sonia"],
  iniziali: ["A", "S"],                       // sulla ceralacca
  data: "2027-07-16T16:30:00",                // orario cerimonia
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
  // *parola* = evidenziata in oro
  citazioneApertura: "Tra i filari delle Langhe,\ndove la terra *intreccia* promesse\ne il vento sa di per sempre",
  testoInvito: "Sarà una giornata di luce e natura, tra i filari e le colline che amiamo. Venerdì 16 luglio 2027, nel cuore delle Langhe, celebreremo il nostro amore e vorremmo avervi accanto.",
  programma: [                                 // orario opzionale: "" = "A seguire"
    { ora: "16:30", titolo: "Cerimonia", icona: "anelli" },
    { ora: "",      titolo: "Aperitivo tra le vigne", icona: "calice" },
    { ora: "",      titolo: "Cena", icona: "piatto" },
    { ora: "",      titolo: "Taglio della torta", icona: "torta" },
    { ora: "",      titolo: "Festa", icona: "brindisi" }
  ],
  dressCode: {
    occhiello: "Se vi fa piacere",
    titolo: "Eleganza naturale",
    testo: "Nessun obbligo: venite come vi sentite più a vostro agio! Se volete un'ispirazione, i colori delle colline sono i nostri preferiti: toni chiari e naturali, perfetti per una giornata all'aperto.",
    colori: [["Verde salvia", "#A3B09A"], ["Avorio", "#E9DFCB"], ["Bianco", "#FFFFFF"], ["Beige", "#C9B79C"], ["Verde bosco", "#5F6F55"]]
  },
  rsvp: { entro: "31 maggio 2027", whatsapp: "" },     // whatsapp: riserva se manca appsScript
  // Link dello script Google degli sposi (conferme nel foglio + foto nel Drive).
  // Si ottiene seguendo docs/guida-sposi.md. Vuoto = conferme via WhatsApp e foto disattivate.
  appsScript: "https://script.google.com/macros/s/AKfycbxvHrCR1j4UjCiDkK3FnuhKh1eGoJjv06wHwxV_PscwfDRztjpxPuXZXqpBGnGbdG-E/exec",
  fotoLink: "foto.html",                                // pagina di caricamento foto (il QR punta qui)
  regalo: {
    testo: "Avervi accanto è già il dono più bello. Se desiderate farci un regalo, ci aiuterete a far crescere i sogni che coltiviamo insieme.",
    iban: "IT88 Q031 3801 1000 0001 3124 839",
    intestatario: "Sonia Morisco / Alessandro Bassi",
    causale: "Regalo di nozze Alessandro e Sonia"
  },
  citazioneChiusura: "E quando il sole\nsi adagerà sulle colline\nsapremo che questo giorno\nè solo l'inizio",
  musica: "musica.mp3"                                 // file nella stessa cartella; "" = niente musica
};
