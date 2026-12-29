"""Crea i cartellini per le stelline scintillanti (sparkler), in linea con l'invito.

Uso:
    python strumenti/stelline.py inviti/alessandro-sonia

Legge i dati da inviti/<sposi>/config.js (serve Node.js) e crea
cartaceo/<sposi>/stelline.html e cartaceo/<sposi>/stelline.pdf (serve Playwright):
fogli A4 con 9 cartellini 6 x 9 cm, segni di taglio e i due fori da fare
con una perforatrice per infilare la stellina.
"""
import json
import subprocess
import sys
from datetime import datetime
from pathlib import Path

STELLA = ('<svg class="stella" viewBox="0 0 20 20"><path d="M10 0C10.8 6.5 13.5 9.2 20 10C13.5 10.8 10.8 13.5 '
          '10 20C9.2 13.5 6.5 10.8 0 10C6.5 9.2 9.2 6.5 10 0Z" fill="{}"/></svg>')

PER_FOGLIO = 9


def leggi_config(cartella: Path) -> dict:
    js = (cartella / "config.js").read_text(encoding="utf-8")
    out = subprocess.run(["node", "-e", js + "\nprocess.stdout.write(JSON.stringify(INVITO))"],
                         capture_output=True, text=True, check=True).stdout
    return json.loads(out)


def cartellino(s1: str, s2: str, data: str) -> str:
    return f"""<div class="tag">
  <span class="foro su"></span>
  <div class="frase">Fai brillare<br>il nostro amore</div>
  {STELLA.format("#C9A961")}
  <div class="nomi">{s1} &amp; {s2}</div>
  <div class="data">{data}</div>
  {STELLA.format("#8C9C84")}
  <div class="frase">Accendimi<br>al taglio<br>della torta</div>
  <span class="foro giu"></span>
</div>"""


def html(c: dict, copie: int) -> str:
    s1, s2 = c["sposi"]
    d = datetime.fromisoformat(c["data"])
    data = f"{d.day:02d} · {d.month:02d} · {d.year % 100:02d}"
    tags = [cartellino(s1, s2, data)] * copie
    fogli = "".join('<section class="foglio">' + "".join(tags[i:i + PER_FOGLIO]) + "</section>"
                    for i in range(0, len(tags), PER_FOGLIO))
    return f"""<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><title>Stelline · {s1} & {s2}</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;1,400&family=Jost:wght@300;400&display=swap" rel="stylesheet">
<style>
@page{{size:A4;margin:0}}
*{{box-sizing:border-box;margin:0;padding:0}}
body{{font-family:Jost,sans-serif;color:#3A3530}}
.foglio{{width:210mm;height:297mm;display:grid;grid-template-columns:repeat(3,60mm);grid-auto-rows:90mm;
  justify-content:center;align-content:center;page-break-after:always}}
.tag{{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;
  outline:.1mm dashed #CFC6B8;background:#fff;padding:0 6mm}}
.tag::before{{content:"";position:absolute;inset:3.2mm;border:.2mm solid #E2D6C2;pointer-events:none}}
.foro{{position:absolute;left:50%;width:5mm;height:5mm;margin-left:-2.5mm;border-radius:50%;border:.2mm solid #B9AE9C}}
.foro.su{{top:7mm}}.foro.giu{{bottom:7mm}}
.frase{{font-size:6.6pt;font-weight:400;letter-spacing:.26em;text-transform:uppercase;line-height:1.55;color:#4A443D}}
.stella{{width:3.4mm;height:3.4mm;margin:3.2mm 0}}
.nomi{{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:17pt;line-height:1.1}}
.data{{font-size:6.8pt;letter-spacing:.3em;color:#9B8B6F;margin-top:1.2mm}}
</style></head><body>{fogli}</body></html>"""


def main(cartella: str, copie: int = PER_FOGLIO) -> None:
    src = Path(cartella)
    c = leggi_config(src)
    out = Path("cartaceo") / src.name
    out.mkdir(parents=True, exist_ok=True)
    pagina, pdf = out / "stelline.html", out / "stelline.pdf"
    pagina.write_text(html(c, copie), encoding="utf-8")
    subprocess.run(["node", "-e", f"""
const {{ chromium }} = require('playwright');
(async () => {{ const b = await chromium.launch(); const p = await b.newPage();
  await p.goto('file://{pagina.resolve()}', {{ waitUntil: 'networkidle' }}); await p.evaluate(() => document.fonts.ready);
  await p.pdf({{ path: '{pdf.resolve()}', preferCSSPageSize: true, printBackground: true }}); await b.close(); }})();
"""], check=True)
    print(f"Creato {pdf}")


if __name__ == "__main__":
    if len(sys.argv) not in (2, 3):
        sys.exit(__doc__)
    main(sys.argv[1], int(sys.argv[2]) if len(sys.argv) == 3 else PER_FOGLIO)
