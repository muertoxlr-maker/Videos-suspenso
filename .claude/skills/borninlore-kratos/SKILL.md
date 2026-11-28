---
name: borninlore-kratos
description: Guía completa, paso a paso, para hacer (o rehacer) un video vertical de TikTok estilo @borninlore, "¿Qué pasaría si nacieras como [personaje], de [juego]?", dibujado y animado 100 % con código (SVG + JavaScript + Puppeteer + ffmpeg). Toma como ejemplo el video de Kratos (God of War), que está terminado y aprobado. Incluye el código real del video. Úsala cuando haya que escribir el guion, dibujar personajes con esqueleto, animar escenas sincronizadas con la voz, generar la voz con ElevenLabs, poner subtítulos palabra por palabra, efectos de sonido y mezcla a −14 LUFS, o hacer la portada de un video de esta serie.
---

# Cómo se hizo el video de Kratos estilo @borninlore (y cómo repetirlo)

Esta skill cuenta **exactamente** cómo se hizo el video aprobado de Kratos. Todo sale de los archivos reales del proyecto, que vienen en `borninlore/proyecto_kratos/` (en la raíz del repo).

Con esto puedes hacer dos cosas:

1. **Reconstruir el mismo video** con los comandos de la sección 18. Se verificó al empaquetar: la portada y el still del hook salen idénticos píxel por píxel, `subs.ass` sale idéntico byte por byte, la mezcla sale con correlación 0.99997 contra la original y el primer cuadro del hook coincide.
2. **Hacer otro personaje** con la misma calidad. Para eso están la sección 19 y las reglas de la sección 2.

> Para la IA que lea esto: escríbele siempre a Kelly en **español**. Nunca cambies un video ya terminado y aprobado (CJ, Steve, Kratos, Link, Arthur) si ella no lo pide.

---

## Índice

1. Qué es el video y qué se entrega
2. Reglas de Kelly (no negociables)
3. Flujo de trabajo y aprobaciones (para ahorrar créditos)
4. Estructura de carpetas
5. Herramientas e instalación
6. El guion
7. Estilo visual (copiado del creador)
8. Cómo se dibujan los personajes (esqueleto → cuerpo → ropa → poses)
9. Escenas, tiempos y animación
10. Render: stills a 2x con Lanczos y cuadros del video
11. La voz (ElevenLabs) y la alineación con Whisper
12. Subtítulos (.ass) palabra por palabra
13. Efectos de sonido y mezcla
14. Ensamblado final del MP4
15. Portada y título
16. QA: control de calidad antes de entregar
17. Errores que Kelly rechazó y cómo se arreglaron
18. Comandos exactos, paso a paso
19. Cómo hacer un personaje nuevo con este sistema
20. Lo que no quedó guardado y se reconstruyó

---

## 1. Qué es el video y qué se entrega

**El formato.** Un mini documental en **segunda persona** ("naces", "creces", "pierdes"). Cuenta la vida completa de un personaje de videojuego desde bebé hasta el final, en orden cronológico. Va narrado en español mexicano y todo se dibuja y se anima con código.

**Datos del video de Kratos**, medidos con ffprobe y ebur128 sobre `final/kratos_2min.mp4`:

| Dato | Valor |
|---|---|
| Formato | Vertical **nativo 1080×1920**, 30 fps, H.264 High, AAC 48 kHz estéreo a ~199 kb/s |
| Duración | **137.8 s** (2:17.8) |
| Volumen | **−14.0 LUFS** integrados, true peak −1.3 dBFS, LRA 2.1 LU |
| Tomas | **33 tomas** (`shot(...)`) en 4 archivos (`anim/shots1-4.js`) |
| Narración | 353 palabras narradas (349 en el guion) a ~154 palabras por minuto |
| Subtítulos | 166 bloques y 353 eventos (un evento por palabra activa) |
| Elementos en pantalla | 53 pops de chips o tarjetas, 11 sellos y una lista tachada al inicio ("LO QUE TIENES"). Al final, una lista con ✓ ("NADA MAL PARA UN BEBÉ") |
| Portada | 1080×1920 (`final/portada_vertical_v2.png`) |
| Título | `¿Y si nacieras como Kratos de God of War? #godofwar #kratos #gaming #godofwarlore` (es el título tentativo del guion) |

**Qué se entrega siempre:** el MP4, la portada y el título, juntos.

---

## 2. Reglas de Kelly (no negociables)

**Formato y estructura**
- Vertical **nativo 1080×1920**, nunca un 16:9 recortado. Dura unos **2:15**, entre 130 y 140 s.
- **La primera línea es siempre** "¿Qué pasaría si nacieras como [X], de [Y]?". Mientras suena se ve **al personaje adulto, como se ve en el juego**. Solo cuando la voz dice "Serías un bebé…" pasa a **bebé**.
- La historia va en **orden cronológico**, desde el nacimiento o la infancia. Si el juego no muestra su infancia, se inventa una plausible.
- **Sin adelantos (spoilers)** al principio, **sin pregunta final** y **sin end card**. Termina con un cierre irónico y un fundido de 0.6 s.
- Se sigue la **estructura del video de CJ v4**:
  - una lista que se tacha ("LO QUE TIENES")
  - **chips de nombre** que dicen **quién es esa persona en su vida** ("CALISTO · tu mamá"), nunca solo el nombre ni una ficha de enemigo
  - **sellos** en los momentos clave
  - una **lista final con ✓**
- Edades, parentescos y hechos **fieles al lore**. Nada inventado sobre lo que el juego sí cuenta.

**Dibujo**
- **Solo con código.** Nunca imágenes ni video generados con IA (Midjourney, Kling, Runway, etc.), ni siquiera como fondo.
- **Se copia el estilo del creador @borninlore**: contorno oscuro, cel shading plano y figuras limpias. No se copia el arte oficial del juego.
- **Cada personaje tiene su propia complexión y su propia cara.** Reusar el cuerpo y la cara del protagonista anterior con otra ropa está **rechazado** (Arthur se veía como Link).
- "Realismo" significa **parecido a como se ve en el videojuego**: rasgos reconocibles, su ropa, muchos detalles. **No** significa fotorrealismo. El estilo sigue siendo dibujo por código.
- **Anatomía real, construida primero sobre un esqueleto:**
  - cabeza natural (no alargada) y **cuello visible**
  - muñecas rectas, puños y manos reales con pulgar
  - **pies reales con tobillo, talón y punta**, no botas de tubo
  - cuerpos **delgados y atléticos**, nunca gordos o inflados
  - **nada de bustos sin brazos**: todos los personajes llevan brazos y manos
- **Cada escena lleva su propia pose.** Nada de brazos pegados encima de un dibujo de stock. En abrazos o una mano en el hombro, el brazo se dibuja para esa escena. Revisa **la orientación de cada mano** (dónde queda el pulgar, si se ve la palma o el dorso) y que **nada flote**: pies en el piso, objetos agarrados o apoyados.

**Audio y subtítulos**
- La voz es de ElevenLabs: **"PARA VIDIOS 2"** (`voice_id 8q8DJ4QwjjobVYL3zvdZ`) con el modelo **`eleven_v3`**.
  - En el texto que se manda a la voz, los nombres extranjeros se escriben **como suenan** (Hyrule → "Jáirul", Arthur Morgan → "Árthur Mórgan").
  - Se alinea con **Whisper** (tiempos por palabra), se aprietan las pausas y se mezcla a **−14 LUFS**.
- **Subtítulos grandes, palabra por palabra**, a la altura del **pecho** (y≈1200). La palabra que se está diciendo va en **amarillo** y las demás en blanco.
- **Un efecto de sonido en cada acción**: un whoosh en cada corte, un pop en cada chip, un golpe en cada sello, además de ambientes y acciones.

**Proceso**
- El **guion y los stills se aprueban antes** de gastar en voz y animación.
- **Nunca toques un video ya aprobado** si Kelly no lo pide. Si dudas, pregúntale.
- Sé honesto con los puntos débiles cuando entregues.

---

## 3. Flujo de trabajo y aprobaciones (para ahorrar créditos)

La voz de ElevenLabs y las horas de animación cuestan, así que el orden importa:

```
1. Ficha del personaje + guion (guion.md)                       → Kelly aprueba
2. Stills por código: hook adulto + 3 escenas + portada (stills/) → Kelly aprueba
3. Voz (UNA sola generación) → apretar pausas → Whisper → words_final.json
4. Animación de todas las tomas (anim/shots*.js), sincronizada con words_final.json
5. Revisión con stills de cada toma (render.mjs still …) y hoja de contactos
6. Efectos y mezcla (mix.py) → subtítulos (make_ass.py) → ensamblado (ensamblar.sh)
7. QA (sección 16) → entrega: MP4 + portada + título + puntos débiles honestos
```

En Kratos, el hook se rehízo muchas veces antes de aprobarse. Las versiones `historial/hook_pro.js.bak_v1` … `bak_vK2` terminan en `APPROVED_K3`. Por eso los stills van **antes** de la voz: cambiar un dibujo es gratis, pero regenerar la voz no.

---

## 4. Estructura de carpetas

### Proyecto original (en la máquina de trabajo: `/workspace/borninlore/kratos_2min/`)

```
kratos_2min/
  guion.md                 guion aprobado (v2), con notas de lore y personajes
  src_pro/                 STILLS aprobados (dibujo "pro" sobre el esqueleto)
    hook_pro.js            Kratos adulto del hook: esqueleto SK, cuerpo, ropa, fondo (= APPROVED_K3)
    scenes_pro.js          ayudantes de pose (mkArm, poseArm, manos, piernas) + escenas Esparta,
                           cenizas, nórdico y portada v2
    view.html / scenes.html / view_skel.html    páginas que dibujan un still
    render.mjs / render_scene.mjs               Puppeteer → PNG a 2x
  anim/                    ANIMACIÓN (reusa src_pro/*.js)
    anim.html              carga fuentes + hook_pro.js + scenes_pro.js + lib + chars + shots
    lib.js                 easing, cámara, chips, sellos, lista, tarjetas, fuego, nieve…
    chars.js               poses de Kratos (kGreek, kNorse), Deimos, niños, mujeres, bebé
    chars2.js              Ares, Atenea, rey bárbaro, Zeus, Tánatos, Baldur, retratos
    shots1.js … shots4.js  las 33 tomas: shot(inicio, fin, (T,t)=>svg)
    main.js                setTime(T): elige la toma, punch-in en cada corte, viñeta
    render.mjs             Puppeteer → cuadros JPG (rango de tiempo o stills sueltos)
  audio/
    vo_text.txt            texto exacto que se le dio a la voz
    vo_raw.mp3 → vo48.wav / vo16.wav → vo_tight48.wav / vo_tight16.wav
    align.py               Whisper large-v3 con tiempos por palabra
    words.json             salida de Whisper (con nombres mal escritos)
    words_gap.json         re-transcripción de un tramo que Whisper se saltó
    words_final.json       texto EXACTO del guion con tiempos por palabra (lo usa todo)
    mix_pre.wav → mix_final.wav
  mix.py                   efectos + ambientes + voz → audio/mix_pre.wav
  make_ass.py              words_final.json → final/subs.ass
  cover/                   portada v1 (HTML), reemplazada por la v2 de scenes_pro.js
  stills/                  pruebas y stills aprobados (01_hook_pro_test_K3.png, skeleton_check.png…)
  ref/                     cuadros de referencia del creador (para estudiar el estilo; no se publican)
  final/                   kratos_2min.mp4, subs.ass, contact_sheet.jpg
```

