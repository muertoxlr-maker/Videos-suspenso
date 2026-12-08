---
name: borninlore-propio
description: Cómo hacemos NOSOTROS los videos «¿Y si nacieras como [personaje], de [juego]?» (aprobados por el usuario: Leon de Resident Evil y Scorpion de Mortal Kombat). Proceso completo y probado, de la ficha al MP4, con dibujo y animación 100 % por código (SVG + JS + Chrome/Puppeteer + ffmpeg), voz de ElevenLabs, movimiento real de los personajes, subtítulos, sonido y la revisión en grande. Úsala para cualquier video nuevo de esta serie; se apoya en borninlore-kratos (el sistema base) y la corrige donde el usuario pidió otra cosa.
---

# Videos «¿Y si nacieras como…?» — cómo los hacemos

Esta skill junta lo que aprendimos en **Leon** (`borninlore/leon/`) y **Scorpion** (`borninlore/scorpion/`), los dos videos que el usuario aprobó. El sistema base es la skill `borninlore-kratos`: el esqueleto, las primitivas de dibujo, las listas, los sellos, los subtítulos y la mezcla. Aquí está lo que se agregó o cambió. **Si algo choca, manda esta skill.**

Escríbele al usuario siempre en **español sencillo**. Trabaja desde el celular y es principiante. Mándale los videos como archivo para descargar (`display: attach`).

---

> **Prueba descartada (dic. 2026):** se probó hacer las imágenes con IA (Google Flow) y animarlas como títere cortado en piezas
> (`borninlore/scorpion_ia/`). Al usuario **no le gustó**: se queda el estilo de esta skill (todo dibujado y animado con código).
> No vuelvas a proponer imágenes de IA salvo que el usuario lo pida.

## 1. Lo que el usuario pidió (no negociable)

- **Duración:** unos **2 minutos** (de 2:00 a 2:20), de 300 a 370 palabras. Ver la estructura del guion en la sección 1b. Formato vertical 1080×1920 a 30 fps, con audio a **−14 LUFS**.
- **Primera línea:** siempre «¿Qué pasaría si nacieras como X, de Y?», con el **adulto como se ve en el juego**. Cuando la voz dice «Serías un bebé…», corta a la cuna con la lista **LO QUE TIENES**.
- **Personajes:** solo **protagonistas de videojuegos**. Si se proponen opciones, se dan 5 o 6, cada una con su gancho, y se dice cuál tendría más vistas en México.
- **Infancia:** si el juego no la cuenta, **se inventa una creíble**. Lleva detalles chiquitos y un «guarda ese dato» que se cobre después. El usuario lo aprobó así. No se dice en voz alta que es inventada.
- **Presentación del protagonista** (cambio pedido por el usuario en dic. 2026: «deja de ocupar ese listón rojo, dale más personalidad que corresponda al personaje»):
  - En la toma 1 van el nombre y el título del juego en un **diseño propio que va con el personaje y su mundo**. **Ya no se usa el listón rojo** (`nameBanner`) ni las letras rojas con gotas (`gameTitle2`) en videos nuevos.
  - Ejemplo de Snake: una **placa militar (dog tag)** colgando de su cadena con el nombre estampado y «NOMBRE CLAVE · FOXHOUND», y «METAL GEAR» en **letras de esténcil caqui sobre una placa verde olivo** con remaches. Son `dogTag` y `stencilTitle` en `borninlore/snake/src/snake.js`.
  - Otras ideas: un pergamino o runas para un guerrero nórdico, una placa de policía para un policía, un cartel de «SE BUSCA» para un forajido, una pantalla de computadora para un hacker…
  - **Nunca el logo oficial**, porque es marca registrada.
  - Los demás personajes llevan chips o tarjetas normales.
  - En `mix.py`, la función nueva va en la lista de los pops.
- **Movimiento:** los personajes **hacen lo que dice la voz**: caminan, lanzan, jalan, golpean, caen, hacen magia, se transforman o se dan la mano. Una toma con el personaje parado y solo zoom de cámara **está rechazada**. El usuario dijo: «parecen solo imágenes».
- **Nada de violencia gráfica:** una muerte o una masacre se cuenta con fuego, tarjetas en gris, un sello o un corte sobre la tarjeta.
- **Voz:** «PARA VIDIOS 2» (`8q8DJ4QwjjobVYL3zvdZ`), modelo `eleven_v3`. Se genera **una sola vez**, cuando el usuario ya aprobó el guion y las fotos.
- **Aprobaciones, en este orden:** guion → fotos (inicio, bebé, 2 o 3 escenas y portada) → voz → video. **Pregunta antes de gastar créditos.**

