#!/bin/bash
# Renderiza los cuadros de Leon en 4 procesos, mezcla el audio, hace los subtítulos y arma el MP4.
cd "$(dirname "$0")"; export CHROME=${CHROME:-/opt/pw-browsers/chromium-1243/chrome-linux64/chrome}
N=4; DUR=$(sed -n "s/^const DUR = \([0-9.]*\);.*/\1/p" anim/shots.js); mkdir -p frames logs; rm -f frames/*.jpg
for ((i=0;i<N;i++)); do
  t0=$(python3 -c "print(round($DUR*$i/$N*30)/30)"); t1=$(python3 -c "print(round($DUR*($i+1)/$N*30)/30)")
  node anim/render.mjs $t0 $t1 frames $((9700+i)) > logs/r$i.log 2>&1 &
done
wait; ls frames | wc -l
python3 mix.py && python3 make_ass.py && bash ensamblar.sh