### Este paquete (`skill-borninlore-kratos/`)

```
SKILL.md                       esta guía
proyecto_kratos/
  package.json                 dependencia: puppeteer-core
  guion.md  mix.py  make_ass.py
  anim/  src_pro/  cover/      el código real del video (rutas ya relativas)
  audio/                       vo_text.txt, align.py, words*.json, align.log, vo_tight48.flac (voz final, sin pérdida)
  sfx/                         los 29 efectos usados (mp3 192k; en el original eran wav)
  fonts/                       Nunito (variable), Lilita One, Nunito SubBlack (la de los subtítulos)
  final/                       subs.ass, contact_sheet.jpg, portada_vertical_v2.png
  stills/                      hook aprobado K3, chequeo de esqueleto, Esparta, cenizas, nórdico, comparación
  historial/                   versiones del hook (v1 … vK2, la "gorda" v2_fat) y APPROVED_K3
  herramientas/                render_paralelo.sh, ensamblar.sh, tighten.py, map_words.py,
                               still_2x.py, contact_sheet.py
  referencias_posteriores/     mejoras aprendidas en Link y Arthur (pies reales, elenco con caras propias)
```

Cambios contra el original, **solo en la copia del paquete**:
- Los `render.mjs` ya no apuntan a `/workspace/borninlore/kratos_2min/npmdeps`. Usan el `node_modules` del paquete y la variable `CHROME`.
- `anim/render.mjs` acepta `SCALE=2`, una mejora tomada del render de Arthur.
- `mix.py` lee `sfx/*.mp3` y `audio/vo_tight48.flac`.
- `make_ass.py` lee `fonts/NunitoSubBlack.ttf`.

---

## 5. Herramientas e instalación

Versiones con las que se hizo, en Debian: Node **v24**, Google Chrome **156**, ffmpeg **7.1**, Python 3 con faster-whisper **1.2.1**, soundfile (libsndfile **1.2.2**), numpy y Pillow.

```bash
# 1) Sistema
sudo apt-get install -y ffmpeg python3-pip fontconfig
# Google Chrome estable (o Chromium; indica su ruta con CHROME=/ruta/al/binario)
wget -q https://dl.google.com/linux/direct/google-chrome-stable_current_amd64.deb
sudo apt-get install -y ./google-chrome-stable_current_amd64.deb

# 2) Node (v20 o más; se usó v24) + Puppeteer sin descargar otro Chrome
cd proyecto_kratos && npm install          # instala puppeteer-core

# 3) Python
pip install faster-whisper soundfile numpy pillow

# 4) Fuentes del sistema (el badge de esquina usa Cinzel; el resto se carga desde los .ttf del proyecto)
#    Google Fonts: Cinzel, Lilita One, Nunito. Copia los .ttf a ~/.fonts y corre: fc-cache -f
```

Las fuentes que usa el video:
- **Lilita One**: títulos, sellos, listas y globos.
- **Nunito** a peso 900: chips y tarjetas.
- **Cinzel** a peso 700: el badge de esquina ("GOD OF WAR", "ESPARTA", "NORDIC").
- **Nunito SubBlack**: una instancia Black de Nunito, solo para los subtítulos. Viene en `fonts/`.

`anim.html` carga Nunito y Lilita con `@font-face` y tiene un `<b>` oculto que obliga a que se carguen antes de capturar. `render.mjs` espera además a `document.fonts.ready`.

---

## 6. El guion

### Reglas de escritura
- **Segunda persona y presente**, en español mexicano neutro, con frases cortas y humor seco ("No es moda. Es una promesa.").
- **Unas 345–350 palabras** dan ~2:15 a ~154 palabras por minuto, como el video de CJ.
- **La primera frase es siempre la fórmula**, seguida del contraste de bebé: "Serías un bebé en Esparta. Sin espadas. Sin gloria. Ni siquiera un padre al que puedas nombrar." Esas tres cosas son justo las de la lista "LO QUE TIENES", que se va tachando.
- **Un "Recuérdalo." que se paga después.** En Kratos se planta así: "Tu mamá… No puede decirte quién es tu papá. Recuérdalo." Se paga cuando Atenea, al morir, dice "Zeus es tu padre". En pantalla, la tarjeta "?" del principio se voltea y aparece Zeus con el sello "ES TU PAPÁ".
- Cada persona nueva se presenta **por lo que es en su vida**. Esa frase es el subtítulo de su chip.
- **No se cuentan misiones.** Se cuentan heridas y giros, con un número, un lugar o un objeto por golpe.
- El cierre es irónico, sin pregunta: "Nada mal para un bebé sin el nombre de su padre. Mataste un panteón, lo perdiste todo dos veces y aprendiste a ser papá." Las tres partes son la lista final con ✓.

### Lista de personajes con su rol (está en `guion.md`)
Calisto: tu mamá · Deimos: tu hermanito · Ares: el dios de la guerra · Atenea: llega con Ares, luego te pide matarlo y al morir te dice la verdad · Lisandra: tu esposa · Calíope: tu hija · Tánatos: el dios de la muerte · Zeus: te engaña y resulta ser tu padre · Faye: te da el Hacha Leviatán y un hijo · Atreus: tu hijo · Baldur: hijo de Freya, no siente nada · Freya: una diosa que te ayuda · Mímir: te pide que lo decapites · Thor y Odín: llegan con el Fimbulvetr.

### Notas de lore que se revisaron (ejemplo de lo que hay que verificar)
- La piel de ceniza y el apodo "Fantasma de Esparta" llegan **después** de matar a su familia, no desde bebé. Por eso, en las tomas de antes, `tanify()` vuelve morena la piel de Kratos.
- El tatuaje rojo **se lo hace él**, copiando las marcas de Deimos.
- No confundir a **Calisto** (la mamá) con **Calíope** (la hija).
- El trato es con **Ares**. Zeus es el padre y el que lo traiciona.
- En la era griega es calvo con perilla. En la nórdica es calvo con barba espesa.

### El guion de Kratos completo (texto narrado, `audio/vo_text.txt`)

```
¿Qué pasaría si nacieras como Kratos, de God of War? Serías un bebé en Esparta. Sin espadas. Sin gloria. Ni siquiera un padre al que puedas nombrar.

Tu mamá es Calisto. No puede decirte quién es tu papá. Recuérdalo. Tienes un hermanito, Deimos, con marcas rojas.

De niño entrenas en la Agogé. Ares, el dios de la guerra, y Atenea se llevan a Deimos, el marcado de una profecía. Ares te deja una cicatriz en el ojo. Te tatúas sus marcas. No es moda. Es una promesa.

Pasan los años. ¿Y el niño tierno? Ya no existe. Eres capitán espartano. En casa, tu esposa Lisandra y tu hija Calíope. Un rey bárbaro te rinde. Le gritas a Ares: "¡Mi vida es tuya!". Recibes las Espadas del Caos.

Quemas aldeas. Ciego de furia, matas a las que más amabas. Sus cenizas se pegan a tu piel: eres el Fantasma de Esparta.

Tras diez años, Atenea te pide matar a Ares. Lo haces. Eres el Dios de la Guerra.

Encuentras a Deimos, furioso: nunca fuiste por él. Pelean juntos. Tánatos, el dios de la muerte, se lo lleva. El marcado eras tú.

Zeus te engaña y te mata. Vuelves. Atenea muere y te dice lo que tu mamá no podía: Zeus es tu padre. Destruyes el Olimpo y a Zeus. Liberas la Esperanza.

Años después, Midgard: frío, de dioses nórdicos. Entierras las Espadas del Caos. Conoces a Faye. Te da el Hacha Leviatán y un hijo. Ella quiere llamarlo Loki. Lo llamas Atreus, por un soldado sonriente.

Faye muere. Su último deseo: esparcir sus cenizas en la cima. Baldur, hijo de Freya, una diosa que te ayuda, no siente nada y te ataca. Mímir te pide que lo decapites. Faye era una gigante.

Llega el Fimbulvetr, con Thor y Odín. Evitas el Ragnarok. Lo empiezas. Odín cae. Asgard arde. No mueres. Otro mural de Faye: un dios de esperanza. Dejas ir a Atreus. En Valhalla aceptas ser Dios de la Guerra.

Nada mal para un bebé sin el nombre de su padre. Mataste un panteón, lo perdiste todo dos veces y aprendiste a ser papá.
```

> En Kratos los nombres **no** se escribieron fonéticos, y Whisper los oyó mal ("Fëy", "fin Bulbëtr", "Freyja"). Desde Link se manda a la voz un `vo_text.txt` con los nombres escritos como suenan, y aparte se guarda el `script_text.txt` con la ortografía real para los subtítulos. Mira `referencias_posteriores/link_vo_text_fonetico.txt`. Hazlo así en los videos nuevos.

### Cómo se presenta el guion a Kelly
Usa un `guion.md` con:
- el título y el formato
- palabras y duración estimada
- el look del gancho
- el "Recuérdalo" y dónde se paga
- los personajes con su rol
- las notas de lore revisadas
- el título tentativo
- la narración completa

El de Kratos viene en `proyecto_kratos/guion.md` como plantilla.

---

## 7. Estilo visual (copiado del creador)

Se estudiaron cuadros del creador; el principal es el cuadro `k_001` del inicio de su video de Kratos. El hook se dibujó **encima de ese cuadro**, en su espacio de píxeles (1280×720), y se comparó con una superposición. Las notas de estudio están en la cabecera de `historial/hook_pro.js.bak_v1`:

> "Muñeco de recortes nítido, contorno casi negro de ~3–4 px (#1b1210) con uniones redondas. Cel shading a 2 tonos (base + sombra de forma) y casi ningún brillo. Hombros anchos y deltoides redondos. Cabeza casi circular. Marcas de cadena en los antebrazos."

