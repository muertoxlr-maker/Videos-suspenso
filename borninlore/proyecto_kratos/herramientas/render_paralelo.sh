#!/bin/bash
# Renderiza todos los cuadros del video en N procesos paralelos (cada uno con su puerto).
# uso: bash herramientas/render_paralelo.sh [N=6] [DUR=137.8]
# salida: frames/f_00000.jpg ... (30 fps, 1080x1920; con SCALE=2 salen a 2160x3840)
cd "$(dirname "$0")/.."; N=${1:-6}; DUR=${2:-137.8}; mkdir -p frames logs
for ((i=0;i<N;i++)); do
  t0=$(python3 -c "print(round($DUR*$i/$N*30)/30)"); t1=$(python3 -c "print(round($DUR*($i+1)/$N*30)/30)")
  node anim/render.mjs $t0 $t1 frames $((9300+i)) > logs/r$i.log 2>&1 &
done
wait; ls frames | wc -l
