#!/usr/bin/env bash
# Crea shopify/tema-busta.zip da caricare in Shopify (Negozio online → Temi → Aggiungi tema → Carica file zip).
set -euo pipefail
cd "$(dirname "$0")/../shopify/tema"
out=../tema-busta.zip
[ -f "$out" ] && rm -- "$out"
zip -qr "$out" assets config layout locales sections snippets templates
echo "Creato shopify/tema-busta.zip"