## 1b. Estructura del guion (pedida por el usuario, dic. 2026)

El usuario trajo el guion de Solid Snake (`borninlore/snake/guion.md`) y pidió **usar esta estructura en los videos que sigan**, porque así le salen mejor.

**Orden de los párrafos.** Cada párrafo es una toma o un grupo de tomas:

1. **Gancho, solo:** «¿Qué pasaría si nacieras como X, de Y?»
2. **Bebé y lista:** «Serías un bebé en [lugar]. Sin [objeto famoso 1]. Sin [objeto famoso 2]. Ni siquiera [objeto famoso 3].»
   - La lista LO QUE TIENES son **las cosas por las que los fans lo reconocen** (su arma, su prenda, su truco), que de bebé todavía no tiene.
3. **Origen y «Recuérdalo»:** de dónde viene (padres o creadores). El «Recuérdalo» va **en los primeros 30 s** y se cobra con las mismas palabras más adelante, por ejemplo «el de la incubadora».
4. **Nombre y entrenamiento:** su nombre real, quién lo entrena y cómo recibe su nombre famoso.
5. **Un párrafo por juego o época, en orden.** Cada uno lleva:
   - el **lugar con su nombre** (Outer Heaven, Shadow Moses…);
   - a quién conoce y **qué es para él** (amigo, sobrina del coronel, el que lo tortura…);
   - **un detalle concreto que los fans reconocen**, por ejemplo «con un encendedor y un aerosol».
6. **Caída o precio:** envejece, lo traicionan o pierde algo. Luego viene la última misión.
7. **Cierre con su mentor, padre o rival:** cómo termina esa relación.
8. **«Nada mal para un bebé [lo del inicio].»** Después van **3 logros**, que son la lista final con ✓.

**Reglas de estilo:**
- Frases cortas, en segunda persona («tú»).
- **Muchos nombres propios y datos exactos** de los juegos. Es mejor un dato real que una frase bonita.
- La infancia va en una o dos frases. Si el juego no la cuenta, se inventa algo breve y creíble.
- Las muertes se cuentan, pero no se muestran (sección 1).
- **Largo:** de 330 a 370 palabras (de 2:10 a 2:20). El usuario aceptó que dure un poco más que antes con esta estructura.

## 2. Arrancar un video nuevo

```bash
bash borninlore/nuevo_video.sh <slug> "<Nombre>" "<Juego>"     # ej: joel "Joel" "The Last of Us"
```

Crea `borninlore/<slug>/` con esta estructura:

```
guion.md                      plantilla del guion (la narración va después de «## Narración completa»)
audio/fonetica.txt            nombres como suenan: Original=Fonético (MISMO número de palabras)
src/rig.js                    cuerpo humano con pies reales (copia de link_pies_reales.js): cambia SKN/PANT/LBOOT arriba
src/<slug>.js                 dibujo del personaje: heroHead, heroTorso, heroFig, fondos y stills (fotos para aprobar)
src/view.html, src/foto.mjs   foto de un still:  node src/foto.mjs salida.png stillHook
anim/anim.html, render.mjs    la página del video y el render por cuadros
anim/shots.js                 las tomas (tiempos con A('frase'))
anim/motion.js                el movimiento de cada toma (reemplaza SHOTS[i].f)
mix.py · make_ass.py · ensamblar.sh · render_todo.sh
```

Carga de scripts en `anim.html`, en este orden:
1. Los de la skill de Kratos: `hook_pro`, `scenes_pro`, `lib`, `chars`, `main`, `shots1`, y luego `SHOTS.length = 0`.
2. `arthur_helpers`.
3. `rig.js`.
4. `cj/src/cj.js`: `sky3`, `palm`, `house`.
5. `leon/src/leon.js`: `FACE_LE`, `pistolSide`, `villageHouse`, `stoneWall`, `tileRoof`.
6. **`comun/comun.js`**.
7. `src/<slug>.js`.
8. `shots.js` y `motion.js`.

**No cargues `scorpion.js` junto con `comun.js`**, porque repiten funciones.

## 3. Pasos con sus comandos

