/**
 * Raccolta conferme e foto per gli inviti — versione "chiavi in mano".
 *
 * Gli sposi fanno una copia di questo progetto e lo pubblicano come App web
 * (Esegui come: Io · Chi ha accesso: Chiunque). Non devono eseguire né modificare nulla:
 * - al primo accesso al link /exec vengono creati nel LORO Drive
 *   il foglio "Conferme" e la cartella "Foto degli invitati";
 * - il link /exec aperto nel browser mostra una pagina con i collegamenti a foglio e cartella.
 *
 * Il sito dell'invito manda le richieste in POST (testo JSON):
 *   { tipo: "rsvp", sposi, nome, presenza, ospiti, note }
 *   { tipo: "foto", sposi, nome, file, mime, dati(base64) }
 */

const MAX_MB = 35;               // dimensione massima di un singolo file
const FUSO = "Europe/Rome";

/* ---------- risorse nel Drive degli sposi (create la prima volta) ---------- */
function risorse(sposi) {
  const p = PropertiesService.getScriptProperties();
  let foglioId = p.getProperty("FOGLIO"), cartellaId = p.getProperty("CARTELLA");
  if (foglioId && cartellaId) return { foglioId, cartellaId };

  const lock = LockService.getScriptLock();
  lock.waitLock(30000);
  try {
    foglioId = p.getProperty("FOGLIO"); cartellaId = p.getProperty("CARTELLA");
    const titolo = "Matrimonio" + (sposi ? " " + sposi : "");
    if (!cartellaId) {
      cartellaId = DriveApp.createFolder(titolo + " – Foto degli invitati").getId();
      p.setProperty("CARTELLA", cartellaId);
    }
    if (!foglioId) {
      const ss = SpreadsheetApp.create(titolo + " – Conferme");
      const sh = ss.getSheets()[0];
      sh.setName("Conferme");
      sh.appendRow(["Data", "Nome", "Risposta", "Persone", "Note / allergie"]);
      sh.setFrozenRows(1);
      sh.getRange(1, 1, 1, 5).setFontWeight("bold").setBackground("#E9E3D7");
      sh.setColumnWidths(1, 5, 190);
      const info = ss.insertSheet("Leggimi");
      info.getRange("A1:B4").setValues([
        ["Matrimonio", sposi || ""],
        ["Conferme", "Le trovate nel foglio \"Conferme\", si aggiornano da sole."],
        ["Foto degli invitati", DriveApp.getFolderById(cartellaId).getUrl()],
        ["Totale persone confermate", "=SUMIFS(Conferme!D:D,Conferme!C:C,\"Ci sarò\")"]
      ]);
      info.getRange("A1:A4").setFontWeight("bold");
      info.setColumnWidth(1, 220); info.setColumnWidth(2, 460);
      foglioId = ss.getId();
      p.setProperty("FOGLIO", foglioId);
    }
  } finally { lock.releaseLock(); }
  return { foglioId, cartellaId };
}

/* ---------- richieste dal sito ---------- */
function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    if (d.sito) return json({ ok: true });                  // trappola anti-spam
    const r = risorse(testo(d.sposi, 80));

    if (d.tipo === "rsvp") {
      const lock = LockService.getScriptLock();
      lock.waitLock(20000);
      try {
        SpreadsheetApp.openById(r.foglioId).getSheetByName("Conferme").appendRow([
          new Date(), cella(d.nome), cella(d.presenza), Number(d.ospiti) || "", cella(d.note)
        ]);
      } finally { lock.releaseLock(); }
      return json({ ok: true });
    }

    if (d.tipo === "foto") {
      const mime = String(d.mime || "");
      if (!/^(image|video)\//.test(mime)) return json({ ok: false, errore: "Formato non supportato" });
      const bytes = Utilities.base64Decode(d.dati);
      if (bytes.length > MAX_MB * 1024 * 1024) return json({ ok: false, errore: "File troppo grande" });
      const chi = testo(d.nome, 60) || "Ospite";
      const ora = Utilities.formatDate(new Date(), FUSO, "HH.mm.ss");
      DriveApp.getFolderById(r.cartellaId)
        .createFile(Utilities.newBlob(bytes, mime, ora + " - " + chi + " - " + (testo(d.file, 120) || "file")))
        .setDescription("Caricato da " + chi);
      return json({ ok: true });
    }
    return json({ ok: false, errore: "Richiesta sconosciuta" });
  } catch (err) {
    return json({ ok: false, errore: String(err) });
  }
}

/* ---------- il link /exec aperto nel browser: pagina di conferma per gli sposi ---------- */
function doGet() {
  const r = risorse("");
  const foglio = SpreadsheetApp.openById(r.foglioId).getUrl();
  const cartella = DriveApp.getFolderById(r.cartellaId).getUrl();
  const html = `<!DOCTYPE html><html><head><meta name="viewport" content="width=device-width,initial-scale=1">
  <style>body{font-family:Georgia,serif;background:#FBF8F1;color:#3A3530;text-align:center;padding:3rem 1.2rem}
  h1{font-weight:400;font-style:italic;font-size:2rem;margin:.4rem 0 1rem}p{color:#6A635B;line-height:1.6}
  a{display:block;max-width:320px;margin:.8rem auto;padding:1rem;background:#9B8B6F;color:#fff;text-decoration:none;letter-spacing:.1em;font-family:sans-serif;font-size:.85rem;text-transform:uppercase}
  .ok{font-size:2.6rem;color:#6B7A66}</style></head><body>
  <div class="ok">✓</div><h1>Tutto pronto!</h1>
  <p>Conferme e foto degli invitati arriveranno qui, nel vostro Google Drive.<br>
  Ora copiate il link di questa pagina (dalla barra degli indirizzi) e mandatelo a chi vi ha preparato l'invito.</p>
  <a href="${foglio}" target="_blank">Apri il foglio delle conferme</a>
  <a href="${cartella}" target="_blank">Apri la cartella delle foto</a></body></html>`;
  return HtmlService.createHtmlOutput(html).setTitle("Raccolta attiva").setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

/* ---------- utilità ---------- */
function cella(s) {               // evita che un testo diventi una formula nel foglio
  return String(s || "").slice(0, 1000).replace(/^[=+\-@]/, "'$&");
}
function testo(s, max) {          // testo sicuro anche per i nomi dei file
  return String(s || "").replace(/[\\/:*?"<>|\u0000-\u001f]/g, "").trim().slice(0, max);
}
function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
