/* ==================== INVITO DIMOSTRATIVO ====================
   Coppia e luogo inventati: è l'invito che il negozio mostra come demo.
   demo: true → RSVP e foto mostrano un messaggio di prova invece di inviare. */
const INVITO = {
  demo: true,
  sposi: ["Giulia", "Marco"],
  iniziali: ["G", "M"],
  data: "2027-09-18T16:30:00",
  giornoSettimana: "Sabato",
  luogo: {
    nome: "Tenuta delle Colline",
    indirizzo: "Strada delle Vigne, Barolo (CN)",
    zona: "Barolo",
    descrizione: "Una cascina tra i filari, dove festeggeremo fino a tarda sera con le persone che amiamo.",
    query: "Barolo, CN",
    foto: "",                                 // "" = illustrazione
    creditiFoto: ""
  },
  citazioneApertura: "Abbiamo aspettato la vendemmia\nper dirci di sì",
  testoInvito: "Sabato 18 settembre 2027 ci sposiamo tra le colline delle Langhe. Sarà una giornata di sole, vino e persone care: e voi ne fate parte.",
  programma: [
    { ora: "16:30", titolo: "Cerimonia", icona: "anelli" },
    { ora: "17:30", titolo: "Aperitivo tra le vigne", icona: "calice" },
    { ora: "20:00", titolo: "Cena", icona: "piatto" },
    { ora: "",      titolo: "Taglio della torta", icona: "torta" },
    { ora: "",      titolo: "Festa", icona: "brindisi" }
  ],
  dressCode: {
    titolo: "Eleganza naturale",
    testo: "Ispiratevi ai colori dell'autunno in vigna: toni caldi e naturali, scarpe comode per il prato.",
    colori: [["Verde salvia", "#A3B09A"], ["Avorio", "#E9DFCB"], ["Terracotta", "#C08A6A"], ["Beige", "#C9B79C"], ["Verde bosco", "#5F6F55"]]
  },
  rsvp: { entro: "31 luglio 2027", whatsapp: "" },
  appsScript: "",
  fotoLink: "foto.html",
  regalo: {
    testo: "Il regalo più bello è avervi con noi. Se desiderate farci un pensiero, ci aiuterete a realizzare il nostro viaggio di nozze.",
    iban: "IT00 X000 0000 0000 0000 0000 000",
    intestatario: "Giulia e Marco",
    causale: "Regalo di nozze"
  },
  citazioneChiusura: "E quando il sole\nscenderà dietro le vigne\nsapremo che è solo\nl'inizio",
  musica: "musica.mp3"                       // TODO: sostituire con un brano con licenza per uso commerciale
};
