# Inviti di nozze digitali

```
inviti/                       ← pubblicato online (ogni cartella = un invito)
  alessandro-sonia/
    config.js                 ← TUTTI i dati della coppia (nomi, data, luogo, programma, IBAN, link script…)
    index.html                ← busta animata + sito
    foto.html                 ← pagina di caricamento foto (QR sui tavoli)
    luogo.jpg                 ← foto della location
    musica.mp3                ← musica (ora: carillon provvisorio)
    stampa-qr.html            ← cartoncini QR da stampare (generati, vedi sotto)
  guida/index.html            ← guida per gli sposi (/guida/): attivano conferme e foto sul loro Drive
google-apps-script/Codice.gs  ← codice del modello Google che gli sposi copiano
docs/modello-google.md        ← come creare il modello (una volta) e flusso per ogni coppia
strumenti/qr_foto.py          ← genera i cartoncini QR
strumenti/invito_cartaceo.py  ← genera l'invito cartaceo A5 fronte/retro (cartaceo/<sposi>/)
strumenti/stelline.py         ← genera i cartellini per le stelline scintillanti (A4, 9 per foglio)
netlify.toml                  ← configurazione pubblicazione
```

## Flusso per un nuovo invito
1. Copia una cartella esistente in `inviti/<nome1>-<nome2>/`.
2. Modifica `config.js`, sostituisci `luogo.jpg` e `musica.mp3`.
3. Pubblica (push su GitHub, Netlify si aggiorna da solo) e manda la bozza agli sposi.
4. Manda agli sposi il link `https://<sito>/guida/` (o guidali in videochiamata).
5. Quando ti mandano l'URL `/exec`, mettilo in `appsScript` dentro `config.js` e pubblica.
6. Genera i cartoncini QR:
   ```
   pip install qrcode
   python strumenti/qr_foto.py inviti/<sposi> https://<dominio>/<sposi>/foto.html
   ```
   e manda agli sposi il PDF (apri `stampa-qr.html` → Stampa → Salva come PDF).

Anteprima del sito senza busta: aggiungi `#sito` all'indirizzo.

## TODO alessandro-sonia
- scadenza RSVP (ora 31 maggio 2027, da confermare)
- URL dello script degli sposi (`appsScript`)
- brano musicale definitivo (con diritti d'uso)
