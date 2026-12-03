# Negozio Shopify – Cloud Wedding

Tema su misura **"Busta"** (`shopify/tema/`), con lo stesso stile degli inviti:
avorio, salvia, oro/tortora, Cormorant Garamond + Jost (font caricati dal tema,
niente Google Fonts esterni).

```
shopify/tema/
  layout/theme.liquid           ← struttura di tutte le pagine
  sections/
    hero-busta.liquid           ← apertura con busta che si apre al tocco (ceralacca, foglie)
    demo-invito.liquid          ← telefono con dentro l'invito demo vero (iframe)
    caratteristiche.liquid      ← griglia "cosa c'è dentro"
    passaggi.liquid             ← come funziona, in 4 passi
    pacchetti.liquid            ← pacchetti e prezzi (collegati ai prodotti Shopify)
    faq.liquid                  ← domande frequenti (con dati strutturati per Google)
    banner-finale.liquid        ← invito all'azione finale
    main-product.liquid         ← pagina prodotto: chiede nomi + data, poi vai al pagamento
    main-dati-coppia.liquid     ← QUESTIONARIO POST-ACQUISTO (genera il config.js)
    main-contatti.liquid, main-cart.liquid, …
  assets/questionario.js        ← logica del questionario
  templates/index.json          ← home già composta con tutti i testi
```

## Il percorso del cliente