1. **Ficha y guion** en `guion.md`. Lleva gancho, lista LO QUE TIENES, «Recuérdalo» y dónde se cobra, personajes con su rol en tu vida, notas de lore revisadas y la lista final con ✓. Muéstraselo completo al usuario y espera su «sí».
2. **Fotos para aprobar.** Funciones `still…()` en `src/<slug>.js`, que se sacan con `node src/foto.mjs`. Junta una hoja con todas, **revísala en grande** (sección 7) y mándala.
3. **Voz:** llena `audio/fonetica.txt` y corre:
   ```bash
   python3 herramientas/voz_borninlore.py borninlore/<slug>             # revisa el texto fonético (gratis)
   python3 herramientas/voz_borninlore.py borninlore/<slug> --generar   # paga la voz UNA vez
   ```
   El comando:
   - aprieta las pausas;
   - saca el tiempo de cada palabra con Whisper medium;
   - escribe `audio/words_final.json` con las palabras **reales** del guion;
   - imprime cada frase con su segundo y la duración, para que pongas `DUR` en `shots.js`.
4. **Tomas** en `anim/shots.js`, una por frase o idea. Los tiempos salen **siempre** de `A('frase exacta', n)`, nunca a mano. `A` busca la frase exacta (una o varias palabras) en la voz. Usa frases de 2 o 3 palabras cuando una sola se repite, por ejemplo `A('Un día')` o `A('Tu hijo')`.
5. **Movimiento** en `anim/motion.js` (sección 5).
6. **Revisión**, antes del render largo:
   ```bash
   node anim/render.mjs still qa 9700 <t1> <t2> …
   ```
   Saca un cuadro por toma y otro en cada momento de acción, y revísalos en grande.
7. **Render y armado:**
   ```bash
   bash render_todo.sh
   ```
   Hace los cuadros en 4 procesos, la mezcla, los subtítulos y el MP4. Si se corrige una sola toma, vuelve a dibujar solo ese tramo con `node anim/render.mjs <t0> <t1> frames <puerto>` y luego corre `bash ensamblar.sh`.
8. **Revisión final:**
   - cuadros del MP4 en grande;
   - `python3 herramientas/revisar_parpadeo.py borninlore/<slug>/final/<slug>_2min.mp4`, que marca lo que se mueve; confirma que lo marcado es movimiento a propósito;
   - commit y push;
   - manda el video, la portada y el título con hashtags.

## 4. Dibujo: lo que funciona

- **Cuerpo:** `linkFigure` del rig (`link_pies_reales.js`), que trae esqueleto, manos y pies reales. Se le pasan `headFn`, `torso`, `armFn`, `legFn`, `L`/`R` (ángulos `u`/`f`; `dirA`: 0 = abajo, +90 = a la izquierda de la pantalla, 180 = arriba), `legs`, `headScale`, `bodySX` y `mid`, que dibuja encima del cuerpo pero debajo de las manos (para algo que se agarra).
- **Cada personaje con su cara y su complexión.** Ejemplos:
  - `leonHead`: fleco de lado y cara de adulto.
  - `scorpionHead`: capucha, máscara y ojos blancos.
  - `quanHead`, `harumiHead`.
  - `genHeadSc`: cara genérica para tarjetas, con pelo `top`.
  - `genHead` (en `leon/anim/shots.js`): `pony`, `bob`, `long`, `buzz`, `swept`, barba.

  Para otro color del mismo personaje se reemplazan los colores en el texto SVG (`toBlue` para Sub-Zero, `zskin` para zombis). Solo vale para variantes del mismo diseño.
- **Lado de cada cosa:** el personaje mira a la cámara, así que **su mano derecha queda a la izquierda de la pantalla** (`L`). Revisa qué mano usa (Leon es diestro), de qué lado le cae el pelo y dónde lleva el cuchillo.
- **Armas en la mano.** El usuario lo pidió dos veces: «la sostiene muy antinatural».
  - **No uses el puño de frente** (`lFist`) con el arma pegada: se ve mal.
  - Dibuja **la mano de perfil envolviendo la empuñadura**: el pulgar alto al costado, el índice estirado sobre el armazón y tres dedos doblados bajo el guardamonte. La muñeca sale por detrás de la empuñadura.
  - **Pose que funciona:** apuntando de lado, con el brazo extendido y el cañón siguiendo la línea del antebrazo. La empuñadura va hacia el piso.
  - Si el personaje está parado sin disparar, el arma va **en su funda**.
  - Ver `snakeGun` en `borninlore/snake/src/snake.js`. La mano que agarra se quita del rig (`hand: 'none'`).