### Reglas de trazo y sombreado (de `hook_pro.js`)
- Color del contorno: `OUT = '#1b1210'`. Grosor base en el espacio de la figura: `SW = 2.8`. Con la escala del hook (`S = 1.745`) da unos **3.8–5 px en pantalla**.
- Las uniones y las puntas son siempre redondas (`stroke-linejoin="round"` y `stroke-linecap="round"`).
- **Cel shading plano.** Cada pieza tiene:
  - un color base
  - una sombra del mismo matiz, más oscura y con opacidad .30–.45, **recortada con `clip()` dentro de la silueta** para que no se salga
  - a veces un brillo (`ASHH` a opacidad .4)
- La piel no lleva degradados. Solo llevan glow el cielo, el fuego, el resplandor y la viñeta.
- Las líneas internas (codo, rodilla, nariz) son delgadas (1.5–1.8) y van **teñidas** (`ASHD`), no negras.

### Paleta de Kratos (constantes en `hook_pro.js`)

| Constante | Hex | Uso |
|---|---|---|
| `ASH` / `ASHS` / `ASHH` / `ASHD` | `#e4dbd1` / `#c9bdb1` / `#f3ece5` / `#b3a496` | Piel de ceniza: base, sombra, brillo y línea interna |
| `TAT` / `TATD` | `#c44532` / `#9a2d22` | Tatuaje rojo |
| `BEARD` | `#231815` | Barba |
| `BELT` / `BELTD` | `#5c3a2c` / `#3d261c` | Cinturón |
| `GOLD` / `GOLDH` / `GOLDD` | `#d4a24a` / `#ecc878` / `#9a6a1e` | Oro (lambda, tachuelas, brazaletes) |
| `BOOT` / `BOOTC` | `#6a3f28` / `#c48a50` | Bota y puño de la bota |
| `BLADE` / `BLADEH` / `BLADEC` | `#e05628` / `#f4a040` / `#ffe07a` | Espadas del Caos |
| `TAN` / `TANS` / `TANH` (en `scenes_pro.js`) | `#e2a77e` / `#c48660` / `#f2c29c` | Piel morena (niño, Calisto, y Kratos antes de las cenizas) |
| Chips | `#fbf6ec` con texto `#1c1816` y sombra negra a .28 | Etiquetas de nombre |
| Sellos | `#d8312a` sobre `#fbf6ec` a .9 | "RECUÉRDALO", "ES TU PAPÁ"… |
| Tachado | `#e85a18` | La raya de la lista |
| Título portada | `#FE482B` | "KRATOS?" |
| Subtítulo activo | `&H0030D8FF&` en ASS, que es `#FFD830` | La palabra que se está diciendo |

### Fondos
Cada fondo es una función que devuelve SVG a 1080×1920:

| Función | Escena |
|---|---|
| `bgHook()` | Hook: cielo en degradado, montañas a dos tonos, nubes de humo elípticas, rayos, columnas griegas, templo en llamas sobre la cima de una montaña y suelo oscuro al 85 % de la altura |
| `bgInterior()` | Interior griego: pared plana, greca roja, ventana con un paisaje en miniatura y piso de tablas |
| `bgSparta()` | Exterior de Esparta |
| `bgCenizas()` | Las cenizas |
| `bgNorse()` | Nieve, pinos y cabaña |
| `bgOlympus()` | El Olimpo |
| `bgBattle()` | Batalla |
| `wallStone()` | Pared de piedra |

Encima de todo va una viñeta radial: `vign(.3)` en `main.js`.

---

## 8. Cómo se dibujan los personajes

### 8.1 Espacio de la figura y colocación en pantalla
El adulto se dibuja en **coordenadas fijas de figura**, las del cuadro `k_001` del creador: centro `x = 640`, coronilla `y = 48` y suela `y = 708`, así que la figura mide **660 px**. Luego se coloca en el lienzo 9:16 con **una sola escala uniforme**. Nunca se estira solo en un eje.

```js
// hook_pro.js
const CROWN_OFF = 48, FEET_OFF = 708, FIG_H_OFF = FEET_OFF - CROWN_OFF; // 660
const TARGET_H = 1152;            // 60% de 1920
const S = TARGET_H / FIG_H_OFF;   // 1.74545
const FEET_Y = 1632;              // suelo al 85% de 1920
const CROWN_Y = FEET_Y - TARGET_H; // 480
const TX = 540 - 640 * S;
const VIS_CROWN = 24;             // coronilla visual tras escalar la cabeza ×1.22 desde la barbilla
const TY = CROWN_Y - VIS_CROWN * S;
// uso: g(`translate(${TX} ${TY}) scale(${S})`, kratosFigure())
```

En las tomas animadas se usa `place(inner, cx, feetY, h, flip)` de `lib.js`. Pone los pies en `(cx, feetY)` con una altura visible `h`, y `f2s(p, cx, feetY, h)` convierte un punto de la figura a pantalla. Sirve, por ejemplo, para poner la cabeza de Atreus justo bajo la palma de Kratos en la toma final.

### 8.2 El esqueleto `SK`: primero los huesos, luego el cuerpo
Todo cuelga de un esqueleto con números reales. Construcción: unidades heroicas de 7.5 cabezas (`U = 88`). Luego se estiliza al estilo borninlore con la cabeza un poco más grande, para que la figura mida ~**5.5 cabezas** (`H = 120`).

```js
const H = 120;   // cabeza visual = 660/5.5
const U = 88;    // unidad de construcción de 7.5 cabezas (660/7.5)
const SK = (() => {
  const cx = 640, crown = 48, feet = 708;
  const skullChin = 156, beardTip = 172, neck = 192;
  const shY = 214, shOff = 118;           // hombros a ~1 cabeza del eje
  const pecY = 258, waistY = 322, crotchY = 400;
  const hipY = 398, hipOff = 58;
  const kneeY = 555, kneeOff = 62;
  const ankleY = 688, ankleOff = 62;
  const uLen = 118, fLen = 108, handLen = 76;   // brazo, antebrazo, mano
  const uAng = 18, fAng = 20;                    // grados desde la vertical, hacia afuera
  const bladeAng = 26, bladeLen = 168;
  // arm(side) calcula hombro → codo → muñeca → empuñadura con seno y coseno
})();
```

**Proporciones resultantes** (las imprime `skeletonRatios()` sobre `stills/skeleton_check.png`):

| Medida | Valor |
|---|---|
| Cabeza | 1.03 H (coronilla a punta de barba) |
| Figura | 5.50 H |
| Brazo | 0.98 H (1.34 U) |
| Antebrazo | 0.90 H (1.23 U) |
| Muslo | 1.31 H |
| Espinilla | 1.11 H |
| Piernas | 0.47 de la altura |
| Codo | y = 326, a la altura de la cintura (322) |
| Muñeca | y = 428, un poco bajo la entrepierna (400) |
| Hombros | ≈ 2× la cintura, con el pecho bien marcado |

**Para ver el esqueleto** abre `src_pro/view.html?skeleton=1` en Chrome, con la carpeta servida por un servidor local (por ejemplo `python3 -m http.server` dentro de `src_pro/`) (`SHOW_SKELETON`). Dibuja los huesos en cian y las articulaciones en amarillo con su nombre, más las proporciones arriba a la izquierda. **Revisa esto en cada personaje nuevo antes de vestirlo.** Kelly lo dijo así: "la ropa puede verse bien mientras el cuerpo está mal".

### 8.3 Primitivas (las usa todo el código)

```js
const o   = (d, fill, sw=SW, stroke=OUT, extra='') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`; // con contorno
const f   = (d, fill, extra='') => `<path d="${d}" fill="${fill}" ${extra}/>`;            // relleno sin contorno (sombras)
const ln  = (d, col, sw, extra='') => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const g   = (tr, s) => `<g transform="${tr}">${s}</g>`;
// circ, ell, rect(x,y,w,h,fill,sw,rx,extra)
function clip(id, d, inner){ return `<defs><clipPath id="${id}"><path d="${d}"/></clipPath></defs><g clip-path="url(#${id})">${inner}</g>`; }
const uid = (p='c') => p + (++_uid);   // ids únicos; _uid = 0 al empezar cada cuadro (render determinista)
function catmull(pts, closed=false, ten=0.85){ /* Catmull-Rom → curvas Bézier: siluetas suaves sin esquinas */ }
```

**La técnica de sombra:** dibuja la silueta con `o(d, base)`. Después pinta la sombra con `clip(uid(), d, f(sombra, color, 'opacity=".32"'))`, así nunca se sale del borde.

### 8.4 Brazos: UNA silueta continua, no "salchichas" con bolas
El brazo es **un solo contorno** que va del hombro, pasa por el codo y llega a la muñeca. Se construye con "estaciones" (distancia a lo largo del hueso y radio en ese punto) y `catmull`. Así se arregló el brazo de tubos con articulaciones de bola.

```js
// scenes_pro.js · poseArm(A)  (A = mkArm(side, uAng, fAng))
const uSt = [[-22,22],[14,26],[50,36],[80,29],[108,22],[A.uLen,21]];  // bajo el deltoides → bíceps (r 36) → codo
const fSt = [[0,21],[14,22],[38,28],[66,24],[90,18],[A.fLen,15]];      // antebrazo grueso arriba → muñeca (r 15)
const d = bentLimbPoly(A.sh, A.uAng, A.el, A.fAng, uSt, fSt);          // un contorno cerrado
let s = o(d, skin, SW);
s += clip(uid('par'), d, f(catmull(sombraLadoExterior, true, 0.7), shade, 'opacity=".30"'));
// pliegue del codo SOLO si el brazo se dobla más de 8°, del lado interior
// tatuajes del brazo derecho: bandas recortadas con clip dentro del brazo
// marcas de cadena: chainMarks() en el antebrazo
```

`bentLimbPoly(sh, uAng, el, fAng, uSt, fSt)` calcula los puntos de cada estación sobre el hueso, a la derecha y a la izquierda (`offsetPt(origen, ángulo, y, r)`), y los une en un solo polígono suave. Que el brazo se afine (de r 36 en el bíceps a r 15 en la muñeca) es lo que lo hace verse anatómico.

### 8.5 Manos y puños (revisa la orientación)

| Función | Qué es |
|---|---|
| `poseFist(A)` | El puño aprobado, **visto de frente**: 4 nudillos hacia la cámara y el pulgar sobre ellos. Se coloca en la muñeca y rota con el antebrazo (`rotate(A.fAng)`). `thumbSign(A)` pone el pulgar **hacia el centro del cuerpo** según hacia dónde apunte el antebrazo |
| `gripFist(x,y,ang,thumbX)` | Puño **cerrado alrededor de un mango** (hacha, lanza): el mango va por el eje local y, los dedos lo rodean por delante y el pulgar cierra arriba |
| `bladeInGrip(...)` | La Espada del Caos dentro de `gripFist`, saliendo por el lado del meñique |
| `openHandBack(...)` | Mano abierta **vista por el dorso**, cuando se mira la palma |
| `realHand(x,y,ang,k,thumbX,skin,shade,{bend,tuck})` | Mano abierta real: palma, 4 dedos de 2 falanges con su separación (índice 30, medio 35, anular 33, meñique 26), pulgar de 2 segmentos, `bend` para curvar las puntas y `tuck` para meter el pulgar |
| `softHand` / `poleGrip` | Manos sencillas para niños y bebés (manopla con pulgar, o agarrando un palo) |

**Reglas:**
- La muñeca va **recta**: la mano continúa el ángulo del antebrazo (`rotate(A.fAng)`).
- Antes de dar un still por bueno, pregunta: ¿se ve la palma o el dorso? ¿El pulgar está del lado correcto? ¿Los dedos de verdad rodean el mango?

### 8.6 Piernas y pies

```js
// hook_pro.js · kratosLeg(side): muslo con cuádriceps (catmull de 11 puntos), rodilla marcada,
// puño de bota (BOOTC) de rodilla-16 a rodilla+48, bota (BOOT) de catmull que llega a la suela y=708
const thigh = [[hx+out*22,hy-30],[hx+out*22,hy+8],[hx+out*30,hy+45],[hx+out*26,hy+105],[hx+out*16,ky-8],
               [hx+out*3,ky+8],[hx-out*14,ky-8],[hx-out*20,hy+105],[hx-out*22,hy+45],[hx-out*20,hy+8],[hx-out*16,hy-30]];
