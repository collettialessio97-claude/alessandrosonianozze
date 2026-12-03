# Conferme e foto nel vostro Google Drive

Con questa configurazione, che si fa una volta sola in circa 10 minuti:

- **le conferme di presenza** arrivano in un **Foglio Google** nel vostro Drive, aggiornato in tempo reale;
- **le foto e i video** caricati dagli invitati (tramite il QR sui tavoli) finiscono in una **cartella del vostro Drive**.

Gli invitati non hanno bisogno di nessun account. Non ci sono costi né abbonamenti.

Vi serve un computer e l'account Google su cui volete ricevere tutto.

---

## 1. Create lo script

1. Andate su **https://script.google.com** ed entrate con il vostro account Google.
2. Cliccate **Nuovo progetto**.
3. In alto, al posto di "Progetto senza titolo", scrivete **Matrimonio**.
4. Cancellate tutto il testo che c'è nell'editor e **incollate il codice** che vi abbiamo mandato (file `Codice.gs`).
5. Cliccate l'icona del **dischetto** (Salva).

## 2. Create cartella e foglio

1. In alto, accanto al pulsante **Esegui**, controllate che sia selezionata la funzione **setup**.
2. Cliccate **Esegui**.
3. Google vi chiederà il permesso:
   - **Rivedi autorizzazioni** → scegliete il vostro account;
   - se compare "Google non ha verificato questa app", cliccate **Avanzate** e poi **Vai a Matrimonio (non sicuro)**. È normale: l'app è vostra e la usate solo voi;
   - cliccate **Consenti**.
4. In basso compaiono due link: la **cartella delle foto** e il **foglio delle conferme**. Li trovate anche nel vostro Drive.

## 3. Pubblicate lo script

1. In alto a destra: **Esegui il deployment** → **Nuovo deployment**.
2. Cliccate l'ingranaggio accanto a "Seleziona tipo" → **App web**.
3. Impostate:
   - **Esegui come:** Io (il vostro indirizzo)
   - **Chi può accedere:** **Chiunque**
4. Cliccate **Esegui il deployment** (se ve lo chiede, autorizzate di nuovo come prima).
5. Copiate l'**URL dell'app web**, quello che finisce con **/exec**, e **mandatecelo**.

Fatto! Lo inseriamo nell'invito e da quel momento conferme e foto arrivano a voi.

---

## Domande frequenti

**Dove vedo chi ha confermato?**
Nel Foglio "Matrimonio … – Conferme" sul vostro Drive. Potete ordinare, filtrare e scaricarlo in Excel (File → Scarica).

**Dove trovo le foto?**
Nella cartella "Matrimonio … – Foto degli invitati". Ogni file ha nel nome l'ora e il nome di chi l'ha caricato. Per scaricarle tutte: tasto destro sulla cartella → Scarica.

**Quanto spazio serve?**
Un account Google gratuito ha 15 GB, condivisi con Gmail e Google Foto. Con tanti video si può riempire. Se succede, potete attivare Google One da 100 GB (circa 2 € al mese) anche solo per qualche mese.

**C'è un limite per i video?**
Massimo 35 MB per file, cioè circa 1–2 minuti di video dal telefono. Le foto non hanno problemi.

**Chi vede le mie foto e il foglio?**
Solo voi. Gli invitati possono solo inviare: non vedono né le foto degli altri né il foglio.

**Dopo il matrimonio?**
Quando avete raccolto tutto, potete disattivare la ricezione: script.google.com → Esegui il deployment → Gestisci deployment → Archivia. Se volete, dopo qualche mese cancellate dal foglio i dati degli invitati (telefoni, allergie).