- **Objetos:** se dibujan **de perfil** para que se reconozcan, como la pistola (`pistolSide`) o el kunai. Lo que se agarra va en `mid`, para que el puño quede encima.
- **El niño de la skill** (`kid` de `chars.js`) trae dos errores:
  - **no tiene brazos** si no se los pides;
  - el **zapato izquierdo sale deforme**.

  Usa **siempre** `kidArms(cx, op)` y `kidShoes(cx, legs)` de `comun.js`. Su ropa es una túnica que parece vestido; ponle shorts encima (`kidShorts` en Leon) o un gi.
- **Edificios coherentes** (`villageHouse` de Leon):
  - la puerta y la ventana nunca se enciman;
  - un balcón lleva una ventana o puerta detrás;
  - las casas tienen cimiento y no flotan;
  - nada se sale del cuadro.
- **Globo de diálogo:** en `bubble(T, at, x, y, txt, tx, ty)`, la colita `tx`, `ty` se mide **desde el centro del globo**, no desde la pantalla. Usa algo como `(-60, 110)`. Con coordenadas de pantalla sale una línea que cruza todo el video; eso nos pasó en Leon.
- **Nombres repetidos:** todos los archivos comparten el mismo espacio de nombres. Ponle prefijo a tus constantes (`LJK`, `SCY`, `CJTK`…); `TANK`, `STRAP` y `H` ya existían y rompían la página.

## 5. Movimiento (`comun.js` + `motion.js`)

| Herramienta | Para qué |
|---|---|
| `kf(T, [[t, valor], …])` | Interpola poses clave con suavizado: números o arreglos (ángulos, posiciones, puntos del brazo del niño) |
| `walk(T, encendido, vel, amp)` | Ciclo de caminar: `{legs, bob}`. Mueve `cx` con `kf` y suma `bob` a `feetY` |
| `handPt(lado, u, f, cx, feetY, h)` | Dónde queda el puño en pantalla (para la cuerda, la bola de hielo o la magia) |
| `reach(lado, [x, y], cx, feetY, h, bend)` | Lleva la mano a un punto de la pantalla: mano en el hombro, apretón de manos |
| `rotAt(x, y, grados, svg)` | Girar o caer alrededor de los pies |
| `fireAnim`, `embersUp`, `petals`, `snow` | Fuego vivo, chispas que suben, pétalos y nieve |
| `shake(T, at, amp)` + `cam(…, dx, dy)` | Temblor en cada golpe; `flash(T, at)` para destellos |

Patrón de una acción, por ejemplo un lanzamiento:
1. impulso, unos 0.4 s antes de la palabra;
2. el golpe o lanzamiento **en** la palabra;
3. el objeto vuela en unos 0.3 s;
4. efecto (temblor, destello, sello) al impactar.

Los ejemplos completos están en `borninlore/scorpion/anim/motion.js`:
- el niño lanza el kunai y parte la manzana;
- Sub-Zero forma hielo, dispara, y Hanzo se congela y cae;
- Scorpion lanza, jala y golpea;
- Quan Chi hace magia y el fantasma de Hanzo sube del suelo;
- la transformación con llamas;
- la persecución;
- el apretón de manos.

**Límite honesto:** es estilo de recortes. Los personajes caminan de frente a la cámara, no de perfil.

## 6. Sonido y subtítulos

- **`mix.py`** saca los tiempos de `shots.js` con las mismas frases `A('…')`:
  - whoosh en cada corte;
  - pop en cada `chip`, `card`, `popIn`, `bubble`, `badge` y `nameBanner`;
  - golpe en cada `stamp`.

  Los sonidos propios del video (fuego, hielo, rugido, espada…) se agregan en la sección marcada. Para un sonido nuevo, como un disparo, se genera con `POST /v1/sound-generation` de ElevenLabs con un texto corto, por ejemplo «single pistol gunshot, close, dry»; cuesta pocos créditos.
- **Subtítulos** a la altura del pecho (y = 1200). En `make_ass.py`, `Y=[(inicio, fin, altura)]` los baja o sube donde tapan la **cara del bebé, de un niño o una tarjeta**. Revisa siempre la toma del bebé, la del niño y las de tarjetas; casi siempre van en 1640 a 1790.

## 6b. Más detalle en personajes y movimiento (skill «personaje detallado», dic. 2026)

El usuario mandó la skill «Personaje detallado con código» para subir el nivel de detalle. La copia está en
`personaje_detallado_referencia.md`. **Se usa su forma de detallar, no sus reglas de formato.** Siguen mandando:
- protagonistas de videojuegos (ella pide personajes originales);
- unos 2 minutos;
- el gancho y la lista de la sección 1;
- el sonido de la sección 6.

