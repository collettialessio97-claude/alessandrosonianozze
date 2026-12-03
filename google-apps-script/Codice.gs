/**
 * Script per gli sposi: conferme di presenza in un Foglio Google
 * e foto/video degli invitati in una cartella del loro Google Drive.
 *
 * Installazione: vedi docs/guida-sposi.md
 *  1. Cambiare SPOSI qui sotto.
 *  2. Eseguire la funzione "setup" una volta (crea cartella e foglio).
 *  3. Pubblica > Nuovo deployment > App web
 *     - Esegui come: Io
 *     - Chi ha accesso: Chiunque
 *  4. Mandare il link dell'app web (finisce con /exec).
 */

const SPOSI = "Alessandro & Sonia";
const MAX_MB = 35;               // dimensione massima di un singolo file
const FUSO = "Europe/Rome";

function setup() {
  const p = PropertiesService.getScriptProperties();
  if (!p.getProperty("CARTELLA")) {
    const cartella = DriveApp.createFolder("Matrimonio " + SPOSI + " – Foto degli invitati");
    p.setProperty("CARTELLA", cartella.getId());
  }
  if (!p.getProperty("FOGLIO")) {
    const ss = SpreadsheetApp.create("Matrimonio " + SPOSI + " – Conferme");
    const sh = ss.getSheets()[0];
    sh.setName("Conferme");
    sh.appendRow(["Data", "Nome", "Risposta", "Persone", "Note / allergie"]);
    sh.setFrozenRows(1);
    sh.getRange(1, 1, 1, 5).setFontWeight("bold").setBackground("#E9E3D7");
    sh.setColumnWidths(1, 5, 180);
    p.setProperty("FOGLIO", ss.getId());
  }
  Logger.log("Cartella foto:   " + DriveApp.getFolderById(p.getProperty("CARTELLA")).getUrl());
  Logger.log("Foglio conferme: " + SpreadsheetApp.openById(p.getProperty("FOGLIO")).getUrl());
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.sito) return risposta({ ok: true });            // trappola anti-spam
    const p = PropertiesService.getScriptProperties();

    if (d.tipo === "rsvp") {
      const lock = LockService.getScriptLock();
      lock.waitLock(20000);
      try {
        SpreadsheetApp.openById(p.getProperty("FOGLIO")).getSheetByName("Conferme").appendRow([
          new Date(), cella(d.nome), cella(d.presenza), Number(d.ospiti) || "", cella(d.note)
        ]);
      } finally { lock.releaseLock(); }
      return risposta({ ok: true });
    }

    if (d.tipo === "foto") {
      const mime = String(d.mime || "");
      if (!/^(image|video)\//.test(mime)) return risposta({ ok: false, errore: "Formato non supportato" });
      const bytes = Utilities.base64Decode(d.dati);
      if (bytes.length > MAX_MB * 1024 * 1024) return risposta({ ok: false, errore: "File troppo grande" });
      const chi = nomeFile(d.nome) || "Ospite";
      const ora = Utilities.formatDate(new Date(), FUSO, "HH.mm.ss");
      const nome = ora + " - " + chi + " - " + (nomeFile(d.file) || "file");
      DriveApp.getFolderById(p.getProperty("CARTELLA"))
        .createFile(Utilities.newBlob(bytes, mime, nome))
        .setDescription("Caricato da " + chi);
      return risposta({ ok: true });
    }

    return risposta({ ok: false, errore: "Richiesta sconosciuta" });
  } catch (err) {
    return risposta({ ok: false, errore: String(err) });
  }
}

function doGet() {
  return risposta({ ok: true, sposi: SPOSI });
}

/* Evita che un testo venga interpretato come formula nel foglio */
function cella(s) {
  return String(s || "").slice(0, 1000).replace(/^[=+\-@]/, "'$&");
}
function nomeFile(s) {
  return String(s || "").replace(/[\\/:*?"<>|\u0000-\u001f]/g, "").trim().slice(0, 120);
}
function risposta(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