// scenes_pro.js · postura: rotar la pierna ENTERA alrededor de su cadera
function poseLeg(side, deg){ const hip = side<0?SK.hipL:SK.hipR; return g(`rotate(${deg} ${hip[0]} ${hip[1]})`, kratosLeg(side)); }
```

> **Mejora posterior, obligatoria en videos nuevos:** la bota de Kratos es una silueta simple. Desde Link, el pie se dibuja con **tobillo, talón y punta** y la suela plana sobre `y = 708`. Además se dibuja **derecho aunque la pierna esté girada**, para que no se deforme. Usa `linkFoot(ax, sg)`, que se llama desde `linkLeg`, en `referencias_posteriores/link_pies_reales.js`. Con eso se arregló el "pie deforme": el contorno del pie se cruzaba consigo mismo dentro de la pierna inclinada.

### 8.7 Torso, cuello y cabeza
- **Torso** (`kratosTorso`): una silueta trazada sobre `k_001`. El deltoides redondo se monta sobre el torso, los flancos son casi rectos y se marcan las líneas del pecho, unos abdominales pequeños y el tatuaje rojo del trapecio y el flanco derechos, recortado con clip.
- **Cuello** (`kratosNeck`): una columna corta y ancha que se pierde en los trapecios. **Siempre se ve.**
- **Cabeza** (`kratosHead` o `headPro(opt)`):
  - El cráneo es un path casi circular de 48 a 160 en y.
  - Las orejas van metidas en los lados.
  - La **franja roja va sola sobre el ojo derecho** del espectador. Antes era media cabeza roja, y eso se rechazó.
  - Lleva cicatriz, cejas gruesas en ángulo y ojos de color ámbar (`#c9a04a`) con un brillo blanco.
  - La **perilla es real**: bigote más barba de mentón con hebras verticales. La **boca va cerrada**, como una sola línea con las comisuras hacia abajo.
  - Toda la cabeza se escala **×1.22 alrededor de la barbilla**: `translate(640 158) scale(1.22) translate(-640 -158)`.
- **`headPro(opt)`** cambia la cabeza sin redibujarla: `gx`/`gy` para la mirada, `beard: 'goatee' | 'full'` (era nórdica), `soot` para el hollín.
- **Deimos** usa `headDeimos()`: el mismo cráneo con marca de nacimiento, sin barba y sin cicatriz.

### 8.8 Ropa y props
- `greekBelt()`:
  - cinturón ancho con lambda dorada y tachuelas
  - **falda sólida** de 7 paneles de cuero (`#6e3a30`) con costuras rojas, sombra de pliegue en cada panel y tachuelas doradas
  - ribete rojo abajo, de y 358 a 448
- `kratosStrap()`: la correa cruzada. `wrappedBracer()` / `poseBracer(A, 'greek' | 'norse')`: los brazaletes, puestos sobre el antebrazo (de 72 a 104 a lo largo del hueso).
- `bladeOfChaos()`: pomo, empuñadura y una hoja en forma de hoja de árbol a 3 tonos. `hangingChain()` cuelga la cadena.
- Variante nórdica:
  - `legNorse` (pantalón, vendas y bota)
  - `norseBelt`, `norseStrap` y `norsePauldron` (hombrera de piel)
  - `leviathanAxe()`
- `kCape()`: la capa roja espartana, detrás de los hombros.

### 8.9 El orden de las capas importa

```js
function kratosFigure(){            // hook_pro.js
  let s = '';
  s += kratosLeg(-1) + kratosLeg(1); // 1 piernas (detrás de la falda)
  s += kratosNeck();                 // 2 cuello
  s += kratosArm(-1) + kratosArm(1); // 3 brazos (el deltoides queda bajo el borde del torso)
  s += kratosTorso();                // 4 torso
  s += kratosHead();                 // 5 cabeza
  s += greekBelt();                  // 6 cinturón + falda
  s += kratosStrap();                // 7 correa
  s += kratosGear();                 // 8 brazaletes + espadas con cadena
  s += kratosClosedFist(-1) + kratosClosedFist(1); // 9 puños AL FINAL, encima de la empuñadura
  return s;
}
```

Si un brazo cruza por delante del cuerpo (`L.front` o `R.front`), el antebrazo se vuelve a pintar **después** del torso con `forearmFront(A)`. Una mano que va detrás del cuerpo (`behind`) se pinta antes del torso.

### 8.10 Poses por escena (cada toma tiene la suya)
- **Convención de ángulos** (`dirA`): `0` = recto hacia abajo, `+90` = hacia la izquierda del espectador, `-90` = hacia la derecha, `180` = hacia arriba.
- `mkArm(side, uAng, fAng, {uLen, fLen})` calcula codo y muñeca a partir del hombro del esqueleto.

```js
// chars.js
kGreek({ legs:[2,-2], tan:1, cape:true, head:{gx:-2.5},
         L:{u:16, f:14, hand:'blade', chain:true},       // brazo izquierdo
         R:{u:-16, f:-14, hand:'blade', chain:true},     // brazo derecho
         extra:(AL,AR)=>/* props pegados a la muñeca: lanza, escudo… */ '' })
kNorse({ L:{u:12, f:-168, front:true, hand:'axe'},       // hacha al hombro
         R:{u:-26, f:-2, hand:'palm', k:1.2} })          // mano abierta (en el hombro de Atreus)
// hand: 'fist' | 'blade' | 'bladeUp' | 'open' | 'palm' | 'axe' | 'axeDown' | 'none'
```

**Ejemplos reales:**
- **Capitán espartano** (S6): `kGreek({tan:1, cape:true, L:{u:24,f:60,hand:'none'}, R:{u:-22,f:-58,hand:'none'}, extra})`. El `extra` pone la lanza agarrada por `poseFist(AL)` y el escudo centrado en el antebrazo derecho.
- **Portada**: brazos en V con las espadas arriba, `mkArm(-1, 40, 176)` y `mkArm(1, -40, -176)`, con la hoja 52 px más allá de la muñeca.
- **Toma final** (S28): la mano de Kratos va calculada **sobre el hombro de Atreus**. El tamaño del niño se ajusta para que su hombro quede justo bajo la palma (`kk = cl((fy - hp[1] + 8)/438, .6, .95)`). Así nada flota.

**Animar una pose:** interpola los ángulos con el tiempo, por ejemplo `u: lerp(16, 60, eo(pr(T, 45.5, .3)))`. Para el idle de respiración, `breathe(inner, T, ax, ay, amp)` escala ±0.6 % alrededor de los pies.

### 8.11 Variantes de piel y edad
- `tanify(svg, k)` cambia los colores de ceniza por morenos (`TANK`) en todo el SVG de la figura. Con `k` entre 0 y 1 hace la mezcla, para pasar de moreno a ceniza en la toma de las cenizas.
- **Niño:** `kid({cx, legs, armL, armR, scar, tattoo, brows, mouth, hair, …})`, en coordenadas de pantalla con los pies en y = 1660.
  - La cabeza mide 166 px de alto (1022–1188) y el cuerpo con túnica va de 1212 a 1432.
  - Piernas: `capsule` de 210 px con zapatos.
  - Brazos: `limb2` de 3 puntos (radios 17, 14, 12) con manos reales.
  - `tattoo: 0..1` revela el tatuaje de arriba hacia abajo con un clip (S5).
  - `scar` dibuja la cicatriz de Ares.
- **Bebé:** `babyBundle(x, y, k, {eyesOpen, cry, marks, hand})`, un bebé envuelto en su manta con una mano visible.

### 8.12 El elenco secundario (y lo que se mejoró después)
- **Mujeres:** `woman({cx, dress, hair:'bun'|'braid'|'long', vest, eyes, skin, armL, armR, …})`, con la cabeza en 560–704 y el vestido de 748 a 1628. Está construida sobre la Calisto aprobada (`calistoAndDeimos()` en `scenes_pro.js`). De aquí salen Lisandra y Faye, con otros colores, otro peinado y otra ropa.
- **Dioses y extras** (`chars2.js`), de medio cuerpo y escalables (`cx, cy, k, T`):
  - **Ares**: pelo y barba de fuego animados con `flameTongues`, hombreras con picos.
  - **Atenea**: casco dorado y lanza.
  - **Zeus**: cabello blanco, laurel y rayo en la mano levantada.
  - **Tánatos**: alas negras y calavera.
  - **Rey bárbaro**: casco con cuernos y martillo sobre la cabeza.
  - **Baldur**: `headBaldur`.
  - `face(k, op)`: retratos para las tarjetas polaroid.
- `kidArms(cx)` y `womanArms(cx)` dan **brazos con manos reales por defecto**, "para que nadie quede sin brazos".