**Ficha del personaje (va en `guion.md` antes de dibujar):**
- paleta de 3 o 4 colores;
- 3 rasgos que se reconozcan solo por la silueta;
- cómo cambia en cada etapa: bebé, niño, joven, adulto y viejo.

**Cara:**
- mandíbula con forma clara;
- ojos con párpado;
- cejas con dirección;
- nariz y boca con volumen;
- sombra en mejillas, bajo la mandíbula y en el cuello;
- pelo por mechones;
- barba en dos capas: sombra base y luego trazos finos.

**Ropa y equipo por capas,** cada capa en su propio `<g>`:
1. Base con tres tonos: luz, medio y sombra.
2. Costuras, paneles y cierres.
3. Acolchados y hombreras.
4. Correas con hebillas.
5. Cinturón con **pocas bolsas grandes**, porque muchas chiquitas se ven cargadas.
6. Rodilleras, guantes y botas con suela, talón y puntera.
7. Brillo con degradado suave.

En toda la ropa: silueta limpia en hombros y cadera, nada flotando, y las armas con agarre natural.

**Más tomas y más cortas:**
- de **30 a 45 tomas de 2 a 4 s** en lugar de 17 a 19;
- cada toma con una acción concreta del personaje;
- **menos del 25 % de los cuadros quietos**.

**Movimiento con más vida:**
- **Caminar:** el pie de apoyo **no se desliza**. Se queda fijo mientras el cuerpo avanza. El brazo se mueve al revés que la pierna, con un pequeño rebote del torso.
- **Siempre vivo:** el pecho respira, el personaje **parpadea**, voltea la cabeza o mueve los ojos.
- **Retraso en lo que cuelga:** pelo, tela, correas y bolsas siguen al cuerpo con un pequeño retraso (usa `kf` con unos 0.1 s de atraso).
- **Acciones grandes:** primero el impulso, luego la acción y al final el asentamiento, con un ligero aplastar y estirar.
- **Fondo:** 3 capas que se mueven a distinta velocidad (lejos, medio y cerca) y algo vivo, como humo, luces, pájaros o partículas.
  - **Las luces solo cambian despacio, sin parpadear.** Así lo pide `CLAUDE.md`.

**En pantalla:**
- una etiqueta chiquita de edad en la esquina, por ejemplo «6 AÑOS»;
- los sellos caen de escala 1.4 a 1 con un giro leve.

**Revisión extra:**
- un cuadro cada 3 s del MP4;
- revisar que **los pies no se deslicen** al caminar.

## 6c. Comparar con el personaje real (pedido del usuario, dic. 2026)

Así lo hacía la otra IA que le gustó al usuario, y así se hace desde Solid Snake.

1. **Foto de referencia.** Antes de dibujar, consigue una imagen oficial del personaje:
   - pídesela al usuario, o búscala;
   - guárdala en `referencias_privadas/` (ignorada por git);
   - **nunca la subas a GitHub.**
2. **Dibuja copiando la ropa pieza por pieza:** colores, cuello, placas, correas, bolsas, fundas, rodilleras, botas y guantes. Usa nuestros trazos y nuestra forma de dibujar, nunca la imagen.
3. **Proporciones más realistas:**
   - `headScale` de 0.9 a 0.95 (no 1.05);
   - hombros anchos en los héroes;
   - cara angulosa con **sombra dura de un lado** (cel), cejas pesadas, ojos entrecerrados y boca seria si el personaje es serio.
4. **Fotos del personaje:**
   - **de frente**, en grande (`stillFront`);
   - **de espalda** (`stillBackV`), con cabeza, torso y piernas de espalda; la funda cambia de lado;
   - **acercamiento de la cara** (`stillFace`).
5. **Hoja «JUEGO vs NUESTRA»:** la foto de referencia junto a las tres anteriores.
   - Va en el scratchpad y no se sube.
   - Revísala tú y mándasela al usuario con las fotos de las escenas.

Ejemplo completo: `borninlore/snake/src/snake.js`, con `snakeHead`, `snakeHeadBack`, `snakeTorso`, `snakeTorsoBack`, `snakeLeg` (`back`), `snakeArm` (franjas y correas) y `fistsToGloves` (puños con guante completo).

## 6d. Indicaciones de animación de la otra IA (pedidas por el usuario, dic. 2026; valen para CUALQUIER personaje)

Lo que más falló en Snake (v1): **poses repetidas** (todos de pie igual) y **deslizamientos** (personajes de frente que se
mueven de lado con las piernas tiesas). Lo más importante son el 2, el 3 y el 5.

