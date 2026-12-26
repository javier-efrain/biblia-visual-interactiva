#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
for folder in static/miniaturas static/banners; do
  while IFS= read -r -d '' source; do
    target="${source%.png}.webp"
    tmp="$target.tmp"
    cwebp -quiet -q 95 -m 6 "$source" -o "$tmp"
    mv "$tmp" "$target"
    printf '%s: %s -> %s bytes\n' "$source" "$(wc -c < "$source")" "$(wc -c < "$target")"
  done < <(find "$folder" -type f \( -name 'marcos-01-01-*.png' -o -name 'marcos-01-02-*.png' -o -name 'marcos-01-03-*.png' \) -print0)
done
for block in marcos-01-01 marcos-01-02 marcos-01-03; do
  for name in contexto exegesis ensenanza devocional; do
    test -s "static/miniaturas/$block-$name.webp"
  done
  test -s "static/banners/$block-banner.webp"
done

# Los recursos del estudio son opcionales desde el formato BVI 3.0.
# Conservamos la conversión histórica de los paquetes completos en PNG.
for folder in static/images/estudios/*; do
  test -d "$folder" || continue
  if test -f "$folder/banner.png"; then
    for name in banner contexto exegesis ensenanza devocional; do
      source="$folder/$name.png"
      test -s "$source"
      cwebp -quiet -q 95 -m 6 "$source" -o "${source%.png}.webp"
    done
  fi
  # Validar cada WebP presente, incluso si el estudio tiene solo banner,
  # solo RVE o una selección de miniaturas. No reconvertir archivos aprobados.
  for source in "$folder"/*.webp; do
    test -e "$source" || continue
    test -s "$source"
    webpinfo -quiet "$source"
  done
done
