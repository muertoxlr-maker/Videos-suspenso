#!/bin/bash
# Arma la carpeta de un video nuevo «¿Y si nacieras como…?»
# uso: bash borninlore/nuevo_video.sh <slug> "<Nombre>" "<Juego>"      ej: bash borninlore/nuevo_video.sh joel "Joel" "The Last of Us"
set -e; cd "$(dirname "$0")"
S="$1"; N="$2"; J="$3"; [ -z "$S" ] || [ -z "$N" ] && { echo "uso: $0 <slug> \"<Nombre>\" \"<Juego>\""; exit 1; }
[ -e "$S" ] && { echo "ya existe borninlore/$S"; exit 1; }
mkdir -p $S/src $S/anim $S/audio $S/stills $S/final
NM=$(echo "$N" | tr '[:lower:]' '[:upper:]')
r(){ sed -e "s#__SLUG__#$S#g" -e "s#__NOMBRE__#$N#g" -e "s#__NOMBRE_MAY__#$NM#g" -e "s#__NOMBRE_VOZ__#$N#g" -e "s#__JUEGO__#$J#g" "$1" > "$2"; }
cp proyecto_kratos/referencias_posteriores/link_pies_reales.js $S/src/rig.js
r plantilla/personaje.js $S/src/$S.js; r plantilla/view.html $S/src/view.html; r plantilla/foto.mjs $S/src/foto.mjs
r plantilla/anim.html $S/anim/anim.html; r plantilla/render.mjs $S/anim/render.mjs; r plantilla/shots.js $S/anim/shots.js; r plantilla/motion.js $S/anim/motion.js
r plantilla/mix.py $S/mix.py; r plantilla/make_ass.py $S/make_ass.py; r plantilla/ensamblar.sh $S/ensamblar.sh; r plantilla/render_todo.sh $S/render_todo.sh
printf "frames/\nqa*/\nfr_*/\nlogs/\nfinal/**/*.mp4\nfinal/*.mp4\naudio/*.wav\n" > $S/.gitignore
printf "# Original=Como suena (mismo número de palabras)\n%s=%s\n" "$N" "$N" > $S/audio/fonetica.txt
cat > $S/guion.md <<G
# ¿Y si nacieras como $N, de $J? — guion v1 (para aprobar)

- **Gancho:** …
- **Lista que se tacha (LO QUE TIENES):** … · … · …
- **«Recuérdalo»:** …
- **Lista final con ✓:** … · … · …

## Personajes (chip con su rol)

## Notas de lore revisadas

## Título tentativo
\`¿Y si nacieras como $N de $J? Toda su vida en 2 minutos #…\`

## Narración completa

¿Qué pasaría si nacieras como $N, de $J? Serías un bebé …
G
echo "listo: borninlore/$S  (sigue los pasos de .claude/skills/borninlore-propio/SKILL.md)"
