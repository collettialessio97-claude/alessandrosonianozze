"""Crea l'invito cartaceo (A5, fronte e retro) in linea con quello digitale.

Uso:
    pip install qrcode
    python strumenti/invito_cartaceo.py inviti/alessandro-sonia https://<sito>/

Legge i dati da inviti/<sposi>/config.js (serve Node.js) e crea
in cartaceo/<sposi>/ due versioni: invito-cartaceo.pdf (retro con QR)
e invito-cartaceo-completo.pdf (retro con tutte le informazioni, per chi non usa il telefono) (serve Playwright).
"""
import io
import json
import re
import subprocess
import sys
from datetime import datetime
from pathlib import Path

import qrcode
import qrcode.image.svg

MESI = ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio",
        "agosto", "settembre", "ottobre", "novembre", "dicembre"]

RAMETTO = ('<svg class="rametto" viewBox="0 0 92 22" fill="none" stroke="currentColor" stroke-width="1" '
           'stroke-linecap="round"><path d="M4 12c20 0 54-1 84-2"/><path d="M24 12c3-5 8-7 13-7M38 11.5c3-5 8-7 13-7'
           'M52 11c3-5 8-7 13-7M30 12c3 4 7 5 12 5M45 11.5c3 4 7 5 12 5M60 11c3 4 7 5 12 5"/>'
           '<circle cx="88" cy="10" r="2" fill="currentColor" stroke="none"/></svg>')


def sigillo(i1: str, i2: str) -> str:
    return f"""<svg class="sigillo" viewBox="124 124 152 164"><defs>
<radialGradient id="oroP" cx="36%" cy="30%" r="80%"><stop offset="0" stop-color="#F6E2AE"/><stop offset=".35" stop-color="#DDBB78"/><stop offset=".75" stop-color="#B88F4B"/><stop offset="1" stop-color="#8C6A31"/></radialGradient>
<radialGradient id="oroPin" cx="60%" cy="70%" r="75%"><stop offset="0" stop-color="#E6C886"/><stop offset=".6" stop-color="#CFA963"/><stop offset="1" stop-color="#A9823F"/></radialGradient></defs>
<path fill="url(#oroP)" d="M200 128c12 0 16 5 26 7s18 0 25 8 5 15 10 22 13 10 13 22-7 14-8 24 6 16 0 26-15 8-22 15-8 15-20 17-16-4-25-4-16 7-26 3-8-13-17-17-17-5-21-14 4-16 3-25-9-15-6-25 13-10 17-18 3-16 11-21 16 1 24-2 14-15 26-15z"/>
<circle cx="200" cy="205" r="50" fill="url(#oroPin)"/>
<circle cx="200" cy="205" r="50" fill="none" stroke="#8A6630" stroke-width="2.4" opacity=".7"/>
<circle cx="200" cy="205" r="51.8" fill="none" stroke="#FBE7B4" stroke-width="1.2" opacity=".7"/>
<g font-family="Cormorant Garamond,serif" font-weight="500" font-size="48" text-anchor="middle">
<text x="179" y="222" fill="#6A4C1E" opacity=".8" transform="translate(1.3 1.6)">{i1}</text><text x="221" y="222" fill="#6A4C1E" opacity=".8" transform="translate(1.3 1.6)">{i2}</text>
<text x="179" y="222" fill="#E4C484">{i1}</text><text x="221" y="222" fill="#E4C484">{i2}</text>
<path d="M200 176v56" stroke="#6A4C1E" stroke-width="2" opacity=".8" transform="translate(1 1)"/><path d="M200 176v56" stroke="#E9CD90" stroke-width="1.6"/></g>
<ellipse cx="168" cy="160" rx="22" ry="9" fill="#FFF6DC" opacity=".35" transform="rotate(-35 168 160)"/></svg>"""


def leggi_config(cartella: Path) -> dict:
    js = (cartella / "config.js").read_text(encoding="utf-8")
    out = subprocess.run(["node", "-e", js + "\nprocess.stdout.write(JSON.stringify(INVITO))"],
                         capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def qr_svg(url: str) -> str:
    q = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=0,
                      image_factory=qrcode.image.svg.SvgPathImage)
    q.add_data(url)
    buf = io.BytesIO()
    q.make_image(fill_color="#3A3530").save(buf)
    return re.sub(r"<\?xml[^>]*>", "", buf.getvalue().decode())