1. **Home** → apre la busta, prova la **demo** nel telefono, guarda i **pacchetti**.
2. **Pagina prodotto** → scrive *nomi degli sposi* e *data* (finiscono nell'ordine) → **Acquista** porta dritto al pagamento.
3. **Email di conferma ordine** → bottone **"Compila i dati dell'invito"** → `/pages/dati-coppia?ordine=#1001`.
4. **Questionario** (si salva sul telefono, si può finire dopo) → le risposte arrivano **a te per email**,
   con in fondo il campo **"Config invito"**: è il `config.js` già compilato, da incollare in
   `inviti/<nome1>-<nome2>/config.js`. Controlla i `TODO` (foto, brano, testi da scrivere).
5. Da lì segui il flusso del README principale (bozza, guida Drive, QR).

## Configurazione (una volta)

### 1. Pubblica l'invito demo
`inviti/demo/` è un invito con coppia e luogo inventati (Giulia & Marco) e `demo: true`
in `config.js`: RSVP e foto mostrano un messaggio di prova invece di inviare dati.
Dopo il push è online su `https://<dominio-inviti>/demo/`.
> ⚠️ `musica.mp3` è il carillon provvisorio: per un negozio serve un brano con licenza commerciale.

### 2. Crea il negozio e carica il tema
1. Su Shopify: **Impostazioni → Negozio**: nome **Cloud Wedding**, valuta EUR, lingua italiano.
2. Crea lo zip: `./strumenti/zip_tema.sh` → `shopify/tema-busta.zip`.
3. **Negozio online → Temi → Aggiungi tema → Carica file zip** → **Pubblica**.
4. **Personalizza**:
   - *Impostazioni tema → Marchio*: la ceralacca del marchio è già "C | W" (o carica un logo), favicon.
   - *Negozio online → Preferenze*: titolo della home **Cloud Wedding – Inviti digitali per il tuo matrimonio** e una meta descrizione.
   - Sezione **Demo dell'invito**: incolla `https://<dominio-inviti>/demo/`.
   - Sezione **Pacchetti e prezzi**: per ogni pacchetto scegli il **prodotto** (vedi sotto):
     prezzo e link arrivano da lì. Le voci "cosa include" si modificano nel riquadro (una per riga, `-` davanti = non inclusa).
   - Modello **Prodotto**: incolla lo stesso link demo in "Link all'invito demo".

### 3. Prodotti (uno per pacchetto)
**Prodotti → Aggiungi prodotto**, per ciascuno: Essenziale, Completo, Su misura.
- Prezzo (proposta: 149 / 229 / 349 €, IVA inclusa — decidi tu).
- **Togli la spunta "Questo è un prodotto fisico"** (niente spedizione).
- **Inventario**: non monitorare la quantità.
- Immagini: screenshot dell'invito sul telefono (busta chiusa, sito, RSVP).
- Aggiungili al canale *Negozio online*.

### 4. Pagine
**Negozio online → Pagine → Aggiungi pagina**:
| Titolo | Modello | Indirizzo |
|---|---|---|
| I dati del vostro invito | `page.dati-coppia` | `dati-coppia` |
| Contatti | `page.contatti` | `contatti` |

Nel contenuto della pagina dati-coppia scrivi un'introduzione breve (es. "Ci vogliono circa dieci minuti…").
La pagina **non va nel menu**: ci si arriva dall'email d'ordine.

**Menu** (Negozio online → Navigazione → Main menu): `L'invito` → `/#invito`, `Demo` → `/#demo`,
`Come funziona` → `/#come-funziona`, `Prezzi` → `/#pacchetti`, `Domande` → `/#domande`, `Contatti` → `/pages/contatti`.
Menu *Footer*: le policy (sotto) + Contatti.

### 5. Email di conferma ordine → link al questionario
**Impostazioni → Notifiche → Notifiche ai clienti → Conferma dell'ordine → Modifica codice**.
Cerca `{% if order_status_url %}` (il bottone "Visualizza il tuo ordine") e **subito prima** incolla:

```liquid
<table class="row actions" style="margin-bottom:24px"><tr><td class="actions__cell">
  <p style="font-size:16px;margin-bottom:12px"><strong>Prossimo passo:</strong> raccontateci i dettagli del vostro invito (circa 10 minuti).</p>
  <table class="button main-action-cell"><tr>
    <td class="button__cell"><a href="{{ shop.url }}/pages/dati-coppia?ordine={{ order.name | url_encode }}" class="button__text">Compila i dati dell'invito</a></td>
  </tr></table>
</td></tr></table>
```
Salva e usa **Invia email di prova** per controllare il bottone.

### 6. Dove arrivano le risposte
Il questionario usa il modulo contatti di Shopify: le email arrivano all'**email del negozio**
(Impostazioni → Generali → *Email dello store / mittente*). Se finiscono nello spam, aggiungi il
mittente ai contatti. Per allegare la foto della location gli sposi rispondono all'email d'ordine.

### 7. Pagamenti e obblighi
- **Impostazioni → Pagamenti**: Shopify Payments (carte, Apple Pay, Google Pay) + PayPal.
- **Impostazioni → Policy**: genera e rivedi Privacy, Termini, Rimborsi, Contatti.
  Nei termini scrivi che si tratta di un **servizio digitale personalizzato**: il recesso di 14 giorni
  non si applica a beni confezionati su misura (art. 59 Codice del Consumo) — fattelo confermare dal commercialista.
- **Footer → Dati legali**: P. IVA (obbligatoria se vendi come attività).
- **Cookie**: attiva il banner di Shopify (Impostazioni → Privacy dei clienti) per i clienti UE.
- Imposte: prezzi IVA inclusa (Impostazioni → Imposte e dazi).

### 8. Dominio
**Impostazioni → Domini → Collega dominio esistente** (quello del brand). Gli inviti restano sul
dominio Netlify separato, come deciso.

### 9. Prova completa prima di aprire
Attiva il **gateway di prova** (Shopify Payments in modalità test), fai un ordine, controlla:
email con bottone → questionario con numero d'ordine già compilato → email ricevuta con "Config invito" →
incolla in una cartella di prova e apri l'invito.

## Modificare il tema
- Testi, immagini, ordine delle sezioni: **dall'editor di Shopify**, senza toccare il codice.
- Se cambi i file in `shopify/tema/`: rifai lo zip e ricaricalo (o usa Shopify CLI:
  `shopify theme push --path shopify/tema`). Attenzione: ricaricare sovrascrive le personalizzazioni
  fatte nell'editor su *quel* tema; carica come tema nuovo e ripeti le impostazioni, oppure prima
  `shopify theme pull` per scaricarle.
- Controllo errori: `shopify theme check --path shopify/tema`.