> **Honestidad:** en Kratos, los secundarios de la misma clase comparten cuerpo y cara. Lisandra y Faye salen de `woman()`; Atreus, el niño Kratos, Deimos niño y Calíope salen de `kid()`. Kelly aprobó Kratos así, pero **después** (con Arthur) dejó claro que **cada personaje necesita su propia complexión y su propia cara**. En los videos nuevos hazlo como en `referencias_posteriores/arthur_elenco_propio.js`:
> - **una cara propia** por personaje (`FACE_LY`, `FACE_JO`, `FACE_MI`, `FACE_W2`, `FACE_KID`), con su peinado, ojos, boca y vello facial
> - **una complexión propia**, con `bodySX` (ancho del cuerpo: Lyle .94, John 1.02, Downes .86, Sadie .88, John niño .82) y `headScale` (los niños 1.2–1.5)
> - su paleta y su ropa
> - el protagonista nunca hereda el cuerpo del video anterior: se construye un esqueleto nuevo con sus medidas

---
## 9. Escenas, tiempos y animación

### 9.1 El motor: una función pura del tiempo
No hay timeline de After Effects ni Remotion. Cada cuadro es **una función de `T`**, los segundos desde el inicio del video, que devuelve un SVG completo. Es determinista: el mismo `T` siempre da el mismo cuadro, así que puedes renderizar en paralelo y sacar cualquier still.

```js
// anim/main.js (completo)
const SHOTS=[];function shot(a,b,f){SHOTS.push({a,b,f})}
function setTime(T){
 const sh=SHOTS.find(s=>T>=s.a&&T<s.b)||SHOTS[SHOTS.length-1];
 _uid=0;let body=sh.f(T,T-sh.a);                       // T = tiempo global, t = tiempo dentro de la toma
 const k=T-sh.a;if(k<.2&&sh.a>0&&!sh.noPunch){const z=1+.04*(1-eo(k/.2));body=cam(body,z,540,960)} // punch-in en cada corte
 document.getElementById('st').innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920"><rect width="1080" height="1920" fill="#000"/>${body}${vign(.3)}</svg>`;
}
```

- `anim.html` carga en este orden: `hook_pro.js` → `scenes_pro.js` → `lib.js` → `chars.js` → `chars2.js` → `main.js` → `shots1-4.js`. Las tomas reusan las partes aprobadas en los stills.
- `render.mjs` abre la página con Puppeteer, llama `setTime(fr/30)` para cada cuadro y saca un screenshot.

**Una toma completa** (S2, el bebé en Esparta, de `shots1.js`):

```js
shot(3.25,9.75,(T,t)=>{
  let s=bgInterior();
  const rock=Math.sin(T*2.4)*1.6;                                   // la cuna se mece ±1.6°
  s+=g(`rotate(${rock.toFixed(2)} 540 1500)`,babyCradle(T));        // bebé abre los ojos en T>4.1
  s+=chip2(T,3.7,440,1000,'TÚ','a los 0 años',220);
  s+=checklist(T,300,330,'LO QUE TIENES',[
     {t:'ESPADAS',at:5.0,strike:5.55},   // la voz dice "espadas." en 5.50
     {t:'GLORIA', at:6.15,strike:6.75},  // "gloria." en 6.70
     {t:'UN PAPÁ',at:7.4, strike:8.5}]); // "padre" en 8.34
  s+=badge(T,3.5,'ESPARTA');
  return cam(s,1.02+.04*eio(t/6.5),540,1100);                       // push-in lento de 1.02 a 1.06
});
```

### 9.2 Sincronizar con la voz (regla de oro)
**Nada aparece antes de que la voz lo nombre.** Cada `at` sale de `audio/words_final.json`, una lista de `{"w","s","e"}` con el inicio y el fin en segundos de cada palabra del guion.

- Un ítem aparece **unos 0.5 s antes** de la palabra que lo nombra, y su tachado cae **en** la palabra: ESPADAS aparece en 5.0 y se tacha en 5.55; la voz dice "espadas" en 5.50.
- Un sello cae en la palabra clave: "RECUÉRDALO" en 13.3, la voz en 13.32. "LO HACES" en 59.4; "Lo haces" empieza en 58.96 y la X roja sobre la tarjeta de Ares cae justo en 58.96.
- Un chip aparece cuando empieza la frase que presenta a la persona: "CALISTO · tu mamá" en 9.95, con "Tu mamá es Calisto" empezando en ~9.8.
- Los cortes de toma caen entre frases. Las 33 tomas y sus tiempos están en la tabla de 9.6.

Para buscar tiempos rápido:

```bash
python3 -c "import json;[print(w) for w in json.load(open('audio/words_final.json')) if 'Calisto' in w['w']]"
```

### 9.3 La caja de herramientas de animación (`anim/lib.js`)

| Función | Qué hace |
|---|---|
| `cl`, `lerp`, `pr(T,a,d)` | Limitar entre 0 y 1, interpolar, y avance 0→1 entre `a` y `a+d` |
| `eo`, `ei`, `eio`, `eback` | Easing cúbico de salida, de entrada, de entrada-salida, y "back" con rebote (pops) |
| `cam(body, z, cx, cy, dx, dy)` | Cámara: zoom `z` alrededor de `(cx,cy)` más desplazamiento |
| `shake(T, at, amp=10, dur=.35)` | Temblor que se apaga (golpes, explosiones); devuelve `[dx,dy]` para `cam` |
| `popIn(T,at,x,y,inner,d=.28)` / `popS` | Aparición con escala back.out de 0.28 s |
| `fadeIn` / `fadeOut` | Fundidos de 0.3 s |
| `chip(T,at,x,y,título,sub)` | Chip de nombre aprobado (`nameTag`, 280×72, Nunito 900 de 28 px y subtítulo de 16 px) |
| `chip2(...,w)` | El mismo chip pero más ancho, para nombres largos |
| `stamp(T,at,x,y,texto,col,rot,size)` | Sello: escala 1.5→1 y rotación (rot−4)→rot en 0.22 s, marco doble y Lilita |
| `title(x,y,size,txt,col,sw)` | Título grande en Lilita con contorno `#120b08` (`paint-order: stroke`) |
| `checklist(T,x,y,título,items)` | Lista de pergamino: cada ítem aparece (0.25 s) y una raya naranja lo tacha en 0.3 s (ease-in) hasta una ✗ roja |
| `card(T,at,x,y,rot,inner,label,sub,w,h)` | Polaroid con dibujo recortado adentro y su etiqueta (tarjetas de "TU PAPÁ", Ares, Zeus…) |
| `bubble(T,at,x,y,txt,tx,ty)` | Globo de diálogo con colita ("¡MI VIDA ES TUYA!") |
| `badge(T,at,txt)` | Etiqueta de esquina arriba a la derecha (Cinzel 700, `#e8d5a0` sobre `#1c1814`) |
| `flash`, `blackIn`, `blackOut` | Destello blanco y fundidos a negro |
| `fireA`, `embersA`, `snowA` | Fuego que parpadea (escala Y con dos senos), brasas que suben y nieve que cae |
| `place`, `breathe`, `f2s` | Colocar una figura en pantalla, respiración idle, y punto de la figura → pantalla |
| `tanify`, `mixHex` | Cambiar la piel de ceniza a morena (y mezclas) |
| `bgInterior()` | Interior griego |

### 9.4 Movimientos de cámara
- **Cada toma tiene un push-in lento**, del tipo `cam(s, 1 + .06*eio(t/duración), 540, 900–1100)`. Va de +4 % a +6 % en toda la toma, centrado un poco abajo del centro (en el pecho).
- **Push-out** para revelar: `cam(s, 1.06 - .04*eio(t/1.8), …)`, como en S19 (enterrar las espadas).
- **Punch-in en cada corte**, automático en `main.js`: el zoom pasa de 1.04 a 1.00 en 0.2 s. Desactívalo con `noPunch`.
- **Temblor** en impactos: `const [dx,dy]=shake(T,at,amp); cam(s,z,540,960,dx,dy)`.
- **Parallax** en las tomas con capas: el fondo se mueve menos que la figura, y las brasas y la nieve más.

> **Presentación del protagonista (pedido del usuario, video de Leon):** en la toma 1, cuando la voz dice su nombre, va un **listón rojo grande** con el nombre (puntas en «V», costura punteada, letras blancas Lilita con contorno, rebote al entrar), y al decir «de [juego]» el **título del juego** en letras propias rojas con contorno negro y gotas que escurren (`nameBanner` y `gameTitle` en `borninlore/leon/anim/shots.js`). **Nunca el logo oficial** (es marca registrada). El listón es **solo para el protagonista al inicio**; el resto de personajes siguen con sus chips o tarjetas normales.

### 9.5 Transiciones
- **Corte duro** más punch-in más **whoosh** (en la mezcla, `cut − 0.22 s`, a −22 dB y 1.2× de velocidad). Es la transición normal.
- **Hook → bebé:** a los 3.25 s, cuando la voz dice "Serías un bebé…", corta del Kratos adulto del hook a la cuna, con whoosh, pop del chip "TÚ · a los 0 años" y sonido de bebé en 3.6.
- **El tiempo pasa** (S6): un contador de edad `lerp(6, 20, …)` sobre el niño, y en 34.4 pasa al capitán adulto con el sello "YA NO EXISTE", un boom y el sonido de armadura.
- **Revelación** (S16): la tarjeta "?" del bebé reaparece, gira sobre su eje Y (`scale(cos)`) y del otro lado está Zeus; luego cae el sello "ES TU PAPÁ".
- **Final**: un fundido a negro de 137.1 a 137.7 s, y la mezcla también hace un fundido de 0.6 s.

### 9.6 Las 33 tomas de Kratos