def retro_completo(c: dict) -> str:
    """Retro con tutte le informazioni scritte, per chi non usa il telefono."""
    s1, s2 = c["sposi"]
    prog = "".join(f'<li><span class="o">{(p["ora"] or "a seguire").replace(":", ".")}</span>'
                   f'<span class="t">{p["titolo"]}</span></li>' for p in c["programma"])
    dc, rg, lg = c["dressCode"], c["regalo"], c["luogo"]
    colori = ", ".join(n.lower() for n, _ in dc["colori"])
    pallini = "".join(f'<i style="background:{h}"></i>' for _, h in dc["colori"])
    return f"""<section class="pagina completo">
  <div class="occhiello">Il programma</div>
  <ul class="prog">{prog}</ul>
  <p class="nota">{lg["nome"]} · {lg["indirizzo"]}</p>
  {RAMETTO}
  <div class="occhiello">Come vestirsi · {dc["occhiello"].lower()}</div>
  <p class="blocco">Nessun obbligo, venite come vi sentite più a vostro agio. Se volete un'ispirazione, amiamo i colori delle colline: {colori}.</p>
  <div class="pallini">{pallini}</div>
  {RAMETTO}
  <div class="occhiello">Lista nozze</div>
  <p class="blocco">{rg["testo"]}</p>
  <p class="iban">IBAN {rg["iban"]}<br><span>intestato a {rg["intestatario"].replace(" / ", " e ")}</span></p>
  {RAMETTO}
  <p class="rsvp">Vi chiediamo gentilmente di farci sapere<br>se sarete dei nostri entro il {c["rsvp"]["entro"]}</p>
  <div class="firma">{s1} &amp; {s2}</div>
</section>"""


