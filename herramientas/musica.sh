#!/usr/bin/env bash
# Descarga música de Kevin MacLeod (incompetech.com), licencia CC BY 4.0, y la mete en la APK.
# Si una pista falla, se omite y la compilación sigue.
set -u
D=app/src/main/assets/musica
command -v ffmpeg >/dev/null || { sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg; } >/dev/null 2>&1 || true
titulos=("Volatile Reaction" "Movement Proposition" "Harmful or Fatal" "Killers" "Cut and Run" "Ready Aim Fire" "The Complex" "Hitman" "Exit the Premises" "Take a Chance" "Rhinoceros" "Full On")
n=0; lista=""
for t in "${titulos[@]}"; do
  [ "$n" -ge 8 ] && break
  url="https://incompetech.com/music/royalty-free/mp3-royaltyfree/${t// /%20}.mp3"
  if curl -fsSL --retry 2 -m 90 -o /tmp/p.mp3 "$url" && [ "$(stat -c%s /tmp/p.mp3)" -gt 500000 ]; then
    f="p$n.mp3"
    ffmpeg -loglevel error -y -i /tmp/p.mp3 -vn -b:a 112k "$D/$f" 2>/dev/null || cp /tmp/p.mp3 "$D/$f"
    lista="$lista{n:\"$t\",f:\"musica/$f\"},"; n=$((n+1)); echo "::notice::Pista incluida: $t"
  else
    echo "::warning::Pista no disponible: $t"
  fi
done
echo "window.PISTAS=[${lista%,}];" > "$D/lista.js"
echo "::notice::Total de pistas: $n"