| # | Tiempo (s) | Toma | Elementos clave |
|---|---|---|---|
| S1 | 0–3.25 | Hook: Kratos adulto (still K3 animado) | Respiración, fuego que parpadea, brasas, chip "KRATOS · de God of War" (1.4), badge "GOD OF WAR" (2.3), push-in +6 % |
| S2 | 3.25–9.75 | Bebé en Esparta, en la cuna | "TÚ · a los 0 años", lista LO QUE TIENES (ESPADAS, GLORIA y UN PAPÁ se tachan), badge ESPARTA |
| S3 | 9.75–17.35 | Calisto y Deimos bebé, Kratos niño | Chips CALISTO · tu mamá, TÚ · en Esparta, tarjeta "TU PAPÁ · nadie te dice quién es" con "?", sello RECUÉRDALO (13.3), círculo rojo pulsando en las marcas de Deimos, chip DEIMOS · tu hermanito con línea hacia él |
| S4a | 17.35–19.85 | Entrenamiento en la Agogé | Niño con la lanza (dos manos en el asta, `poleGrip`), golpes al muñeco (3 × punch_wood) |
| S4b | 19.85–25.45 | Ares y Atenea se llevan a Deimos | Boom, riser, destello |
| S5 | 25.45–31.85 | Cicatriz y tatuaje en primer plano | Espada, `scar`, el tatuaje se revela de arriba abajo (`tattoo` 0→1), sello ES UNA PROMESA (30.7) |
| S6 | 31.85–37.42 | Pasan los años → capitán espartano | Contador de edad, pops en ráfaga, sello YA NO EXISTE (34.5), capitán con capa, lanza y escudo |
| S7 | 37.42–40.74 | En casa: Lisandra y Calíope | Chips de esposa e hija |
| S8 | 40.74–45.30 | El rey bárbaro te rinde y haces el trato con Ares | Rugido, globo "¡MI VIDA ES TUYA!", Ares de fuego |
| S9 | 45.30–47.40 | Las Espadas del Caos | Bola de fuego, armadura, cadenas |
| S10 | 47.40–51.90 | Quemas aldeas, ciego de furia | Espadazos, fuego |
| S11 | 51.90–55.94 | Las cenizas se pegan a tu piel (still aprobado) | La piel pasa de morena a ceniza, título EL FANTASMA DE ESPARTA |
| S12 | 55.94–59.95 | 10 años, Atenea te pide matar a Ares | "10 AÑOS" con 10 rayitas de conteo, tarjeta de Ares con X roja, sello LO HACES |
| S12b | 59.95–61.90 | Eres el Dios de la Guerra | Título DIOS DE LA GUERRA, boom |
| S13 | 61.90–66.72 | Deimos vivo y furioso | "¡NUNCA VINISTE!", pelean juntos |
| S14 | 66.72–71.44 | Tánatos se lo lleva | Sello EL MARCADO ERAS TÚ (69.7) |
| S15 | 71.44–74.28 | Zeus te mata y vuelves | Sello TE MATA (72.8) |
| S16 | 74.28–79.10 | Atenea muere: Zeus es tu padre | Chip ATENEA · muere protegiéndote, la tarjeta "?" gira a Zeus, sello ES TU PAPÁ (77.4) |
| S17 | 79.10–83.00 | Destruyes el Olimpo y liberas la Esperanza | Estallido, bloques rompiéndose, destellos |
| S18 | 83.00–87.56 | Años después: Midgard | Título AÑOS DESPUÉS, chip MIDGARD · tierra de dioses nórdicos, badge NORDIC, nieve |
| S19 | 87.56–89.38 | Entierras las espadas | Dos manos bajan el bulto y una tabla tapa el hoyo |
| S20a | 89.38–92.62 | Faye te da el Hacha Leviatán | Faye pasa el hacha mano a mano |
| S20b | 92.62–98.48 | Un hijo: "Loki" tachado → "ATREUS" | Bebé, cartel con el nombre tachado |
| S21 | 98.48–103.24 | Faye muere y van a la cima | Sello LA CIMA (102.6) |
| S22a | 103.24–108.38 | Baldur | Sello NO SIENTE NADA (106.4), golpe |
| S22b | 108.38–110.52 | Mímir | "¡CÓRTAME LA CABEZA!" |
| S22c | 110.52–112.38 | Faye era una gigante (mural) | Mural |
| S23 | 112.38–118.06 | Fimbulvetr, Thor y Odín, Ragnarök | Sello LO EMPIEZAS (117.2) |
| S24 | 118.06–121.60 | Asgard arde y Odín cae | Sello NO MUERES (120.45) |
| S25 | 121.60–124.68 | Otro mural: un dios de esperanza | Título UN DIOS DE ESPERANZA |
| S26 | 124.68–126.14 | Dejas ir a Atreus | Pasos |
| S27 | 126.14–129.10 | Valhalla: aceptas ser Dios de la Guerra | Riser, boom |
| S28 | 129.10–137.80 | Cierre: padre e hijo en la nieve | Título NADA MAL PARA UN BEBÉ, lista ✓ (MATASTE UN PANTEÓN 131.96, LO PERDISTE TODO ×2 133.5, APRENDISTE A SER PAPÁ 135.5), fundido a negro |

`final/contact_sheet.jpg` muestra un cuadro de cada toma.

### 9.7 Los elementos de la estructura CJ v4
- **Lista tachada "LO QUE TIENES"** con `checklist()`: un pergamino `#f3e6c8`, ítems en Lilita de 46 px, y la raya `#e85a18` de 12 px termina en una ✗ `#c43a1a`.
- **Chips con rol**: siempre "NOMBRE" más "quién es para ti" ("tu mamá", "tu hermanito", "el dios de la guerra", "te pide matar a Ares", "muere protegiéndote"). Van cerca de la cabeza de la persona. Si es útil, una línea apunta hacia ella.
- **Sellos**: 11 en todo el video, en las frases que pegan. Usan Lilita, rojo `#d8312a`, inclinados de −7° a −10°.
- **Tarjetas polaroid** para personas que no están en la escena o para revelaciones.
- **Lista final con ✓** en S28: un círculo verde `#5ac85a` con una palomita blanca y el texto en Lilita de 60 px con contorno. Cada ítem entra con back.out cuando la voz lo dice. En Arthur se volvió una función reutilizable, `checkOK()`, que está en `referencias_posteriores/arthur_helpers.js`.

---

## 10. Render: stills a 2x con Lanczos y cuadros del video

### 10.1 Stills para aprobación (a 2x → Lanczos → 1080×1920)
Los stills se capturan con `deviceScaleFactor: 2`, o sea a 2160×3840, y se bajan a 1080×1920 con **Lanczos**. Así los contornos quedan más limpios que con una captura directa a 1x.

```bash
cd proyecto_kratos
node src_pro/render.mjs stills/01_hook.png                 # hook (view.html) → stills/01_hook@2x.png
node src_pro/render_scene.mjs cover stills/cover.png sparta stills/sparta.png cenizas stills/cenizas.png norse stills/norse.png
python3 herramientas/still_2x.py stills/cover@2x.png       # → stills/cover.png (Lanczos)
# ver el esqueleto: abre src_pro/view.html?skeleton=1 en un servidor local (render.mjs sirve la carpeta)
```

El render de Arthur hace las dos cosas de una vez: `referencias_posteriores/arthur_shoot.sh`.

### 10.2 Cuadros del video
`anim/render.mjs` levanta un servidor HTTP local sobre `borninlore/proyecto_kratos/` (en la raíz del repo), abre `anim/anim.html` en Chrome headless (`--no-sandbox --font-render-hinting=none --disable-gpu`) y espera a las fuentes. Después:
- **modo rango**: `node anim/render.mjs <t0> <t1> <carpeta> <puerto>` saca `f_00000.jpg`… (JPEG con calidad 92, 30 fps). Cada 300 cuadros escribe el progreso.
- **modo still**: `node anim/render.mjs still <carpeta> <puerto> t1 t2 …` saca `s_<t>.jpg` (calidad 88) para QA.

> En Kratos los cuadros del video se renderizaron **a 1x** (1080×1920 directo). En Arthur se agregó `SCALE=2` (`deviceScaleFactor`). Con `SCALE=2`, los cuadros salen a 2160×3840 y `herramientas/ensamblar.sh` los baja con Lanczos (`scale=1080:1920:flags=lanczos`) antes de quemar los subtítulos. Se ve más limpio, pero tarda unas 4 veces más.

**En paralelo** (por ejemplo 6 procesos, cada uno con su rango y su puerto):

```bash
bash herramientas/render_paralelo.sh 6 137.8     # → frames/ con 4134 cuadros
```

Velocidad medida al empaquetar: 60 cuadros a 1x en 6.6 s con un proceso, contando el arranque de Chrome.

---

## 11. La voz (ElevenLabs) y la alineación con Whisper

### 11.1 Generar la voz (UNA sola vez, ya con el guion aprobado)
- Voz: **"PARA VIDIOS 2"**, `voice_id = 8q8DJ4QwjjobVYL3zvdZ`. Modelo: **`eleven_v3`**.
- Texto: `audio/vo_text.txt`, que es el guion narrado. En videos nuevos, los nombres van escritos como suenan (sección 6).
- Con el conector de ElevenLabs (MCP) es la herramienta `creative_generate_speech` con `voice_id`, `model_id: "eleven_v3"` y `prompt` = el texto. Pon **`generations_count: 1`**: por defecto son 2 y se cobra cada una. Puedes usar `estimate_only: true` para ver el costo antes. Después revisa el estado con `creative_get_flow_run_status` y baja el `full_res_url` de la generación con `curl`.
- Sin conector, es lo mismo con la API REST: `POST https://api.elevenlabs.io/v1/text-to-speech/8q8DJ4QwjjobVYL3zvdZ` con `{"text": …, "model_id": "eleven_v3"}` y el header `xi-api-key`.
- La voz de Link costó unos 1,925 créditos de ElevenLabs. Por eso no se regenera: si algo suena mal, se corrige en la mezcla o se regenera **solo ese tramo**.

### 11.2 Preparar, apretar pausas y alinear

```bash
cd proyecto_kratos/audio
ffmpeg -y -i vo_raw.mp3 -ar 48000 -ac 2 vo48.wav           # para la mezcla
python3 ../herramientas/tighten.py vo48.wav vo_tight48.wav  # pausas largas → 0.30 s (143.04 s → ~137.0 s)
ffmpeg -y -i vo_tight48.wav -ar 16000 -ac 1 vo_tight16.wav  # para Whisper
python3 align.py vo_tight16.wav words.json                  # faster-whisper large-v3, CPU int8
```

`align.py` usa `language="es"`, `word_timestamps=True`, `beam_size=5` y un **`initial_prompt` con todos los nombres propios** ("Kratos, God of War, Esparta, Calisto, Deimos, Agogé, Ares, Atenea…") para que Whisper los reconozca mejor.

### 11.3 Del Whisper al texto exacto (`words_final.json`)
Whisper escribe mal los nombres ("Fëy", "fin Bulbëtr", "Freyja") y **se saltó una frase entera**: "De niño entrenas en la Agogé… Te tatúas sus marcas", que en `words.json` no aparece. La corrección se hizo en tres pasos:
1. Volver a transcribir ese tramo solo, lo que dio `words_gap.json` con "Ares te deja una cicatriz en el ojo. Te tatúa(s) sus marcas", de 25.45 a 29.47 s.
2. Copiar los tiempos de Whisper sobre **las palabras exactas del guion**.
3. Interpolar las palabras que falten.

