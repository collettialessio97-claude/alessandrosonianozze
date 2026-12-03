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
google-apps-script/Codice.gs  ← script da far installare agli sposi (conferme + foto su Drive)
docs/guida-sposi.md           ← guida passo passo per gli sposi
strumenti/qr_foto.py          ← genera i cartoncini QR
netlify.toml                  ← configurazione pubblicazione
```

## Flusso per un nuovo invito
1. Copia una cartella esistente in `inviti/<nome1>-<nome2>/`.
2. Modifica `config.js`, sostituisci `luogo.jpg` e `musica.mp3`.
3. Pubblica (push su GitHub, Netlify si aggiorna da solo) e manda la bozza agli sposi.
4. Manda agli sposi `Codice.gs` (con `SPOSI` aggiornato) e la guida `docs/guida-sposi.md`.
5. Quando ti mandano l'URL `/exec`, mettilo in `appsScript` dentro `config.js` e pubblica.
6. Genera i cartoncini QR:
   ```
   pip install qrcode
   python strumenti/qr_foto.py inviti/<sposi> https://<dominio>/<sposi>/foto.html
   ```
   e manda agli sposi il PDF (apri `stampa-qr.html` → Stampa → Salva come PDF).

Anteprima del sito senza busta: aggiungi `#sito` all'indirizzo.

## TODO alessandro-sonia
- orari del programma, scadenza RSVP
- IBAN
- URL dello script degli sposi (`appsScript`)
- brano musicale definitivo (con diritti d'uso)
