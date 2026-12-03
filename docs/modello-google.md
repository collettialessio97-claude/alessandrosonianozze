# Modello Google per conferme e foto (da fare una volta sola)

Il modello è un progetto Apps Script nel TUO account che gli sposi copiano nel loro.
Le copie sono indipendenti: foto e conferme finiscono solo nel Drive degli sposi.

## Creare il modello
1. Vai su https://script.google.com → **Nuovo progetto**.
2. Rinominalo **Inviti – Raccolta conferme e foto**.
3. Incolla tutto `google-apps-script/Codice.gs` e salva.
4. **Non** pubblicarlo e **non** eseguirlo dal modello.
5. **Condividi** (icona omino in alto) → Accesso generale: **Chiunque abbia il link** → **Visualizzatore**.
6. Copia il link e mettilo in `LINK_MODELLO` dentro `inviti/guida/index.html` (o mandalo a Claude).

## Provare (prima di darlo ai clienti)
Fai tu i passi della guida (`/guida/`) **partendo dalla copia**, con il tuo account:
apri il link /exec → pagina "Tutto pronto!" → metti il link in `appsScript` nel `config.js`
dell'invito → manda una conferma e carica una foto dal telefono → controlla foglio e cartella.

## Per ogni coppia
1. Mandi agli sposi il link `https://<sito>/guida/` (o li guidi in videochiamata).
2. Ti rimandano il link `/exec`: lo metti in `appsScript` nel loro `config.js` e pubblichi.
3. Generi i cartoncini QR (`strumenti/qr_foto.py`).

## Se cambi il codice
Le copie già fatte non si aggiornano: gli sposi esistenti tengono la loro versione.
Aggiorna il modello solo per i nuovi clienti.