```bash
python3 ../herramientas/map_words.py vo_text.txt words.json words_gap.json > words_final.json
```

Al empaquetar, esta reconstrucción dio las mismas 353 palabras que el `words_final.json` original, con una diferencia media de 16 ms; 21 palabras difieren más de 50 ms porque en el original se ajustaron a mano. **Escucha siempre los tramos de nombres propios y corrige a mano lo que haga falta.** Arthur usó `audio/seg.py` para re-transcribir varios tramos (está en el proyecto de Arthur).

---

## 12. Subtítulos (.ass) palabra por palabra

`make_ass.py` lee `audio/words_final.json` y escribe `final/subs.ass`. Las reglas que aplica:

1. **Corta en bloques** de máximo 3 palabras o 16 caracteres. También corta en cualquier puntuación (`. , ? ! ¿ ; : …`) o en una pausa de más de 0.3 s. No deja una palabra vacía ("de", "la", "y", "tu"…) colgando al final de un bloque: la pasa al siguiente. "God of War" no se parte.
2. **Ancho máximo de 900 px**, medido con la fuente real (`ImageFont.truetype('fonts/NunitoSubBlack.ttf', 84)`). Si un bloque es más ancho, se parte en el punto más parejo.
3. **Un evento por palabra.** El bloque entero se ve todo el tiempo, y la palabra que suena va en **amarillo** (`\1c&H0030D8FF&`) mientras las demás van en blanco. El primer evento de cada bloque entra con un pop: `\fscx112\fscy112\t(0,90,\fscx100\fscy100)`.
4. **A la altura del pecho**: `\an5\pos(540,1200)`. Hay excepciones por tramo de tiempo para que el texto no tape algo importante: `Y=[(74.28,79.10,960),(41.0,45.3,1240)]`.
5. **Tiempos**: un bloque empieza 0.03 s antes de su primera palabra y termina 0.25 s después de la última (o 0.02 s antes del bloque siguiente). Dura al menos 0.4 s.

El estilo, tal cual:

```
PlayResX: 1080 / PlayResY: 1920
Style: Sub,Nunito SubBlack,84,&H00FFFFFF,&H00FFFFFF,&H00000000,&H90000000,0,0,0,0,100,100,1,0,1,6,4,5,60,60,0,1
#        fuente 84 · relleno blanco · contorno negro 6 · sombra 4 · alineación 5 (centro)
```

Se queman en el video con libass (`ass=final/subs.ass:fontsdir=fonts`). Así no dependen de que la fuente esté instalada.

---

## 13. Efectos de sonido y mezcla

### 13.1 La biblioteca de efectos (29 archivos en `sfx/`)
- **De Steve (Minecraft)**: armor, baby, boom, bow, fireball, lava, night, roar, shatter, sparkle, steps, sword, wind, punch_wood, block_break, block_place, dig, torch, steam y hmm.
- **De CJ**: pop, whoosh, stamp, pageflip, riser, fire, crash, shutter y marker.

Todos se generaron con efectos de sonido de **ElevenLabs** y se bajaron a 48 kHz estéreo. Se ve en `steve_2min/audio/dl.py` y `gen_ids.json`: generaciones con `full_res_url` descargadas con curl y convertidas con `ffmpeg -ar 48000 -ac 2`. Se reusan entre videos. Para un efecto nuevo (disparo, tos, caballo), genéralo con un prompt corto y concreto, por ejemplo "single revolver gunshot, close, dry". Así se evita lo que pasó en Arthur, donde los disparos y la tos se armaron con otros efectos y se notaba.

### 13.2 `mix.py`: cómo se coloca cada efecto

```python
SR=48000; DUR=137.8
def put(nombre, t, db, dur=None, fi=0.005, fo=0.06, rate=1.0):
    # normaliza el efecto a pico 1, opcionalmente cambia velocidad (rate), lo recorta o lo hace loop
    # con crossfade (dur), le pone fade in/out y lo suma en el segundo t a 'db' decibeles
```

| Tipo | Dónde | Nivel |
|---|---|---|
| Whoosh | En **cada corte**, en `cut − 0.22 s`, con `rate=1.2` (33 cortes) | −22 dB |
| Pop | En **cada chip o tarjeta**, en su `at` (53 tiempos) | −19 dB |
| Stamp | En **cada sello** (11) | −15 dB |
| Marker | En cada tachado de la lista (5.3, 6.45, 7.7…) | −18 dB, 0.4 s |
| Ambientes | Fuego, noche o viento por toma, en loop con fades de 0.2–1.2 s | −19 a −32 dB |
| Acciones | Puñetazo en cada golpe, espada, rugido de Ares a 0.7× (grave), bola de fuego, armadura, boom a 0.75–0.8×, bebé, pasos, pala, rotura de bloques… | −10 a −30 dB |
| Ráfagas | `for i in range(14): put('pop',31.9+i*.17,-27,rate=1.5)` (contador de edad) y rayitas con marker | Bajo |

Después se mezcla así:
1. **Voz** (`audio/vo_tight48`) a nivel completo.
2. **Ducking**: la envolvente de la voz (ventana de 50 ms) baja los efectos **hasta 35 %** cuando hay voz: `duck = 1 - 0.35*clip(env/(env.max()*.15),0,1)`.
3. **Fundido final** de 0.6 s, y normalización a un pico de 0.95.
4. Sale `audio/mix_pre.wav` a 24 bits.

### 13.3 Volumen a −14 LUFS
`mix_pre.wav` se normaliza con **loudnorm de ffmpeg en dos pasadas** a `I=-14:TP=-1.5`, lo que da `audio/mix_final.wav`. El video final mide **−14.0 LUFS**, con un true peak de −1.3 dBFS. Este paso está en `herramientas/ensamblar.sh`. Mira la sección 20.

---

## 14. Ensamblado final del MP4

```bash
bash herramientas/ensamblar.sh
```

Lo que hace:
1. loudnorm en 2 pasadas a −14 LUFS → `audio/mix_final.wav`
2. `frames/f_%05d.jpg` a 30 fps, más `scale=1080:1920:flags=lanczos` y `ass=final/subs.ass:fontsdir=fonts`
3. libx264 High, `-crf 18 -preset slow -pix_fmt yuv420p`, AAC de 192k a 48 kHz, `-movflags +faststart`
4. Mide el volumen con ebur128

El original quedó en H.264 High a ~4 Mb/s y AAC a ~199 kb/s, con 137.8 s. Al empaquetar se probó con 2 s de cuadros: el cuadro del hook coincide con el original, subtítulos incluidos, y la mezcla completa queda en −14.0 LUFS.

---

## 15. Portada y título

**Portada v2** (la aprobada) = `sceneCover()` en `src_pro/scenes_pro.js`:
- **Fondo:** cielo `#140c10 → #3a1a18 → #7a2a18`, nubes de humo y un resplandor naranja radial. Abajo, el suelo en y=1500 con dos muros de fuego (`fireBank`) **parados sobre el suelo** y fuego delante de las piernas en el borde inferior. Encima, ceniza que flota (`ashFlakes`).
- **Kratos** en pose de poder: las Espadas del Caos arriba en V junto a la cabeza (`mkArm(-1,40,176)` y `mkArm(1,-40,-176)`), con los nudillos a la cámara. Escala `Sv = 1.78` y la coronilla en y≈820.
- **Texto:** "¿Y SI NACIERAS" y "COMO" en Lilita de 118 px color crema, y "**KRATOS?**" en Lilita de 230 px color `#FE482B`. Todos con contorno `#120b08` de 16 px. Detrás, un degradado oscuro arriba para que se lean.
- **Píldora** abajo (y=1770, inclinada −3°): "EL **FANTASMA** DE ESPARTA", con la palabra clave en rojo.

```bash
node src_pro/render_scene.mjs cover final/portada.png && python3 herramientas/still_2x.py final/portada@2x.png
```

`cover/cover.html` es la portada **v1**, que se reemplazó: era un busto con media cara roja, del diseño viejo. Se deja solo como historia.

**Título:** `¿Y si nacieras como [Personaje] de [Juego]? Toda su vida en 2 minutos [emoji] #[juego] #[personaje] #[siglas] #[lore]`. Ese es el formato de Link y Arthur. El de Kratos era `¿Y si nacieras como Kratos de God of War? #godofwar #kratos #gaming #godofwarlore`.

---

## 16. QA: control de calidad antes de entregar

**Herramientas:**

```bash
node anim/render.mjs still qa 9411 1.0 5.6 13.4 16.0 ...       # un still por toma, en sus momentos clave
python3 herramientas/contact_sheet.py qa qa/sheet.jpg 4         # hoja de contactos
ffprobe -v error -show_entries stream=width,height,r_frame_rate:format=duration final/kratos_2min.mp4
ffmpeg -i final/kratos_2min.mp4 -af ebur128=peak=true -f null - 2>&1 | grep -E "I:|Peak:"
```

Revisa **cada imagen tú mismo** antes de mandarla. Lista de control:

**Formato y audio**
- [ ] 1080×1920 nativo, 30 fps, de 130 a 140 s.
- [ ] −14 LUFS (±0.5), true peak de −1 dBFS o menos, y la voz siempre clara sobre los efectos.

**Estructura**
- [ ] La primera línea es la fórmula, sobre el adulto como se ve en el juego, y el bebé entra en "Serías un bebé".
- [ ] Orden cronológico, sin adelantos, sin pregunta final y sin end card. Termina con un fundido de 0.6 s.
- [ ] Está la lista tachada al inicio, los chips **con rol**, los sellos y la lista ✓ al final.
- [ ] Cada dato es fiel al lore, sin confundir nombres parecidos (Calisto y Calíope).

**Sincronía y sonido**
- [ ] **Nada aparece antes de que la voz lo diga**: compara los `at` con `words_final.json`.
- [ ] Hay efecto de sonido en cada corte, chip, sello y acción.
- [ ] Los subtítulos están a la altura del pecho, la palabra activa va en amarillo, nunca pasan de 900 px y no tapan caras ni chips.

**Dibujo**
- [ ] Cada personaje tiene su propia cara y complexión, parecidas al juego.
- [ ] Anatomía: cuello visible, cabeza natural, muñecas rectas, puños y manos reales, **pies con tobillo, talón y punta**, cuerpo delgado. Nadie sin brazos.
- [ ] **Cada mano está bien orientada** (palma o dorso, lado del pulgar) y cada objeto está agarrado, no flotando. Los pies están en el piso.
- [ ] Nada atraviesa nada: espadas, mangos y brazos pasan por delante o por detrás según el orden de capas.
- [ ] Los chips, el badge y el texto quedan dentro de la zona segura de TikTok (lejos de los botones de la derecha y del pie de la pantalla).