def html(c: dict, url: str, completo: bool = False) -> str:
    s1, s2 = c["sposi"]
    d = datetime.fromisoformat(c["data"])
    data = f'{c.get("giornoSettimana", "")} {d.day} {MESI[d.month - 1]} {d.year}'.strip()
    ora = d.strftime("ore %H:%M").replace(":", ".")
    cit = re.sub(r"\*([^*]+)\*", r"<em>\1</em>", c["citazioneApertura"]).replace("\n", "<br>")
    luogo = c["luogo"]
    retro = retro_completo(c) if completo else f"""<section class="pagina">
  <div class="occhiello">Tutti i dettagli</div>
  <div class="titolo">Il nostro invito digitale</div>
  <p class="testo">Inquadrate il codice con il telefono: troverete il programma della giornata, la mappa, qualche consiglio per vestirsi e la lista nozze, e potrete confermare la vostra presenza.</p>
  <div class="qr">{qr_svg(url)}</div>
  <div class="url">{url.split("://")[-1].rstrip("/")}</div>
  {RAMETTO}
  <p class="rsvp">Vi chiediamo gentilmente di confermare<br>entro il {c["rsvp"]["entro"]}</p>
  <div class="firma">{s1} &amp; {s2}</div>
  <div class="piccolo">{d.day:02d} · {d.month:02d} · {d.year}</div>
</section>
"""
    return f"""<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><title>Invito cartaceo · {s1} & {s2}</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Jost:wght@300;400&display=swap" rel="stylesheet">
<style>
@page{{size:148mm 210mm;margin:0}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{background:#ddd;font-family:Jost,sans-serif;font-weight:300;color:#3A3530}}
.pagina{{width:148mm;height:210mm;margin:0 auto 8mm;background:#fff;position:relative;overflow:hidden;
  display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:16mm 14mm;page-break-after:always}}
.pagina::before{{content:"";position:absolute;inset:7mm;border:.3mm solid #D4C5B0}}
.pagina::after{{content:"";position:absolute;inset:8.4mm;border:.15mm solid #E6DCC8}}
.occhiello{{font-size:7pt;font-weight:400;letter-spacing:.34em;text-transform:uppercase;color:#9B8B6F}}
.sigillo{{width:25mm;height:auto;margin-bottom:6mm}}
.nomi{{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:38pt;line-height:1.02;margin:3mm 0 1mm}}
.e{{font-family:'Cormorant Garamond',serif;font-style:italic;color:#9B8B6F;font-size:18pt;line-height:1}}
.rametto{{width:22mm;height:5.5mm;color:#6B7A66;margin:5mm auto}}
.cit{{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:12.5pt;line-height:1.45;color:#3A3530}}
.cit em{{color:#9B8B6F}}
.data{{font-family:'Cormorant Garamond',serif;font-size:15pt;letter-spacing:.06em;margin-top:1mm}}
.ora{{font-size:8.5pt;letter-spacing:.3em;text-transform:uppercase;color:#6A635B;margin-top:1.2mm}}
.luogo{{font-family:'Cormorant Garamond',serif;font-size:14pt;margin-top:5mm;line-height:1.2}}
.indirizzo{{font-size:8pt;color:#6A635B;margin-top:1mm;letter-spacing:.04em}}
.titolo{{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:22pt;margin:2.5mm 0 4mm}}
.testo{{font-size:8.6pt;line-height:1.65;color:#6A635B;max-width:96mm}}
.qr{{width:38mm;height:38mm;margin:7mm auto 3mm;padding:3mm;background:#fff;border:.25mm solid #E6DCC8}}
.qr svg{{width:100%;height:100%;display:block}}
.url{{font-size:6.8pt;color:#9B8B6F;letter-spacing:.03em}}
.rsvp{{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:12.5pt;line-height:1.4;margin-top:1mm}}
.firma{{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:17pt;color:#9B8B6F;margin-top:6mm}}
.piccolo{{font-size:7pt;letter-spacing:.34em;color:#6A635B;margin-top:1.5mm}}

.completo{{justify-content:center;padding:14mm 15mm}}
.completo .occhiello{{font-size:8pt;color:#8A7A5E}}
.completo .rametto{{margin:3.2mm auto}}
.prog{{list-style:none;margin:2.5mm 0 1.5mm;width:84mm}}
.prog li{{display:flex;align-items:baseline;gap:4mm;padding:.9mm 0;border-bottom:.15mm dotted #D4C5B0}}
.prog li:last-child{{border:0}}
.prog .o{{width:22mm;text-align:right;font-size:9.5pt;letter-spacing:.06em;color:#6B7A66;font-weight:400}}
.prog .t{{font-family:'Cormorant Garamond',serif;font-size:14pt;text-align:left}}
.nota{{font-size:9pt;color:#5A544C}}
.blocco{{font-size:10pt;line-height:1.5;color:#4A443D;max-width:104mm;margin-top:1.8mm}}
.pallini{{display:flex;gap:2.5mm;justify-content:center;margin-top:2mm}}
.pallini i{{width:5mm;height:5mm;border-radius:50%;border:.2mm solid #CFC3AE}}
.iban{{font-size:10.5pt;letter-spacing:.05em;margin-top:2mm;font-weight:400;color:#3A3530}}
.iban span{{font-size:9pt;letter-spacing:0;font-weight:300;color:#5A544C}}
.completo .rsvp{{font-size:14pt}}
.completo .firma{{margin-top:3.5mm}}
@media print{{body{{background:none}}.pagina{{margin:0}}}}
</style></head><body>

<section class="pagina">
  {sigillo(*c["iniziali"])}
  <div class="occhiello">Ci sposiamo</div>
  <div class="nomi">{s1}</div><div class="e">&amp;</div><div class="nomi">{s2}</div>
  {RAMETTO}
  <p class="cit">«{cit}»</p>
  {RAMETTO}
  <div class="data">{data}</div>
  <div class="ora">{ora}</div>
  <div class="luogo">{luogo["nome"]}</div>
  <div class="indirizzo">{luogo["indirizzo"]}</div>
</section>

{retro}
</body></html>"""


def main(cartella: str, url: str) -> None:
    src = Path(cartella)
    c = leggi_config(src)
    out = Path("cartaceo") / src.name
    out.mkdir(parents=True, exist_ok=True)
    for completo, nome in ((False, "invito-cartaceo"), (True, "invito-cartaceo-completo")):
        pagina = out / f"{nome}.html"
        pagina.write_text(html(c, url, completo), encoding="utf-8")
        stampa(pagina, out / f"{nome}.pdf")


def stampa(pagina: Path, pdf: Path) -> None:
    subprocess.run(["node", "-e", f"""
const {{ chromium }} = require('playwright');
(async () => {{ const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://{pagina.resolve()}', {{ waitUntil: 'networkidle' }}); await p.evaluate(() => document.fonts.ready);
  await p.pdf({{ path: '{pdf.resolve()}', preferCSSPageSize: true, printBackground: true }}); await b.close(); }})();
"""], check=True)
    print(f"Creato {pdf}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