Antes de animar:
1. Haz una hoja de modelo del personaje (frente, perfil, espalda y cara de cerca) y úsala en TODAS las tomas, sin cambiar
   la cara, los ojos, la edad ni el traje entre escenas.
2. Arma el personaje como marioneta por partes, con cabeza, torso, brazo, antebrazo, mano, muslo, pierna y pie separados
   y unidos por articulaciones, no como una imagen completa.

En cada toma:
3. Una pose nueva hecha para esa escena. No repitas la misma pose de pie.
4. Siempre algo de movimiento: respirar, parpadear, voltear la cabeza, gestos con los brazos doblando codo y muñeca, y el
   pelo o las correas moviéndose con retraso. Menos del 25 % de los cuadros quietos.
5. Si el personaje se desplaza, usa un ciclo de caminado real: cadera, rodilla y tobillo se doblan, el pie de apoyo queda
   fijo en el suelo sin deslizarse y los brazos van contrarios a las piernas. Si no puedes animarlo, encuadra de la
   cintura para arriba.
6. Las interacciones (pelear, abrazar, entregar algo) llevan una pose hecha para las dos figuras, que no queden parados
   uno junto al otro.
7. Fondo en 3 capas con parallax y algo vivo atrás: humo, luces, nieve o partículas.

Revisión antes de entregar:
8. Saca un cuadro cada 3 segundos y revisa manos (5 dedos, pulgar del lado correcto, muñeca recta), armas con el mango
   hacia abajo y el cañón hacia adelante, objetos bien agarrados y nada flotando.
9. Agrega chips de habilidad cuando el personaje aprende algo o recibe un nombre o título: entran con rebote y un sonido
   de «blip».
10. Si algo falla en la revisión, corrígelo y vuelve a revisar antes de entregar.

Cómo se hace con nuestro rig (ver `snake/src/poses.js`): piernas con **muslo y espinilla separados** (`legs: {L: {h, k}, R: …}`,
cadera y rodilla en grados, el pie se queda plano en el suelo), **caminar de frente hacia la cámara** (crece y baja en
pantalla, rodillas que suben por turnos) en vez de deslizarse de lado, y **parpadeo y mirada automáticos** en cada toma.

## 7. Revisión (lo que el usuario más reclama)

Cada toma se revisa **en grande**: cuadros de 432 px o más de ancho, de 3 en 3, **nunca solo la hoja de miniaturas**. En cada una:

- [ ] Cada personaje **de pies a cabeza**: pies con zapato, **brazos y manos**, cara, ropa.
- [ ] **Qué mano usa** y de qué lado van las cosas, desde el personaje.
- [ ] Nada se encima de forma rara: dos cuerpos, una mano dentro de otro cuerpo, una puerta con una ventana.
- [ ] Nada se sale del cuadro. Ojo con el zoom de cámara (`push`), que corta arriba y abajo.
- [ ] Textos, chips, sellos y subtítulos **no tapan caras** ni se cortan en los bordes.
- [ ] Cada objeto **se entiende a la primera**: pistola de perfil, escorpión con tenazas y cola.
- [ ] Lo que dice la voz **se ve en ese momento** y el personaje **hace la acción**.
- [ ] Nada que venga de otra skill se da por bueno sin revisarlo.
- [ ] **Nada atraviesa nada** (reclamo del usuario en Snake: «el niño no cabe en la incubadora»). Lo que va DENTRO de algo
  (bebé en incubadora, persona en coche) se dibuja en las coordenadas SIN escalar del contenedor: si el contenedor ya
  escala su `inner`, no escales otra vez lo de adentro. Revisa también: dos personajes de frente necesitan más
  distancia que el largo de sus brazos (golpes, saludos y gestos no se meten en el otro cuerpo ni parecen tomarse de
  la mano); la pistola no toca el blanco; quien cae no se mete en otro personaje (mejor que se desvanezca).
- [ ] Revisa **dos momentos de cada toma** (35 % y 90 %), porque los brazos y los que caminan cambian de lugar.

Al entregar, di con honestidad qué quedó flojo.

## 8. Videos hechos con este proceso

| Video | Carpeta | Datos |
|---|---|---|
| Leon S. Kennedy (Resident Evil) | `borninlore/leon/` | 2:13 · 23 tomas · versión anterior al movimiento completo |
| Scorpion (Mortal Kombat) | `borninlore/scorpion/` | 1:58 · 17 tomas con movimiento en todas · **el modelo a seguir** |