**Entrega**
- [ ] Portada y título listos. En el mensaje, di con honestidad los puntos débiles.

---

## 17. Errores que Kelly rechazó y cómo se arreglaron

| Lo que pasó | La regla | Cómo se arregló (dónde verlo) |
|---|---|---|
| **Cuerpo gordo o inflado** en el hook (`historial/hook_pro.js.bak_v2_fat`) | Cuerpo delgado y atlético, como el del creador | Se redibujó sobre su cuadro `k_001` en su espacio de píxeles. Luego vino el **esqueleto `SK`** de 5.5 cabezas, con los hombros a ≈2× la cintura y flancos casi rectos (v3 → K3) |
| **Media cabeza roja** | Fiel al juego: **una sola franja** sobre el ojo | Path `stripe` de ~14 px antes de escalar, recortado dentro del cráneo |
| Sin barba real o con la boca abierta | Una perilla real y la boca cerrada | `beard` con hebras, bigote en dos lóbulos y una sola línea de labio |
| Falda o piernas raras | La falda roja sólida sobre los muslos | `greekBelt()`, con 7 paneles de cuero, costuras y ribete |
| Templo flotando en el cielo | **Nada flota** | El templo va sobre la cima plana de la montaña y el fuego encima de la roca (`bgHook`) |
| **Brazos de "salchicha"** (tubos con bolas en los codos) | Brazos anatómicos que se afinan | **Una sola silueta** de hombro a muñeca con estaciones (`bentLimbPoly`, bíceps r 36 → muñeca r 15) y pliegue en el codo |
| **Piernas de bloque y botas de tubo** | **Pies reales** con tobillo, talón y punta | Muslo con cuádriceps y rodilla. En videos nuevos, `linkFoot` (`referencias_posteriores/link_pies_reales.js`) |
| **Pie deforme** (Link): el contorno del pie se cruzaba dentro de la pierna girada | El pie siempre derecho sobre el piso | El pie se dibuja aparte, derecho sobre y=708, bajo el tobillo ya girado. Se revisó en todos los personajes |
| **Bustos sin brazos** | Todos con brazos y manos | `kidArms()` y `womanArms()` por defecto. Las tarjetas también llevan hombros |
| **Brazo pegado** en un abrazo o una mano en el hombro | Una pose propia en cada escena | `mkArm` con ángulos por escena, la mano calculada sobre el hombro del otro (S28) y `forearmFront` cuando cruza el cuerpo |
| **El mismo cuerpo y cara con otra ropa** (Arthur se veía como Link) | Cada personaje con su complexión y su cara | Esqueleto y cara nuevos. Para el elenco, `bodySX`, `headScale` y `FACE_*` (`referencias_posteriores/arthur_elenco_propio.js`) |
| "Más realismo" mal entendido | Realismo = **como en el juego**, con muchos detalles | Más detalle de ropa y rasgos, sin pasar a fotorrealismo |
| Demasiadas **esquinas** | Todo con curvas suaves, como el creador | `catmull()` en siluetas y puntas redondeadas |
| Adelantos en el gancho, pregunta final, end card | Cronológico, sin adelantos, sin pregunta y sin final con tarjeta | Guion v2 de Kratos |
| Personas nombradas sin decir quiénes son | Chip con **su rol en tu vida** | `chip(T,at,x,y,'CALISTO','tu mamá')` |
| Proponer imágenes con IA | Solo código | Todo es SVG generado por JS |
| Cambiar un video ya terminado sin que lo pidiera | Nunca tocar un final aprobado | Siempre se pregunta primero |

---

## 18. Comandos exactos, paso a paso

### A) Reconstruir el video de Kratos desde este paquete

```bash
cd skill-borninlore-kratos/proyecto_kratos
npm install                                   # puppeteer-core
export CHROME=/usr/bin/google-chrome          # o la ruta de tu Chrome o Chromium

# 1. Stills de comprobación (opcional)
node src_pro/render.mjs stills/01_hook.png && python3 herramientas/still_2x.py stills/01_hook@2x.png
node src_pro/render_scene.mjs cover final/portada.png && python3 herramientas/still_2x.py final/portada@2x.png

# 2. Cuadros (4134 a 30 fps)
bash herramientas/render_paralelo.sh 6 137.8          # o: SCALE=2 bash herramientas/render_paralelo.sh 6 137.8

# 3. Mezcla de audio (voz final incluida en audio/vo_tight48.flac)
python3 mix.py                                         # → audio/mix_pre.wav

# 4. Subtítulos
python3 make_ass.py                                    # → final/subs.ass (idéntico al original)

# 5. Loudnorm + video + subtítulos + audio
bash herramientas/ensamblar.sh                         # → final/kratos_2min.mp4

# 6. QA
node anim/render.mjs still qa 9411 1 5.6 13.4 30.8 59.5 77.5 135.6
python3 herramientas/contact_sheet.py qa qa/sheet.jpg 4
```

### B) Desde cero, para un personaje nuevo (el orden real del trabajo)

```bash
# 0. Copia la estructura
cp -r proyecto_kratos nuevo_personaje && cd nuevo_personaje
# 1. guion.md  → aprobación de Kelly
# 2. Dibuja el adulto sobre SU esqueleto (copia hook_pro.js → hook_<pj>.js y cambia SK, cabeza, torso, ropa)
node src_pro/render.mjs stills/01_hook.png        # y con ?skeleton=1 para revisar proporciones
#    + 3 escenas clave y la portada con render_scene.mjs → aprobación de Kelly
# 3. Voz (una sola vez): ElevenLabs PARA VIDIOS 2, eleven_v3, con audio/vo_text.txt fonético → audio/vo_raw.mp3
cd audio && ffmpeg -y -i vo_raw.mp3 -ar 48000 -ac 2 vo48.wav
python3 ../herramientas/tighten.py vo48.wav vo_tight48.wav
ffmpeg -y -i vo_tight48.wav -ar 16000 -ac 1 vo_tight16.wav
# edita el initial_prompt de align.py con los nombres del nuevo juego
python3 align.py vo_tight16.wav words.json
python3 ../herramientas/map_words.py script_text.txt words.json > words_final.json   # texto con ortografía real
cd ..
# 4. Escribe anim/shots*.js con los tiempos de words_final.json; revisa con stills
node anim/render.mjs still qa 9411 <tiempos…>
# 5. Ajusta en mix.py la duración (DUR), los cortes, chips, sellos y acciones; en make_ass.py las excepciones de altura (Y)
python3 mix.py && python3 make_ass.py
bash herramientas/render_paralelo.sh 6 <DUR> && bash herramientas/ensamblar.sh
```

> En `ensamblar.sh`, cambia el nombre de salida (`final/kratos_2min.mp4`) por el del nuevo video. En `mix.py`, el archivo de voz.

---

## 19. Cómo hacer un personaje nuevo con este sistema

1. **Investiga el lore.** Saca la línea de vida en orden, los nombres con su rol y los datos que se confunden fácil. Escribe las notas en `guion.md`.
2. **Busca referencias** del personaje en el juego (cara, pelo, ropa, armas, colores) y del **estilo del creador** (sus cuadros). Estudia proporciones y trazo, sin calcar arte oficial.
3. **El esqueleto primero.** Ajusta en un `SK` nuevo la altura en cabezas, el ancho de hombros, cadera y cintura, y el largo de los huesos según su complexión (Kratos: 5.5 cabezas, hombros ≈2× cintura). Revisa con `?skeleton=1`.
4. **Carne encima del esqueleto:** brazos con `bentLimbPoly` (cambia los radios de las estaciones para alguien más delgado), piernas, pies reales (`linkFoot`), torso, cuello y cabeza **con su cara propia**.
5. **Ropa y props fieles al juego**, con muchos detalles: costuras, hebillas, pliegues y sombras recortadas.
6. **Elenco:** cada personaje con su cara y su complexión. Nada de recolorear al anterior.
7. **Stills para aprobar:** hook adulto, 3 escenas y la portada, renderizados a 2x con Lanczos. Revisa manos, pies y que nada flote **antes** de mandarlos.
8. **Voz, alineación y animación**, con una pose propia en cada toma, cámara con push-in, punch en los cortes, chips, sellos y listas.
9. **Efectos de sonido, mezcla, subtítulos, ensamblado y QA.**
10. **Entrega** el MP4, la portada y el título, con los puntos débiles dichos con honestidad.

---

## 20. Lo que no quedó guardado y se reconstruyó

Estos pasos se hicieron en la terminal durante la producción y **no quedaron como script** en el proyecto. Los de `herramientas/` son reconstrucciones probadas al empaquetar:

| Paso | Qué se sabe del original | Herramienta reconstruida | Qué tan igual sale |
|---|---|---|---|
| Apretar pausas | La voz pasó de 143.04 s (`vo48.wav`) a 136.96 s (`vo_tight48.wav`) | `tighten.py` (pausas > 0.30 s → 0.30 s, umbral −42 dB) | 143.04 → 137.04 s. Casi igual, pero no idéntico |
| Whisper → texto exacto | `words.json` + `words_gap.json` → `words_final.json` (353 palabras) | `map_words.py` | Mismas palabras, diferencia media de 16 ms. 21 palabras se ajustaron a mano en el original |
| Loudnorm y ensamblado final | El MP4 final: H.264 High 1080×1920 30 fps a ~4 Mb/s, AAC ~199k, −14.0 LUFS y TP −1.3 | `ensamblar.sh` | Mismo formato y −14.0 LUFS. El cuadro del hook coincide |
| Render en paralelo | `logs/` de Link muestra 7 procesos (r0–r6) | `render_paralelo.sh` | Equivalente |
| Hoja de contactos | `final/contact_sheet.jpg` (2160×3000) | `contact_sheet.py` (de Arthur) | Formato parecido |
| Ajustes de voz de ElevenLabs | Voz y modelo conocidos. La estabilidad y similitud no quedaron registradas, así que se asume lo que trae la voz por defecto | — | — |
| Prompts de los efectos de sonido | Solo quedaron los nombres (`gen_ids.json`) | — | — |

Otros límites:
- Los cuadros de referencia del creador (`ref/`) no vienen en el paquete porque son material de otra persona. Para estudiar el estilo, junta cuadros de sus videos.
- El MP4 final (73 MB) tampoco viene. Se reconstruye con la sección 18 A.
