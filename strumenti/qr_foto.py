"""Crea il cartoncino da stampare con il QR per caricare le foto.

Uso:
    pip install qrcode
    python strumenti/qr_foto.py inviti/alessandro-sonia https://<dominio>/alessandro-sonia/foto.html

Crea inviti/<sposi>/stampa-qr.html: aprirlo nel browser e stampare (anche "Salva come PDF").
Ogni foglio A4 contiene 4 cartoncini da ritagliare e mettere sui tavoli.
"""
import io
import re
import sys
from pathlib import Path

import qrcode
import qrcode.image.svg


def main(cartella: str, url: str) -> None:
    config = (Path(cartella) / "config.js").read_text(encoding="utf-8")
    sposi = re.search(r'sposi:\s*\["([^"]+)",\s*"([^"]+)"\]', config).groups()

    qr = qrcode.QRCode(error_correction=qrcode.constants.ERROR_CORRECT_M, border=0,
                       image_factory=qrcode.image.svg.SvgPathImage)
    qr.add_data(url)
    buf = io.BytesIO()
    qr.make_image(fill_color="#3A3530").save(buf)
    svg = re.sub(r"<\?xml[^>]*>", "", buf.getvalue().decode())

    cartoncino = f"""
  <div class="c">
    <div class="o">I vostri ricordi</div>
    <div class="n">{sposi[0]} <span>&amp;</span> {sposi[1]}</div>
    <div class="qr">{svg}</div>
    <p>Inquadrate il codice e condividete con noi<br>le foto e i video della giornata</p>
    <div class="u">{url.split('://')[-1]}</div>
  </div>"""

    html = f"""<!DOCTYPE html><html lang="it"><head><meta charset="utf-8"><title>QR foto · {sposi[0]} & {sposi[1]}</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;1,400&family=Jost:wght@300;400&display=swap" rel="stylesheet">
<style>
 @page{{size:A4;margin:0}} *{{box-sizing:border-box;margin:0}}
 body{{font-family:Jost,sans-serif;font-weight:300;color:#3A3530;background:#eee}}
 .foglio{{width:210mm;height:297mm;margin:0 auto;background:#fff;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}}
 .c{{border:1px dashed #ddd;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:10mm;background:#FBF8F1}}
 .o{{font-size:8pt;letter-spacing:.3em;text-transform:uppercase;color:#9B8B6F}}
 .n{{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:24pt;margin:2mm 0 6mm}} .n span{{color:#9B8B6F;font-size:.7em}}
 .qr svg{{width:52mm;height:52mm;display:block}}
 p{{font-size:9pt;line-height:1.5;margin-top:6mm;color:#6A635B}}
 .u{{font-size:7pt;color:#9B8B6F;margin-top:3mm}}
 @media print{{body{{background:none}}}}
</style></head><body><div class="foglio">{cartoncino * 4}</div></body></html>"""

    out = Path(cartella) / "stampa-qr.html"
    out.write_text(html, encoding="utf-8")
    print(f"Creato {out}")


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2])
