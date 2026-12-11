# Hacer los videos en la PC del usuario (sesión LOCAL de Claude Code, Windows, con tarjeta gráfica)

Esta guía es para Claude cuando trabaja en la PC del usuario en vez de en la nube. El proceso de los videos es el mismo:
manda `CLAUDE.md` y la skill `.claude/skills/borninlore-propio/SKILL.md`. Aquí solo va lo que cambia en la PC.

## 1. Proyecto
- Todo el trabajo está en la rama **`claude/hola-uftvd3`** (no en `main`). Clonar y cambiar a esa rama:
  `git clone https://github.com/muertoxlr-maker/Videos-suspenso.git` y `git checkout claude/hola-uftvd3`.
- Personajes ya hechos (no recomendarlos otra vez): `borninlore/PERSONAJES_HECHOS.md`.
- Ejemplos más recientes y aprobados: `borninlore/ryu/` y `borninlore/ken/` (Ken reusa a Ryu: `ken/src/view.html` carga `ryu/src/ryu.js`).

## 2. Programas que hacen falta (instálalos si faltan, avisando al usuario en español sencillo)
- **Git** (con Git Bash: los scripts `.sh` se corren con `bash`).
- **Node.js** y, una vez, `npm install` dentro de `borninlore/proyecto_kratos/` (instala `puppeteer-core`; `node_modules` no está en git).
- **Python 3** con `pip install numpy soundfile pillow faster-whisper`.
- **ffmpeg** en el PATH.
- **Google Chrome**. Los `render.mjs` y `foto.mjs` usan la variable `CHROME`: en Windows suele ser
  `C:\Program Files\Google\Chrome\Application\chrome.exe` (en Git Bash: `export CHROME="/c/Program Files/Google/Chrome/Application/chrome.exe"`).

## 3. Usar la tarjeta gráfica
- `anim/render.mjs` lanza Chrome con `--disable-gpu` (en la nube no hay GPU). En la PC, quita ese flag para que Chrome
  dibuje con la tarjeta, y compara el tiempo de un tramo corto con y sin él antes del render largo.
- Para el MP4, si la tarjeta es NVIDIA se puede codificar con `-c:v h264_nvenc` en `ensamblar.sh`, pero el formato final
  debe quedar igual (H.264 High, 1080x1920, 30 fps, AAC 48 kHz, −14 LUFS). Si no es NVIDIA, deja `libx264`.
- Con más velocidad: renderiza más tomas de prueba y revísalas en grande antes de entregar (la regla no cambia).

## 4. Voz (ElevenLabs)
- En la nube, la clave de ElevenLabs la pone el proxy y el script manda `xi-api-key: dummy`. En la PC hace falta la clave real:
  pídele al usuario que la guarde como variable de entorno `ELEVENLABS_API_KEY` (nunca en el chat ni en archivos del proyecto)
  y cambia `herramientas/voz_borninlore.py` para leerla de ahí (`os.environ.get("ELEVENLABS_API_KEY", "dummy")`).
- La voz cuesta créditos: pregunta siempre antes de generarla.
- `audio/align.py` usa faster-whisper en CPU; en la PC con NVIDIA puede ir con `device="cuda", compute_type="float16"`.

## 5. Al terminar
- Guarda en GitHub (commit y push a `claude/hola-uftvd3`) como en la nube; los MP4 no van a git.
- Agrega el personaje a `borninlore/PERSONAJES_HECHOS.md`.
