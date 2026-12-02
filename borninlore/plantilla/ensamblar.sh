#!/bin/bash
# RECONSTRUCCIÓN (el comando exacto del ensamblado final no quedó guardado en disco).
# Da el mismo formato que final/__SLUG___2min.mp4: H.264 High 1080x1920 30 fps, AAC 48 kHz estéreo ~192k,
# subtítulos quemados (.ass) y audio a -14 LUFS integrado.
# uso: bash herramientas/ensamblar.sh   (necesita frames/, audio/mix_pre.wav y final/subs.ass)
set -e; cd "$(dirname "$0")"
# 1) loudnorm en dos pasadas a -14 LUFS / -1.5 dBTP
J=$(ffmpeg -hide_banner -i audio/mix_pre.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i audio/mix_pre.wav -af "loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,aresample=48000" -c:a pcm_s24le audio/mix_final.wav
# 2) cuadros -> video con subtítulos quemados (fontsdir para Nunito SubBlack) + audio
#    Si renderizaste con SCALE=2 se baja a 1080x1920 con Lanczos antes de quemar subtítulos.
ffmpeg -v error -y -framerate 30 -i frames/f_%05d.jpg -i audio/mix_final.wav \
  -vf "scale=1080:1920:flags=lanczos,ass=final/subs.ass:fontsdir=../proyecto_kratos/fonts" \
  -c:v libx264 -preset slow -crf 18 -profile:v high -pix_fmt yuv420p -r 30 \
  -c:a aac -b:a 192k -ar 48000 -shortest -movflags +faststart final/__SLUG___2min.mp4
ffmpeg -hide_banner -i final/__SLUG___2min.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:" | tail -2
